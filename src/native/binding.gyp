{
  "targets": [
    {
      "target_name": "darwin-mem-stat",
      "sources": [ "memstat.mm" ],
      "cflags_xc": [ "-std=c++17", "-fexceptions" ],
      "include_dirs": [
        "<!@(node -p \"require('node-addon-api').include\")"
      ],
      "xcode_settings": {
        "OTHER_CPLUSPLUSFLAGS": ["-std=c++17", "-fexceptions"],
        "OTHER_LDFLAGS": ["-framework Foundation"]
      },
      "dependencies": [
        "<!(node -p \"require('node-addon-api').gyp\")"
      ]
    }
  ]
}