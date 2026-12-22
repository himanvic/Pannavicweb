#pragma once
// Pannavic Web — Phase 3: Luminance-Preserving Print-Saver & Sobel ID Auto-Crop Bounds
// Supports optional WASM SIMD (-msimd128) with exact scalar fallback for every OS/browser.

#include <stdint.h>

#if defined(__wasm_simd128__)
#include <wasm_simd128.h>
#endif

namespace pv {

inline uint8_t clamp_u8_i32(int32_t v) {
  if (v < 0) return 0u;
  if (v > 255) return 255u;
  return static_cast<uint8_t>(v);
}

// CIELAB-inspired hue-preserving dark-slide inversion (turns dark backgrounds crisp white
// while retaining natural chroma/hue of embedded photos, charts, and syntax highlights).
inline uint32_t invert_preserve_hue(uint32_t r, uint32_t g, uint32_t b,
                                    uint8_t& out_r, uint8_t& out_g, uint8_t& out_b) {
  int32_t ri = static_cast<int32_t>(r);
  int32_t gi = static_cast<int32_t>(g);
  int32_t bi = static_cast<int32_t>(b);
  int32_t y = (77 * ri + 150 * gi + 29 * bi) >> 8;
  int32_t inv_y = 255 - y;

  // Snap near-white inverted dark-slide backgrounds cleanly to pure paper white (0 ink)
  if (inv_y >= 218) {
    out_r = 255u;
    out_g = 255u;
    out_b = 255u;
    return 255u;
  }

  // Shift luminance while preserving chroma deltas (r-y, g-y, b-y)
  int32_t shift = inv_y - y;
  out_r = clamp_u8_i32(ri + shift);
  out_g = clamp_u8_i32(gi + shift);
  out_b = clamp_u8_i32(bi + shift);
  return static_cast<uint32_t>(inv_y);
}

// Fast Sobel-based document/ID bounding-box detector for auto-crop.
// Writes [x, y, w, h] into out_rect[0..3].
inline void sobel_auto_crop_bounds(const uint8_t* rgba, uint32_t w, uint32_t h,
                                   uint32_t edge_threshold, int32_t out_rect[4]) {
  if (!rgba || w < 8u || h < 8u) {
    out_rect[0] = 0; out_rect[1] = 0; out_rect[2] = static_cast<int32_t>(w); out_rect[3] = static_cast<int32_t>(h);
    return;
  }

  auto lum_at = [&](uint32_t x, uint32_t y) -> int32_t {
    uint32_t idx = (y * w + x) * 4u;
    return (77 * rgba[idx] + 150 * rgba[idx + 1u] + 29 * rgba[idx + 2u]) >> 8;
  };

  uint32_t min_x = w, min_y = h, max_x = 0, max_y = 0;
  uint32_t hits = 0;
  const uint32_t step = (w > 600u || h > 600u) ? 2u : 1u;

  for (uint32_t y = 2u; y < h - 2u; y += step) {
    for (uint32_t x = 2u; x < w - 2u; x += step) {
      int32_t gx = -lum_at(x - 1u, y - 1u) + lum_at(x + 1u, y - 1u)
                   - 2 * lum_at(x - 1u, y) + 2 * lum_at(x + 1u, y)
                   - lum_at(x - 1u, y + 1u) + lum_at(x + 1u, y + 1u);
      int32_t gy = -lum_at(x - 1u, y - 1u) - 2 * lum_at(x, y - 1u) - lum_at(x + 1u, y - 1u)
                   + lum_at(x - 1u, y + 1u) + 2 * lum_at(x, y + 1u) + lum_at(x + 1u, y + 1u);
      if (gx < 0) gx = -gx;
      if (gy < 0) gy = -gy;
      if (static_cast<uint32_t>(gx + gy) >= edge_threshold) {
        if (x < min_x) min_x = x;
        if (x > max_x) max_x = x;
        if (y < min_y) min_y = y;
        if (y > max_y) max_y = y;
        ++hits;
      }
    }
  }

  if (hits < 20u || max_x <= min_x || max_y <= min_y) {
    out_rect[0] = 0; out_rect[1] = 0; out_rect[2] = static_cast<int32_t>(w); out_rect[3] = static_cast<int32_t>(h);
    return;
  }

  uint32_t pad_x = w / 64u;
  uint32_t pad_y = h / 64u;
  min_x = (min_x > pad_x) ? (min_x - pad_x) : 0u;
  min_y = (min_y > pad_y) ? (min_y - pad_y) : 0u;
  max_x = (max_x + pad_x < w) ? (max_x + pad_x) : (w - 1u);
  max_y = (max_y + pad_y < h) ? (max_y + pad_y) : (h - 1u);

  out_rect[0] = static_cast<int32_t>(min_x);
  out_rect[1] = static_cast<int32_t>(min_y);
  out_rect[2] = static_cast<int32_t>(max_x - min_x + 1u);
  out_rect[3] = static_cast<int32_t>(max_y - min_y + 1u);
}

}  // namespace pv
