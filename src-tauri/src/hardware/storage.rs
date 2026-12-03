use serde::Serialize;
use sysinfo::{DiskKind, Disks};

use super::HardwareError;

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DiskInfo {
    pub name: String,
    pub mount_point: String,
    pub file_system: String,
    pub total_bytes: u64,
    pub free_bytes: u64,
    pub kind: DiskType,
    pub removable: bool,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub enum DiskType {
    Ssd,
    Hdd,
    Unknown,
}

impl From<DiskKind> for DiskType {
    fn from(kind: DiskKind) -> Self {
        match kind {
            DiskKind::SSD => Self::Ssd,
            DiskKind::HDD => Self::Hdd,
            DiskKind::Unknown(_) => Self::Unknown,
        }
    }
}

pub fn detect() -> Result<Vec<DiskInfo>, HardwareError> {
    let disks =
        Disks::new_with_refreshed_list().map_err(|e| HardwareError::System(e.to_string()))?;

    Ok(disks
        .iter()
        .filter(|disk| disk.total_space() > 0)
        .map(|disk| DiskInfo {
            name: disk.name().to_string_lossy().into_owned(),
            mount_point: disk.mount_point().to_string_lossy().into_owned(),
            file_system: disk.file_system().to_string_lossy().into_owned(),
            total_bytes: disk.total_space(),
            free_bytes: disk.available_space(),
            kind: disk.kind().into(),
            removable: disk.is_removable(),
        })
        .collect())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn maps_disk_kinds() {
        assert_eq!(DiskType::from(DiskKind::SSD), DiskType::Ssd);
        assert_eq!(DiskType::from(DiskKind::HDD), DiskType::Hdd);
        assert_eq!(DiskType::from(DiskKind::Unknown(-1)), DiskType::Unknown);
    }
}
