#include <napi.h>
#include <mach/mach.h>

Napi::Object GetSystemMemoryUsage(const Napi::CallbackInfo& info) {
    Napi::Env env = info.Env();

    mach_msg_type_number_t count = HOST_VM_INFO64_COUNT;
    vm_statistics64_data_t vmstat;
    kern_return_t kr = host_statistics64(mach_host_self(), HOST_VM_INFO64,
                                         (host_info64_t)&vmstat, &count);

    if (kr != KERN_SUCCESS) {
        Napi::TypeError::New(env, "Failed to fetch memory stats").ThrowAsJavaScriptException();
        return Napi::Object::New(env);
    }

    vm_size_t pageSize;
    host_page_size(mach_host_self(), &pageSize);

    uint64_t free     = (uint64_t)vmstat.free_count * pageSize;
    uint64_t active   = (uint64_t)vmstat.active_count * pageSize;
    uint64_t inactive = (uint64_t)vmstat.inactive_count * pageSize;
    uint64_t wired    = (uint64_t)vmstat.wire_count * pageSize;
    uint64_t compressed = (uint64_t)vmstat.compressor_page_count * pageSize;

    uint64_t total = free + active + inactive + wired + compressed;
    uint64_t used  = active + wired + compressed;

    Napi::Object result = Napi::Object::New(env);
    result.Set("total", Napi::Number::New(env, total));
    result.Set("free", Napi::Number::New(env, free + inactive));
    result.Set("used", Napi::Number::New(env, used));
    result.Set("usedPercent", Napi::Number::New(env, (double)used / total));

    return result;
}

Napi::Object Init(Napi::Env env, Napi::Object exports) {
    exports.Set("getSystemMemoryUsage", Napi::Function::New(env, GetSystemMemoryUsage));
    return exports;
}

NODE_API_MODULE(memstat, Init)