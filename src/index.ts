import { getSystemMemoryUsage as jsImpl } from "./js"
import type { SystemMemoryUsage, GetSystemMemoryUsageFunction } from "./types"

let binding: any = null
try {
    // 尝试使用 node-gyp-build 加载
    binding = require("node-gyp-build")(__dirname)
} catch (e) {
    try {
        // 如果 node-gyp-build 失败，尝试直接加载
        const path = require('path')
        const bindingPath = path.join(__dirname, 'darwin-mem-stat.node')
        binding = require(bindingPath)
    } catch (e2) {
        binding = null
    }
}

/**
 * 获取系统内存使用情况
 * - 默认使用 JS 实现 (跨平台)
 * - 如果有 native binding (macOS Darwin API) 则优先使用
 */
export const getSystemMemoryUsage: GetSystemMemoryUsageFunction = binding?.getSystemMemoryUsage || jsImpl

// 重新导出类型
export type { SystemMemoryUsage }