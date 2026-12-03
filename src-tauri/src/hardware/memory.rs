use serde::Serialize;
use sysinfo::{MemoryRefreshKind, RefreshKind, System};

use super::HardwareError;

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MemoryInfo {
    pub total_bytes: u64,
    pub available_bytes: u64,
    pub swap_total_bytes: u64,
    pub swap_free_bytes: u64,
}

pub fn detect() -> Result<MemoryInfo, HardwareError> {
    let system = System::new_with_specifics(
        RefreshKind::nothing().with_memory(MemoryRefreshKind::everything()),
    )
    .map_err(|e| HardwareError::System(e.to_string()))?;

    let total_bytes = system.total_memory();
    if total_bytes == 0 {
        return Err(HardwareError::System(
            "total memory reported as zero".into(),
        ));
    }

    Ok(MemoryInfo {
        total_bytes,
        available_bytes: system.available_memory(),
        swap_total_bytes: system.total_swap(),
        swap_free_bytes: system.free_swap(),
    })
}
