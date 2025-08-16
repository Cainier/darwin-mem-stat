import { getSystemMemoryUsage, type SystemMemoryUsage } from "../src"

function formatBytes(bytes: number): string {
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
    if (bytes === 0) return '0 B'
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i]
}

function displayMemoryInfo(memoryInfo: SystemMemoryUsage): void {
    console.log('=== 系统内存使用情况 ===')
    console.log(`总内存: ${formatBytes(memoryInfo.total)}`)
    console.log(`可用内存: ${formatBytes(memoryInfo.free)}`)
    console.log(`已使用内存: ${formatBytes(memoryInfo.used)}`)
    console.log(`内存使用率: ${(memoryInfo.usedPercent * 100).toFixed(2)}%`)
    console.log('========================')
}

// 测试内存信息获取
const memoryInfo = getSystemMemoryUsage()
displayMemoryInfo(memoryInfo)

// 验证数据有效性
console.log('\n=== 数据验证 ===')
console.log(`总内存 > 0: ${memoryInfo.total > 0}`)
console.log(`可用内存 >= 0: ${memoryInfo.free >= 0}`)
console.log(`已使用内存 >= 0: ${memoryInfo.used >= 0}`)
console.log(`使用率在 0-1 范围内: ${memoryInfo.usedPercent >= 0 && memoryInfo.usedPercent <= 1}`)
console.log(`总内存 = 可用 + 已使用: ${memoryInfo.total === memoryInfo.free + memoryInfo.used}`)