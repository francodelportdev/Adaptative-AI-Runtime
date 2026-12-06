use std::env;
use std::path::{Path, PathBuf};
use std::process::Stdio;
use std::time::Duration;

use serde::Serialize;
use tokio::process::Command;

use super::error::RuntimeError;

const VERSION_TIMEOUT: Duration = Duration::from_secs(10);

#[cfg(windows)]
const BINARY_NAME: &str = "llama-server.exe";
#[cfg(not(windows))]
const BINARY_NAME: &str = "llama-server";

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub enum BackendSource {
    Settings,
    SystemPath,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct BackendInfo {
    pub path: String,
    pub source: BackendSource,
    pub build: Option<u64>,
    pub commit: Option<String>,
}

// A path set in Settings is used as-is: if it is broken the user should see why
pub async fn locate(configured: Option<&Path>) -> Result<BackendInfo, RuntimeError> {
    let (path, source) = match configured {
        Some(path) => (path.to_path_buf(), BackendSource::Settings),
        None => (
            find_in_path().ok_or(RuntimeError::BackendNotFound)?,
            BackendSource::SystemPath,
        ),
    };
    let (build, commit) = probe_version(&path).await?;
    Ok(BackendInfo {
        path: path.to_string_lossy().into_owned(),
        source,
        build,
        commit,
    })
}

fn find_in_path() -> Option<PathBuf> {
    let paths = env::var_os("PATH")?;
    env::split_paths(&paths)
        .map(|dir| dir.join(BINARY_NAME))
        .find(|candidate| candidate.is_file())
}

async fn probe_version(path: &Path) -> Result<(Option<u64>, Option<String>), RuntimeError> {
    let invalid = |reason: String| RuntimeError::BackendInvalid {
        path: path.to_string_lossy().into_owned(),
        reason,
    };
    let output = tokio::time::timeout(
        VERSION_TIMEOUT,
        Command::new(path)
            .arg("--version")
            .stdin(Stdio::null())
            .kill_on_drop(true)
            .output(),
    )
    .await
    .map_err(|_| invalid("--version timed out".into()))?
    .map_err(|e| invalid(e.to_string()))?;

    // llama.cpp prints the version on stderr
    let text = format!(
        "{}\n{}",
        String::from_utf8_lossy(&output.stdout),
        String::from_utf8_lossy(&output.stderr)
    );
    parse_version(&text).ok_or_else(|| invalid("unrecognized --version output".into()))
}

// Parses "version: 5432 (1a2b3c4d)"; a missing build number is allowed for custom builds
pub fn parse_version(text: &str) -> Option<(Option<u64>, Option<String>)> {
    let rest = text
        .lines()
        .find_map(|line| line.trim().strip_prefix("version:"))?
        .trim();
    let mut parts = rest.split_whitespace();
    let build = parts.next().and_then(|n| n.parse().ok());
    let commit = parts
        .next()
        .and_then(|c| c.strip_prefix('(')?.strip_suffix(')'))
        .map(str::to_owned);
    Some((build, commit))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_llama_cpp_version_output() {
        let output = "ggml_cuda_init: found 1 CUDA devices\nversion: 5432 (1a2b3c4d)\nbuilt with cc (GCC) 14.2 for x86_64-linux\n";
        assert_eq!(
            parse_version(output),
            Some((Some(5432), Some("1a2b3c4d".into())))
        );
    }

    #[test]
    fn accepts_version_without_build_number() {
        assert_eq!(parse_version("version: unknown\n"), Some((None, None)));
    }

    #[test]
    fn rejects_unrelated_output() {
        assert_eq!(parse_version("usage: foo [options]"), None);
        assert_eq!(parse_version(""), None);
    }
}
