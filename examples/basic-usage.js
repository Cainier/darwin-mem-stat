const { getSystemMemoryUsage } = require('../dist/index.js');

function formatBytes(bytes) {
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) return '0 B';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
}

function displayMemoryInfo() {
    const memoryInfo = getSystemMemoryUsage();
    
    console.log('=== 系统内存使用情况 ===');
    console.log(`总内存: ${formatBytes(memoryInfo.total)}`);
    console.log(`可用内存: ${formatBytes(memoryInfo.free)}`);
    console.log(`已使用内存: ${formatBytes(memoryInfo.used)}`);
    console.log(`内存使用率: ${(memoryInfo.usedPercent * 100).toFixed(2)}%`);
    console.log('========================');
}

// 显示当前内存使用情况
displayMemoryInfo();

// 监控内存变化
console.log('\n开始监控内存变化 (按 Ctrl+C 停止)...');
const interval = setInterval(() => {
    const memoryInfo = getSystemMemoryUsage();
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[${timestamp}] 使用率: ${(memoryInfo.usedPercent * 100).toFixed(2)}%`);
}, 2000);

// 处理退出
process.on('SIGINT', () => {
    clearInterval(interval);
    console.log('\n监控已停止');
    process.exit(0);
});
