// Pannavic Web — Freestanding C++20 WebAssembly Compute Kernel
// Compiled with: clang++ --target=wasm32 -std=c++20 -O3 -nostdlib
// Zero third-party dependencies, zero heap fragmentation, explicit memory zeroization.

#include <stdint.h>
#include "common/arena.hpp"
#include "pdf/writer.hpp"
#include "crypto/sha256.hpp"
#include "crypto/aes256.hpp"
#include "img/simd_ops.hpp"

extern "C" {
extern unsigned char __heap_base;
}

namespace {

constexpr uint32_t kPageSize = 65536u;
uint32_t g_heap_cursor = 0;

inline uint32_t align16(uint32_t v) {
  return (v + 15u) & ~15u;
}

inline uint32_t heap_start() {
  return align16(static_cast<uint32_t>(reinterpret_cast<uintptr_t>(&__heap_base)));
}

inline void ensure_init() {
  if (g_heap_cursor == 0) {
    g_heap_cursor = heap_start();
  }
}

inline uint32_t rotl32(uint32_t x, uint32_t n) {
  return (x << n) | (x >> (32u - n));
}

inline uint32_t load_le32(const uint8_t* p) {
  return static_cast<uint32_t>(p[0]) |
         (static_cast<uint32_t>(p[1]) << 8u) |
         (static_cast<uint32_t>(p[2]) << 16u) |
         (static_cast<uint32_t>(p[3]) << 24u);
}

inline void store_le32(uint8_t* p, uint32_t v) {
  p[0] = static_cast<uint8_t>(v & 0xffu);
  p[1] = static_cast<uint8_t>((v >> 8u) & 0xffu);
  p[2] = static_cast<uint8_t>((v >> 16u) & 0xffu);
  p[3] = static_cast<uint8_t>((v >> 24u) & 0xffu);
}

inline void secure_zero(volatile uint8_t* p, uint32_t len) {
  for (uint32_t i = 0; i < len; ++i) {
    p[i] = 0;
  }
}

constexpr uint32_t kMd5K[64] = {
    0xd76aa478u, 0xe8c7b756u, 0x242070dbu, 0xc1bdceeeu,
    0xf57c0fafu, 0x4787c62au, 0xa8304613u, 0xfd469501u,
    0x698098d8u, 0x8b44f7afu, 0xffff5bb1u, 0x895cd7beu,
    0x6b901122u, 0xfd987193u, 0xa679438eu, 0x49b40821u,
    0xf61e2562u, 0xc040b340u, 0x265e5a51u, 0xe9b6c7aau,
    0xd62f105du, 0x02441453u, 0xd8a1e681u, 0xe7d3fbc8u,
    0x21e1cde6u, 0xc33707d6u, 0xf4d50d87u, 0x455a14edu,
    0xa9e3e905u, 0xfcefa3f8u, 0x676f02d9u, 0x8d2a4c8au,
    0xfffa3942u, 0x8771f681u, 0x6d9d6122u, 0xfde5380cu,
    0xa4beea44u, 0x4bdecfa9u, 0xf6bb4b60u, 0xbebfbc70u,
    0x289b7ec6u, 0xeaa127fau, 0xd4ef3085u, 0x04881d05u,
    0xd9d4d039u, 0xe6db99e5u, 0x1fa27cf8u, 0xc4ac5665u,
    0xf4292244u, 0x432aff97u, 0xab9423a7u, 0xfc93a039u,
    0x655b59c3u, 0x8f0ccc92u, 0xffeff47du, 0x85845dd1u,
    0x6fa87e4fu, 0xfe2ce6e0u, 0xa3014314u, 0x4e0811a1u,
    0xf7537e82u, 0xbd3af235u, 0x2ad7d2bbu, 0xeb86d391u,
};

constexpr uint8_t kMd5S[64] = {
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5,  9, 14, 20, 5,  9, 14, 20, 5,  9, 14, 20, 5,  9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
};

void md5_compress_block(uint32_t state[4], const uint8_t block[64]) {
  uint32_t M[16];
  for (uint32_t j = 0; j < 16; ++j) {
    M[j] = load_le32(block + j * 4u);
  }
  uint32_t A = state[0], B = state[1], C = state[2], D = state[3];
  for (uint32_t j = 0; j < 64; ++j) {
    uint32_t F = 0, g = 0;
    if (j < 16) {
      F = (B & C) | ((~B) & D);
      g = j;
    } else if (j < 32) {
      F = (D & B) | ((~D) & C);
      g = (5u * j + 1u) & 15u;
    } else if (j < 48) {
      F = B ^ C ^ D;
      g = (3u * j + 5u) & 15u;
    } else {
      F = C ^ (B | (~D));
      g = (7u * j) & 15u;
    }
    F += A + kMd5K[j] + M[g];
    A = D;
    D = C;
    C = B;
    B += rotl32(F, kMd5S[j]);
  }
  state[0] += A;
  state[1] += B;
  state[2] += C;
  state[3] += D;
  secure_zero(reinterpret_cast<volatile uint8_t*>(M), sizeof(M));
}

void md5_compute(const uint8_t* data, uint32_t len, uint8_t out[16]) {
  uint32_t state[4] = {0x67452301u, 0xefcdab89u, 0x98badcfeu, 0x10325476u};
  uint8_t block[64];

  uint32_t i = 0;
  for (; i + 64u <= len; i += 64u) {
    md5_compress_block(state, data + i);
  }

  uint32_t rem = len - i;
  for (uint32_t k = 0; k < 64; ++k) block[k] = 0;
  for (uint32_t k = 0; k < rem; ++k) block[k] = data[i + k];
  block[rem] = 0x80u;

  if (rem >= 56u) {
    md5_compress_block(state, block);
    for (uint32_t k = 0; k < 64; ++k) block[k] = 0;
  }

  uint64_t bit_len = static_cast<uint64_t>(len) * 8ull;
  store_le32(block + 56, static_cast<uint32_t>(bit_len & 0xffffffffull));
  store_le32(block + 60, static_cast<uint32_t>(bit_len >> 32u));
  md5_compress_block(state, block);

  for (uint32_t k = 0; k < 4; ++k) {
    store_le32(out + k * 4u, state[k]);
  }
  secure_zero(block, sizeof(block));
}

}  // namespace

#define WASM_EXPORT extern "C" __attribute__((visibility("default")))

WASM_EXPORT uint32_t wasm_abi_version() {
  return 20261222u;
}

WASM_EXPORT uint32_t wasm_simd_enabled() {
#if defined(__wasm_simd128__)
  return 1u;
#else
  return 0u;
#endif
}

WASM_EXPORT uint32_t wasm_alloc(uint32_t size) {
  ensure_init();
  uint32_t aligned = align16(size == 0 ? 16u : size);
  uint64_t needed = static_cast<uint64_t>(g_heap_cursor) + aligned;
  uint64_t cur_bytes = static_cast<uint64_t>(__builtin_wasm_memory_size(0)) * kPageSize;
  if (needed > cur_bytes) {
    uint64_t delta_pages = (needed - cur_bytes + kPageSize - 1ull) / kPageSize;
    if (__builtin_wasm_memory_grow(0, static_cast<int32_t>(delta_pages)) < 0) {
      return 0;
    }
  }
  uint32_t ptr = g_heap_cursor;
  g_heap_cursor = static_cast<uint32_t>(needed);
  return ptr;
}

WASM_EXPORT void wasm_wipe(uint32_t ptr, uint32_t len) {
  if (!ptr || !len) return;
  secure_zero(reinterpret_cast<volatile uint8_t*>(static_cast<uintptr_t>(ptr)), len);
}

WASM_EXPORT void wasm_arena_reset(uint32_t zeroize) {
  ensure_init();
  uint32_t start = heap_start();
  if (zeroize && g_heap_cursor > start) {
    secure_zero(reinterpret_cast<volatile uint8_t*>(static_cast<uintptr_t>(start)),
                g_heap_cursor - start);
  }
  g_heap_cursor = start;
}

WASM_EXPORT uint32_t wasm_heap_used() {
  ensure_init();
  return g_heap_cursor - heap_start();
}

// Print-Saver Filter + Ink Coverage Meter
// mode: 0 = measure only, 1 = invert, 2 = eco-grey, 3 = crisp B&W threshold
// Returns ink coverage in basis points (0 .. 10000 => 0.00% .. 100.00%).
WASM_EXPORT uint32_t wasm_print_filter(uint32_t rgba_ptr, uint32_t pixel_count, uint32_t mode) {
  if (!rgba_ptr || pixel_count == 0) return 0;
  uint8_t* p = reinterpret_cast<uint8_t*>(static_cast<uintptr_t>(rgba_ptr));
  uint64_t ink_sum = 0;

  for (uint32_t i = 0; i < pixel_count; ++i) {
    uint32_t idx = i * 4u;
    uint32_t r = p[idx];
    uint32_t g = p[idx + 1u];
    uint32_t b = p[idx + 2u];
    uint32_t lum = (77u * r + 150u * g + 29u * b) >> 8u;

    if (mode == 1u) {
      r = 255u - r;
      g = 255u - g;
      b = 255u - b;
      p[idx] = static_cast<uint8_t>(r);
      p[idx + 1u] = static_cast<uint8_t>(g);
      p[idx + 2u] = static_cast<uint8_t>(b);
      lum = (77u * r + 150u * g + 29u * b) >> 8u;
    } else if (mode == 2u) {
      uint32_t boosted = ((lum * 294u) >> 8u) + 18u;
      if (boosted > 255u) boosted = 255u;
      p[idx] = static_cast<uint8_t>(boosted);
      p[idx + 1u] = static_cast<uint8_t>(boosted);
      p[idx + 2u] = static_cast<uint8_t>(boosted);
      lum = boosted;
    } else if (mode == 3u) {
      uint8_t v = (lum < 145u) ? 25u : 255u;
      p[idx] = v;
      p[idx + 1u] = v;
      p[idx + 2u] = v;
      lum = v;
    } else if (mode == 4u) {
      uint8_t nr = 0, ng = 0, nb = 0;
      lum = pv::invert_preserve_hue(r, g, b, nr, ng, nb);
      p[idx] = nr;
      p[idx + 1u] = ng;
      p[idx + 2u] = nb;
    }
    ink_sum += (255u - lum);
  }

  return static_cast<uint32_t>((ink_sum * 10000ull) / (static_cast<uint64_t>(pixel_count) * 255ull));
}

// Native RGBA Side-by-Side Frame Diff -> paints altered pixels (239, 68, 68, 255) into B
// Returns count of differing pixels.
WASM_EXPORT uint32_t wasm_compare_rgba(uint32_t a_ptr, uint32_t b_ptr, uint32_t pixel_count, uint32_t threshold) {
  if (!a_ptr || !b_ptr || pixel_count == 0) return 0;
  const uint8_t* a = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(a_ptr));
  uint8_t* b = reinterpret_cast<uint8_t*>(static_cast<uintptr_t>(b_ptr));
  uint32_t diffs = 0;

  for (uint32_t i = 0; i < pixel_count; ++i) {
    uint32_t idx = i * 4u;
    int32_t dr = static_cast<int32_t>(a[idx]) - static_cast<int32_t>(b[idx]);
    int32_t dg = static_cast<int32_t>(a[idx + 1u]) - static_cast<int32_t>(b[idx + 1u]);
    int32_t db = static_cast<int32_t>(a[idx + 2u]) - static_cast<int32_t>(b[idx + 2u]);
    if (dr < 0) dr = -dr;
    if (dg < 0) dg = -dg;
    if (db < 0) db = -db;
    if (static_cast<uint32_t>(dr + dg + db) > threshold) {
      diffs++;
      b[idx] = 239u;
      b[idx + 1u] = 68u;
      b[idx + 2u] = 68u;
      b[idx + 3u] = 255u;
    }
  }
  return diffs;
}

// Permanent True-Pixel Blackout inside WASM RGBA frame
WASM_EXPORT void wasm_redact_rect(uint32_t rgba_ptr, uint32_t img_w, uint32_t img_h,
                                  uint32_t rx, uint32_t ry, uint32_t rw, uint32_t rh) {
  if (!rgba_ptr || img_w == 0 || img_h == 0) return;
  uint8_t* p = reinterpret_cast<uint8_t*>(static_cast<uintptr_t>(rgba_ptr));
  uint32_t x_end = rx + rw;
  uint32_t y_end = ry + rh;
  if (x_end > img_w) x_end = img_w;
  if (y_end > img_h) y_end = img_h;
  for (uint32_t y = ry; y < y_end; ++y) {
    uint32_t row = y * img_w * 4u;
    for (uint32_t x = rx; x < x_end; ++x) {
      uint32_t idx = row + x * 4u;
      p[idx] = 0;
      p[idx + 1u] = 0;
      p[idx + 2u] = 0;
      p[idx + 3u] = 255u;
    }
  }
}

// Standard MD5 (16-byte out) + R=3 50-round iteration in WASM memory
WASM_EXPORT void wasm_md5(uint32_t in_ptr, uint32_t in_len, uint32_t out_ptr) {
  const uint8_t* in = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(in_ptr));
  uint8_t* out = reinterpret_cast<uint8_t*>(static_cast<uintptr_t>(out_ptr));
  md5_compute(in, in_len, out);
}

WASM_EXPORT void wasm_md5_iter50(uint32_t buf_ptr, uint32_t digest_len) {
  uint8_t* buf = reinterpret_cast<uint8_t*>(static_cast<uintptr_t>(buf_ptr));
  uint8_t tmp[16];
  for (uint32_t round = 0; round < 50u; ++round) {
    md5_compute(buf, digest_len, tmp);
    for (uint32_t k = 0; k < 16u; ++k) buf[k] = tmp[k];
  }
  secure_zero(tmp, sizeof(tmp));
}

// RC4 stream cipher with automatic S-box wipe
WASM_EXPORT void wasm_rc4(uint32_t key_ptr, uint32_t key_len,
                          uint32_t data_ptr, uint32_t data_len, uint32_t out_ptr) {
  if (!key_ptr || key_len == 0 || !out_ptr) return;
  const uint8_t* key = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(key_ptr));
  const uint8_t* data = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(data_ptr));
  uint8_t* out = reinterpret_cast<uint8_t*>(static_cast<uintptr_t>(out_ptr));

  uint8_t S[256];
  for (uint32_t i = 0; i < 256u; ++i) S[i] = static_cast<uint8_t>(i);
  uint32_t j = 0;
  for (uint32_t i = 0; i < 256u; ++i) {
    j = (j + S[i] + key[i % key_len]) & 255u;
    uint8_t t = S[i];
    S[i] = S[j];
    S[j] = t;
  }
  uint32_t i = 0;
  j = 0;
  for (uint32_t k = 0; k < data_len; ++k) {
    i = (i + 1u) & 255u;
    j = (j + S[i]) & 255u;
    uint8_t t = S[i];
    S[i] = S[j];
    S[j] = t;
    out[k] = static_cast<uint8_t>(data[k] ^ S[(static_cast<uint32_t>(S[i]) + S[j]) & 255u]);
  }
  secure_zero(S, sizeof(S));
}

// Fast IEEE 802.3 CRC-32 for OpenXML ZIP entry verification
WASM_EXPORT uint32_t wasm_crc32(uint32_t data_ptr, uint32_t len) {
  const uint8_t* p = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(data_ptr));
  uint32_t crc = 0xffffffffu;
  for (uint32_t i = 0; i < len; ++i) {
    crc ^= p[i];
    for (uint32_t b = 0; b < 8u; ++b) {
      crc = (crc >> 1u) ^ (0xedb88320u & (0u - (crc & 1u)));
    }
  }
  return ~crc;
}

// Backward ZIP End-of-Central-Directory scanner (0x06054b50) inside native WASM memory
WASM_EXPORT int32_t wasm_find_zip_eocd(uint32_t data_ptr, uint32_t len) {
  if (!data_ptr || len < 22u) return -1;
  const uint8_t* p = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(data_ptr));
  uint32_t min_pos = (len > 65558u) ? (len - 65558u) : 0u;
  for (int32_t i = static_cast<int32_t>(len - 22u); i >= static_cast<int32_t>(min_pos); --i) {
    if (p[i] == 0x50u && p[i + 1] == 0x4bu && p[i + 2] == 0x05u && p[i + 3] == 0x06u) {
      return i;
    }
  }
  return -1;
}

// Phase 1: Zero-dependency A4 PDF writer embedding 2 JPEGs verbatim (layout: 0=stacked, 1=side-by-side)
WASM_EXPORT uint32_t wasm_idcard_to_pdf(
    uint32_t front_ptr, uint32_t front_len, uint32_t front_w, uint32_t front_h,
    uint32_t back_ptr, uint32_t back_len, uint32_t back_w, uint32_t back_h,
    uint32_t layout, uint32_t out_ptr, uint32_t out_cap) {
  const uint8_t* f = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(front_ptr));
  const uint8_t* b = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(back_ptr));
  uint8_t* out = reinterpret_cast<uint8_t*>(static_cast<uintptr_t>(out_ptr));
  return pv::build_idcard_a4_pdf(f, front_len, front_w, front_h, b, back_len, back_w, back_h, layout, out, out_cap);
}

// Phase 2: Constant-time SHA-256 (32-byte digest)
WASM_EXPORT void wasm_sha256(uint32_t in_ptr, uint32_t in_len, uint32_t out_ptr) {
  if (!out_ptr) return;
  const uint8_t* in = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(in_ptr));
  uint8_t* out = reinterpret_cast<uint8_t*>(static_cast<uintptr_t>(out_ptr));
  pv::sha256_compute(in, in_len, out);
}

// Phase 2: Constant-time GF(2^8) AES-256-CBC Encrypt/Decrypt (PKCS#7 padded)
WASM_EXPORT uint32_t wasm_aes256_cbc_encrypt(
    uint32_t key_ptr, uint32_t iv_ptr, uint32_t data_ptr, uint32_t data_len, uint32_t out_ptr) {
  if (!key_ptr || !iv_ptr || !out_ptr) return 0;
  const uint8_t* key = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(key_ptr));
  const uint8_t* iv = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(iv_ptr));
  const uint8_t* data = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(data_ptr));
  uint8_t* out = reinterpret_cast<uint8_t*>(static_cast<uintptr_t>(out_ptr));
  return pv::aes256_cbc_encrypt(key, iv, data, data_len, out);
}

WASM_EXPORT int32_t wasm_aes256_cbc_decrypt(
    uint32_t key_ptr, uint32_t iv_ptr, uint32_t data_ptr, uint32_t data_len, uint32_t out_ptr) {
  if (!key_ptr || !iv_ptr || !data_ptr || !out_ptr) return -1;
  const uint8_t* key = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(key_ptr));
  const uint8_t* iv = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(iv_ptr));
  const uint8_t* data = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(data_ptr));
  uint8_t* out = reinterpret_cast<uint8_t*>(static_cast<uintptr_t>(out_ptr));
  return pv::aes256_cbc_decrypt(key, iv, data, data_len, out);
}

// Phase 3: Sobel document/ID auto-crop bounds -> writes [x, y, w, h] int32[4]
WASM_EXPORT void wasm_auto_crop_bounds(
    uint32_t rgba_ptr, uint32_t w, uint32_t h, uint32_t edge_threshold, uint32_t out_rect_ptr) {
  if (!out_rect_ptr) return;
  const uint8_t* rgba = reinterpret_cast<const uint8_t*>(static_cast<uintptr_t>(rgba_ptr));
  int32_t* out_rect = reinterpret_cast<int32_t*>(static_cast<uintptr_t>(out_rect_ptr));
  pv::sobel_auto_crop_bounds(rgba, w, h, edge_threshold, out_rect);
}
