import { getSystemMemoryUsage } from "../src"

// 测试原生绑定是否可用
function testNativeBinding(): void {
    console.log('=== 测试原生绑定 ===')
    
    try {
        // 尝试加载原生绑定
        const binding = require("node-gyp-build")(__dirname + "/../src")
        if (binding && binding.getSystemMemoryUsage) {
            console.log('✅ 原生绑定加载成功 (node-gyp-build)')
            console.log('✅ 原生 getSystemMemoryUsage 函数可用')
            
            // 测试原生函数调用
            const nativeResult = binding.getSystemMemoryUsage()
            console.log('✅ 原生函数调用成功:', nativeResult)
        } else {
            console.log('⚠️  原生绑定加载失败，使用 JS 实现')
        }
    } catch (error) {
        try {
            // 尝试直接加载
            const path = require('path')
            const bindingPath = path.join(__dirname, '../src/darwin-mem-stat.node')
            const binding = require(bindingPath)
            
            if (binding && binding.getSystemMemoryUsage) {
                console.log('✅ 原生绑定加载成功 (直接加载)')
                console.log('✅ 原生 getSystemMemoryUsage 函数可用')
                
                // 测试原生函数调用
                const nativeResult = binding.getSystemMemoryUsage()
                console.log('✅ 原生函数调用成功:', nativeResult)
            } else {
                console.log('❌ 原生函数不存在')
            }
        } catch (e2) {
            console.log('❌ 原生绑定加载失败，使用 JS 实现')
            
            // 检查文件是否存在
            const fs = require('fs')
            const path = require('path')
            const bindingPath = path.join(__dirname, '../src/darwin-mem-stat.node')
            console.log(`   绑定文件路径: ${bindingPath}`)
            console.log(`   文件存在: ${fs.existsSync(bindingPath)}`)
        }
    }
}

// 性能测试
function performanceTest(): void {
    console.log('\n=== 性能测试 ===')
    
    const iterations = 10000
    const startTime = process.hrtime.bigint()
    
    for (let i = 0; i < iterations; i++) {
        getSystemMemoryUsage()
    }
    
    const endTime = process.hrtime.bigint()
    const duration = Number(endTime - startTime) / 1000000 // 转换为毫秒
    const avgTime = duration / iterations
    
    console.log(`执行 ${iterations} 次调用`)
    console.log(`总耗时: ${duration.toFixed(2)} ms`)
    console.log(`平均每次调用: ${avgTime.toFixed(6)} ms`)
    console.log(`每秒可执行: ${(1000 / avgTime).toFixed(0)} 次调用`)
}

// 连续监控测试
function continuousMonitoringTest(): void {
    console.log('\n=== 连续监控测试 ===')
    console.log('监控 5 秒内存变化...')
    
    const interval = setInterval(() => {
        const memoryInfo = getSystemMemoryUsage()
        const timestamp = new Date().toLocaleTimeString()
        console.log(`[${timestamp}] 使用率: ${(memoryInfo.usedPercent * 100).toFixed(2)}%`)
    }, 1000)
    
    setTimeout(() => {
        clearInterval(interval)
        console.log('监控结束')
    }, 5000)
}

// 运行所有测试
testNativeBinding()
performanceTest()
continuousMonitoringTest()
