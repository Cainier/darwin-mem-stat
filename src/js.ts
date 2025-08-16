import os from "os"
import type { SystemMemoryUsage } from "./types"

export function getSystemMemoryUsage(): SystemMemoryUsage {
    const total = os.totalmem()
    const free = os.freemem()
    const used = total - free

    return {
        total,
        free,
        used,
        usedPercent: used / total,
    }
}