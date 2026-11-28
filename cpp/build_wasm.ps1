$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$Src = Join-Path $Root "cpp\pannavic_core.cpp"
$OutDir = Join-Path $Root "wasm"
$WasmOut = Join-Path $OutDir "pannavic_core.wasm"
$JsBridge = Join-Path $Root "vendor\pannavic_wasm.js"

if (-not (Test-Path $OutDir)) { New-Item -ItemType Directory -Path $OutDir | Out-Null }

# Compile freestanding C++20 -> WebAssembly binary with Clang + wasm-ld
& clang++ `
  --target=wasm32 `
  -std=c++20 `
  -O3 `
  -nostdlib `
  "-Wl,--no-entry" `
  "-Wl,--export-dynamic" `
  "-Wl,-z,stack-size=65536" `
  $Src `
  -o $WasmOut

if ($LASTEXITCODE -ne 0) {
  throw "clang++ WASM compilation failed with exit code $LASTEXITCODE"
}

# Embed verified self-hosted WASM bytes in vendor/pannavic_wasm.js so instantiation succeeds even under connect-src 'none'
$bytes = [System.IO.File]::ReadAllBytes($WasmOut)
$b64 = [System.Convert]::ToBase64String($bytes)

$jsContent = @"
// Auto-generated offline WebAssembly bridge from cpp/pannavic_core.cpp ($($bytes.Length) bytes)
// Runs under strict connect-src 'none' CSP with zero network or fetch() calls.
const PANNAVIC_WASM_B64 = "$b64";

let _instancePromise = null;

export function decodeWasmBytes() {
  const bin = atob(PANNAVIC_WASM_B64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export async function getPannavicWasm() {
  if (_instancePromise) return _instancePromise;
  _instancePromise = (async () => {
    const bytes = decodeWasmBytes();
    const { instance } = await WebAssembly.instantiate(bytes, {});
    const ex = instance.exports;
    return {
      ready: true,
      abi: ex.wasm_abi_version(),
      binaryBytes: bytes.length,
      mem: ex.memory,
      exports: ex,
      allocU8(len) {
        const ptr = ex.wasm_alloc(len);
        if (!ptr) throw new Error("WASM memory limit reached");
        return { ptr, view: new Uint8Array(ex.memory.buffer, ptr, len) };
      },
      reset(zeroize = true) {
        ex.wasm_arena_reset(zeroize ? 1 : 0);
      },
      wipe(ptr, len) {
        ex.wasm_wipe(ptr, len);
      },
      printFilter(rgbaU8, pixelCount, modeCode) {
        ex.wasm_arena_reset(0);
        const buf = this.allocU8(rgbaU8.length);
        buf.view.set(rgbaU8);
        const inkBps = ex.wasm_print_filter(buf.ptr, pixelCount >>> 0, modeCode >>> 0);
        if (modeCode !== 0) rgbaU8.set(new Uint8Array(ex.memory.buffer, buf.ptr, rgbaU8.length));
        ex.wasm_arena_reset(0);
        return inkBps / 100;
      },
      compareRgba(aU8, bU8, pixelCount, threshold = 55) {
        ex.wasm_arena_reset(0);
        const aBuf = this.allocU8(aU8.length);
        aBuf.view.set(aU8);
        const bBuf = this.allocU8(bU8.length);
        bBuf.view.set(bU8);
        const diffs = ex.wasm_compare_rgba(aBuf.ptr, bBuf.ptr, pixelCount >>> 0, threshold >>> 0);
        bU8.set(new Uint8Array(ex.memory.buffer, bBuf.ptr, bU8.length));
        ex.wasm_arena_reset(0);
        return diffs;
      },
      redactRect(rgbaU8, imgW, imgH, rx, ry, rw, rh) {
        ex.wasm_arena_reset(0);
        const buf = this.allocU8(rgbaU8.length);
        buf.view.set(rgbaU8);
        ex.wasm_redact_rect(buf.ptr, imgW >>> 0, imgH >>> 0, rx >>> 0, ry >>> 0, rw >>> 0, rh >>> 0);
        rgbaU8.set(new Uint8Array(ex.memory.buffer, buf.ptr, rgbaU8.length));
        ex.wasm_arena_reset(1);
      },
      md5(bytesU8) {
        ex.wasm_arena_reset(1);
        const inB = this.allocU8(bytesU8.length);
        inB.view.set(bytesU8);
        const outPtr = ex.wasm_alloc(16);
        ex.wasm_md5(inB.ptr, bytesU8.length >>> 0, outPtr);
        const res = new Uint8Array(ex.memory.buffer, outPtr, 16).slice();
        ex.wasm_arena_reset(1);
        return res;
      },
      md5Iter50(seedU8, firstBlockLen = seedU8.length, outLen = 16) {
        ex.wasm_arena_reset(1);
        const workLen = Math.max(16, seedU8.length);
        const buf = this.allocU8(workLen);
        buf.view.set(seedU8);
        ex.wasm_md5(buf.ptr, firstBlockLen >>> 0, buf.ptr);
        ex.wasm_md5_iter50(buf.ptr, outLen >>> 0);
        const res = new Uint8Array(ex.memory.buffer, buf.ptr, outLen).slice();
        ex.wasm_arena_reset(1);
        return res;
      },
      rc4(keyU8, dataU8) {
        ex.wasm_arena_reset(1);
        const kB = this.allocU8(keyU8.length);
        kB.view.set(keyU8);
        const dB = this.allocU8(Math.max(1, dataU8.length));
        if (dataU8.length) dB.view.set(dataU8);
        const oPtr = ex.wasm_alloc(Math.max(1, dataU8.length));
        ex.wasm_rc4(kB.ptr, keyU8.length >>> 0, dB.ptr, dataU8.length >>> 0, oPtr);
        const res = dataU8.length ? new Uint8Array(ex.memory.buffer, oPtr, dataU8.length).slice() : new Uint8Array(0);
        ex.wasm_arena_reset(1);
        return res;
      },
      crc32(bytesU8) {
        ex.wasm_arena_reset(0);
        const b = this.allocU8(Math.max(1, bytesU8.length));
        if (bytesU8.length) b.view.set(bytesU8);
        const crc = ex.wasm_crc32(b.ptr, bytesU8.length >>> 0) >>> 0;
        ex.wasm_arena_reset(0);
        return crc;
      }
    };
  })();
  return _instancePromise;
}
"@

[System.IO.File]::WriteAllText($JsBridge, $jsContent, [System.Text.UTF8Encoding]::new($false))
Write-Host "Built $WasmOut ($($bytes.Length) bytes) + $JsBridge"
