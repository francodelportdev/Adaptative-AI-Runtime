export type SimdFeature = "SSE4.2" | "AVX" | "AVX2" | "FMA" | "AVX-512F" | "NEON";

export interface CpuInfo {
  brand: string | null;
  vendor: string | null;
  architecture: string;
  physicalCores: number | null;
  logicalCores: number;
  baseFrequencyMhz: number | null;
  simd: SimdFeature[];
}

export interface MemoryInfo {
  totalBytes: number;
  availableBytes: number;
  swapTotalBytes: number;
  swapFreeBytes: number;
}

export type GpuVendor = "nvidia" | "amd" | "intel" | "other";
export type GpuMemoryType = "dedicated" | "shared" | "unknown";
export type GpuSource = "nvml" | "sysfs";

export interface GpuInfo {
  vendor: GpuVendor;
  name: string | null;
  memoryType: GpuMemoryType;
  vramTotalBytes: number | null;
  vramAvailableBytes: number | null;
  source: GpuSource;
}

export type DiskType = "ssd" | "hdd" | "unknown";

export interface DiskInfo {
  name: string;
  mountPoint: string;
  fileSystem: string;
  totalBytes: number;
  freeBytes: number;
  kind: DiskType;
  removable: boolean;
}

export type HardwareSection = "cpu" | "memory" | "gpu" | "storage";

export interface SectionError {
  section: HardwareSection;
  message: string;
}

export interface HardwareInfo {
  cpu: CpuInfo | null;
  memory: MemoryInfo | null;
  gpus: GpuInfo[];
  disks: DiskInfo[];
  errors: SectionError[];
}
