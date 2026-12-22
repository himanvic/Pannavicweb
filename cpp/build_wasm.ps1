$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$Src = Join-Path $Root "cpp\pannavic_core.cpp"
$OutDir = Join-Path $Root "wasm"
$WasmScalar = Join-Path $OutDir "pannavic_core.wasm"
$WasmSimd = Join-Path $OutDir "pannavic_core_simd.wasm"
$JsBridge = Join-Path $Root "vendor\pannavic_wasm.js"

if (-not (Test-Path $OutDir)) { New-Item -ItemType Directory -Path $OutDir | Out-Null }

# 1. Baseline scalar WASM (100% compatible with every browser including iOS < 16.4)
& clang++ `
  --target=wasm32 `
  -std=c++20 `
  -O3 `
  -nostdlib `
  -fno-exceptions `
  -fno-rtti `
  "-Wl,--no-entry" `
  "-Wl,--export-dynamic" `
  "-Wl,-z,stack-size=65536" `
  $Src `
  -o $WasmScalar

if ($LASTEXITCODE -ne 0) {
  throw "clang++ scalar WASM compilation failed with exit code $LASTEXITCODE"
}

# 2. SIMD (-msimd128) WASM (auto-selected on Windows, macOS, Linux, Android, iOS 16.4+)
& clang++ `
  --target=wasm32 `
  -std=c++20 `
  -O3 `
  -msimd128 `
  -nostdlib `
  -fno-exceptions `
  -fno-rtti `
  "-Wl,--no-entry" `
  "-Wl,--export-dynamic" `
  "-Wl,-z,stack-size=65536" `
  $Src `
  -o $WasmSimd

if ($LASTEXITCODE -ne 0) {
  throw "clang++ SIMD WASM compilation failed with exit code $LASTEXITCODE"
}

$scalarBytes = [System.IO.File]::ReadAllBytes($WasmScalar)
$simdBytes = [System.IO.File]::ReadAllBytes($WasmSimd)
$scalarB64 = [System.Convert]::ToBase64String($scalarBytes)
$simdB64 = [System.Convert]::ToBase64String($simdBytes)

$jsContent = @"
// Auto-generated offline WebAssembly bridge from cpp/pannavic_core.cpp
// Scalar: $($scalarBytes.Length) bytes | SIMD (-msimd128): $($simdBytes.Length) bytes
// Runs under strict connect-src 'none' CSP with zero network or fetch() calls.
const PANNAVIC_WASM_SCALAR_B64 = "$scalarB64";
const PANNAVIC_WASM_SIMD_B64 = "$simdB64";

// Minimal valid WASM SIMD probe (v128.const) for instant feature detection
const SIMD_PROBE = new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,22,1,20,0,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,11]);

let _instancePromise = null;

export function supportsWasmSimd() {
  try {
    return typeof WebAssembly !== "undefined" && typeof WebAssembly.validate === "function" && WebAssembly.validate(SIMD_PROBE);
  } catch {
    return false;
  }
}

export function decodeWasmBytes(preferSimd = true) {
  const useSimd = preferSimd && supportsWasmSimd();
  const bin = atob(useSimd ? PANNAVIC_WASM_SIMD_B64 : PANNAVIC_WASM_SCALAR_B64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export async function getPannavicWasm() {
  if (_instancePromise) return _instancePromise;
  _instancePromise = (async () => {
    const bytes = decodeWasmBytes(true);
    const { instance } = await WebAssembly.instantiate(bytes, {});
    const ex = instance.exports;
    return {
      ready: true,
      abi: ex.wasm_abi_version(),
      simd: Boolean(ex.wasm_simd_enabled?.()),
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
      autoCropBounds(rgbaU8, imgW, imgH, edgeThreshold = 140) {
        ex.wasm_arena_reset(0);
        const buf = this.allocU8(rgbaU8.length);
        buf.view.set(rgbaU8);
        const rectPtr = ex.wasm_alloc(16);
        ex.wasm_auto_crop_bounds(buf.ptr, imgW >>> 0, imgH >>> 0, edgeThreshold >>> 0, rectPtr);
        const rect = new Int32Array(ex.memory.buffer, rectPtr, 4);
        const out = { x: rect[0], y: rect[1], w: rect[2], h: rect[3] };
        ex.wasm_arena_reset(0);
        return out;
      },
      idCardToPdf(frontJpgU8, backJpgU8, { frontW = 0, frontH = 0, backW = 0, backH = 0, layout = 0 } = {}) {
        ex.wasm_arena_reset(0);
        const fBuf = this.allocU8(frontJpgU8.length);
        fBuf.view.set(frontJpgU8);
        const bBuf = this.allocU8(backJpgU8.length);
        bBuf.view.set(backJpgU8);
        const outCap = frontJpgU8.length + backJpgU8.length + 4096;
        const outPtr = ex.wasm_alloc(outCap);
        const pdfLen = ex.wasm_idcard_to_pdf(
          fBuf.ptr, frontJpgU8.length >>> 0, frontW >>> 0, frontH >>> 0,
          bBuf.ptr, backJpgU8.length >>> 0, backW >>> 0, backH >>> 0,
          layout >>> 0, outPtr, outCap >>> 0
        );
        if (!pdfLen) {
          ex.wasm_arena_reset(0);
          throw new Error("C++ PDF writer failed");
        }
        const out = new Uint8Array(ex.memory.buffer, outPtr, pdfLen).slice();
        ex.wasm_arena_reset(0);
        return out;
      },
      sha256(bytesU8) {
        ex.wasm_arena_reset(1);
        const inB = this.allocU8(Math.max(1, bytesU8.length));
        if (bytesU8.length) inB.view.set(bytesU8);
        const outPtr = ex.wasm_alloc(32);
        ex.wasm_sha256(inB.ptr, bytesU8.length >>> 0, outPtr);
        const res = new Uint8Array(ex.memory.buffer, outPtr, 32).slice();
        ex.wasm_arena_reset(1);
        return res;
      },
      aes256CbcEncrypt(keyU8, ivU8, dataU8) {
        ex.wasm_arena_reset(1);
        const kB = this.allocU8(32); kB.view.set(keyU8);
        const iB = this.allocU8(16); iB.view.set(ivU8);
        const dB = this.allocU8(Math.max(1, dataU8.length));
        if (dataU8.length) dB.view.set(dataU8);
        const outCap = (Math.floor(dataU8.length / 16) + 1) * 16;
        const outPtr = ex.wasm_alloc(outCap);
        const outLen = ex.wasm_aes256_cbc_encrypt(kB.ptr, iB.ptr, dB.ptr, dataU8.length >>> 0, outPtr);
        const res = new Uint8Array(ex.memory.buffer, outPtr, outLen).slice();
        ex.wasm_arena_reset(1);
        return res;
      },
      aes256CbcDecrypt(keyU8, ivU8, ctU8) {
        ex.wasm_arena_reset(1);
        const kB = this.allocU8(32); kB.view.set(keyU8);
        const iB = this.allocU8(16); iB.view.set(ivU8);
        const cB = this.allocU8(ctU8.length); cB.view.set(ctU8);
        const outPtr = ex.wasm_alloc(ctU8.length);
        const plainLen = ex.wasm_aes256_cbc_decrypt(kB.ptr, iB.ptr, cB.ptr, ctU8.length >>> 0, outPtr);
        if (plainLen < 0) {
          ex.wasm_arena_reset(1);
          throw new Error("AES-256 decryption failed (bad key or padding)");
        }
        const res = new Uint8Array(ex.memory.buffer, outPtr, plainLen).slice();
        ex.wasm_arena_reset(1);
        return res;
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
Write-Host "Built scalar: $($scalarBytes.Length) bytes | SIMD: $($simdBytes.Length) bytes"
Write-Host "Updated $JsBridge"
