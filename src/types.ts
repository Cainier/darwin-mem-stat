/**
 * 系统内存使用情况接口
 */
export interface SystemMemoryUsage {
  /** 总内存大小（字节） */
  total: number
  /** 可用内存大小（字节） */
  free: number
  /** 已使用内存大小（字节） */
  used: number
  /** 内存使用率（0-1之间的浮点数） */
  usedPercent: number
}

/**
 * 获取系统内存使用情况的函数类型
 */
export type GetSystemMemoryUsageFunction = () => SystemMemoryUsage
