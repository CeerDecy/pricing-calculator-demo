// 计价模型与费率常量，数据源见 PRICING.md
export const HOURS_PER_MONTH = 730;
export const SECONDS_PER_HOUR = 3600;

export const RATE = {
  cpuPerCoreSecond: 0.0000098,
  ramPerGibSecond: 0.0000032,
  storagePerGbHour: 0.00009,
} as const;

export const FREE_STORAGE_GB = 60; // 账户级免费持久存储额度
export const DISK_GB = 20; // 每实例固定 20 GB 临时存储，暂停后转为持久存储

export const VCPU_MIN = 1;
export const VCPU_MAX = 8;
export const RAM_MIN_MIB = 512;
export const RAM_MAX_MIB = 8192;
export const RAM_STEP_MIB = 512;

export interface PricingInput {
  vcpu: number;
  ramMiB: number;
  count: number;
  runHours: number;
  pauseHours: number;
}

export interface PricingResult {
  input: PricingInput;
  recycleHours: number;
  billableStorageGb: number;
  cpuCost: number;
  ramCost: number;
  storageCost: number;
  total: number;
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

// 输入合法化：vCPU 1–8、内存对齐 512 MiB 倍数、运行 + 暂停不超过 730 小时
export function normalizeInput(raw: PricingInput): PricingInput {
  const vcpu = clamp(Math.round(raw.vcpu) || VCPU_MIN, VCPU_MIN, VCPU_MAX);
  const ramMiB = clamp(
    Math.round((raw.ramMiB || RAM_MIN_MIB) / RAM_STEP_MIB) * RAM_STEP_MIB,
    RAM_MIN_MIB,
    RAM_MAX_MIB,
  );
  const count = Math.max(1, Math.round(raw.count) || 1);
  const runHours = clamp(raw.runHours, 0, HOURS_PER_MONTH);
  const pauseHours = clamp(raw.pauseHours, 0, HOURS_PER_MONTH - runHours);
  return { vcpu, ramMiB, count, runHours, pauseHours };
}

export function calcMonthlyCost(raw: PricingInput): PricingResult {
  const input = normalizeInput(raw);
  const { vcpu, ramMiB, count, runHours, pauseHours } = input;

  const recycleHours = HOURS_PER_MONTH - runHours - pauseHours;
  const runSeconds = runHours * SECONDS_PER_HOUR;
  const ramGib = ramMiB / 1024;

  const cpuCost = vcpu * RATE.cpuPerCoreSecond * runSeconds * count;
  const ramCost = ramGib * RATE.ramPerGibSecond * runSeconds * count;

  // 免费额度按账户扣减：所有实例磁盘之和超过 60 GB 的部分计费
  const billableStorageGb = Math.max(0, DISK_GB * count - FREE_STORAGE_GB);
  const storageCost = billableStorageGb * RATE.storagePerGbHour * pauseHours;

  return {
    input,
    recycleHours,
    billableStorageGb,
    cpuCost,
    ramCost,
    storageCost,
    total: cpuCost + ramCost + storageCost,
  };
}

export const formatUsd = (n: number) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
