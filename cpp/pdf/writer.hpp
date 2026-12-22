#pragma once
// Pannavic Web — Phase 1: Zero-Dependency PDF 1.4 Writer (2-Side ID Card -> A4)
// Embeds raw JPEG byte buffers verbatim as /DCTDecode Image XObjects with zero metadata leaks.

#include <stdint.h>
#include "../common/arena.hpp"

namespace pv {

struct JpegDim {
  uint32_t width;
  uint32_t height;
};

// Bounds-checked JPEG SOF0/SOF1/SOF2 dimension parser (no heap alloc, no traps)
inline bool parse_jpeg_dimensions(const uint8_t* data, uint32_t len, JpegDim& out) {
  if (!data || len < 4u) return false;
  SpanReader r(data, len);
  uint8_t m0 = 0, m1 = 0;
  if (!r.read_u8(m0) || !r.read_u8(m1) || m0 != 0xffu || m1 != 0xd8u) return false;

  while (r.remaining() >= 4u) {
    uint8_t b = 0;
    if (!r.read_u8(b)) return false;
    if (b != 0xffu) continue;
    while (b == 0xffu) {
      if (!r.read_u8(b)) return false;
    }
    if (b == 0xd9u || b == 0xdau) return false;  // EOI or SOS before SOF
    if (b == 0x01u || (b >= 0xd0u && b <= 0xd7u)) continue;  // standalone markers

    uint16_t seg_len = 0;
    if (!r.read_be16(seg_len) || seg_len < 2u) return false;

    if (b == 0xc0u || b == 0xc1u || b == 0xc2u) {
      if (r.remaining() < 5u) return false;
      uint8_t precision = 0;
      uint16_t h = 0, w = 0;
      r.read_u8(precision);
      r.read_be16(h);
      r.read_be16(w);
      if (w == 0 || h == 0) return false;
      out.width = w;
      out.height = h;
      return true;
    }
    if (!r.skip(static_cast<uint32_t>(seg_len - 2u))) return false;
  }
  return false;
}

inline void fit_rect_hundredths(uint32_t src_w, uint32_t src_h,
                                int32_t max_w_h, int32_t max_h_h,
                                int32_t& out_w_h, int32_t& out_h_h) {
  if (src_w == 0 || src_h == 0) {
    out_w_h = max_w_h;
    out_h_h = max_h_h;
    return;
  }
  // Compare max_w/src_w vs max_h/src_h using 64-bit integer math (zero floating point needed)
  uint64_t lhs = static_cast<uint64_t>(max_w_h) * src_h;
  uint64_t rhs = static_cast<uint64_t>(max_h_h) * src_w;
  if (lhs <= rhs) {
    out_w_h = max_w_h;
    out_h_h = static_cast<int32_t>((static_cast<uint64_t>(max_w_h) * src_h) / src_w);
  } else {
    out_h_h = max_h_h;
    out_w_h = static_cast<int32_t>((static_cast<uint64_t>(max_h_h) * src_w) / src_h);
  }
}

// Writes a clean, metadata-free A4 (595.28 x 841.89 pt) PDF embedding 1 or 2 JPEGs.
// layout: 0 = stacked (top/bottom), 1 = side-by-side.
// Returns total PDF byte length written into out_buf, or 0 on error.
inline uint32_t build_idcard_a4_pdf(
    const uint8_t* front_jpg, uint32_t front_len, uint32_t front_w, uint32_t front_h,
    const uint8_t* back_jpg, uint32_t back_len, uint32_t back_w, uint32_t back_h,
    uint32_t layout,
    uint8_t* out_buf, uint32_t out_cap) {
  if (!front_jpg || front_len == 0 || !back_jpg || back_len == 0 || !out_buf || out_cap < 1024u) {
    return 0;
  }

  if (front_w == 0 || front_h == 0) {
    JpegDim fd{0, 0};
    if (!parse_jpeg_dimensions(front_jpg, front_len, fd)) return 0;
    front_w = fd.width;
    front_h = fd.height;
  }
  if (back_w == 0 || back_h == 0) {
    JpegDim bd{0, 0};
    if (!parse_jpeg_dimensions(back_jpg, back_len, bd)) return 0;
    back_w = bd.width;
    back_h = bd.height;
  }

  constexpr int32_t kA4W = 59528;  // 595.28 pt * 100
  constexpr int32_t kA4H = 84189;  // 841.89 pt * 100

  int32_t fw_h = 0, fh_h = 0, fx_h = 0, fy_h = 0;
  int32_t bw_h = 0, bh_h = 0, bx_h = 0, by_h = 0;

  if (layout == 1u) {
    // Side-by-side on A4
    constexpr int32_t kMarginX = 3000;
    constexpr int32_t kGap = 1800;
    constexpr int32_t kBoxW = (kA4W - kMarginX * 2 - kGap) / 2;
    constexpr int32_t kBoxH = 42000;
    fit_rect_hundredths(front_w, front_h, kBoxW, kBoxH, fw_h, fh_h);
    fit_rect_hundredths(back_w, back_h, kBoxW, kBoxH, bw_h, bh_h);
    const int32_t cy = 54000;
    fx_h = kMarginX + (kBoxW - fw_h) / 2;
    fy_h = cy - fh_h / 2;
    bx_h = kA4W - kMarginX - kBoxW + (kBoxW - bw_h) / 2;
    by_h = cy - bh_h / 2;
  } else {
    // Stacked top/bottom on A4
    constexpr int32_t kMarginX = 4800;
    constexpr int32_t kBoxW = kA4W - kMarginX * 2;
    constexpr int32_t kBoxH = 34000;
    fit_rect_hundredths(front_w, front_h, kBoxW, kBoxH, fw_h, fh_h);
    fit_rect_hundredths(back_w, back_h, kBoxW, kBoxH, bw_h, bh_h);
    fx_h = (kA4W - fw_h) / 2;
    fy_h = 61200 - fh_h / 2;  // Top half (PDF origin is bottom-left)
    bx_h = (kA4W - bw_h) / 2;
    by_h = 23000 - bh_h / 2;  // Bottom half
  }

  // Build content stream into small stack buffer
  uint8_t stream_buf[256];
  ByteWriter cs(stream_buf, sizeof(stream_buf));
  cs.write_cstr("q ");
  cs.write_fixed2(fw_h); cs.write_cstr(" 0 0 "); cs.write_fixed2(fh_h); cs.write_cstr(" ");
  cs.write_fixed2(fx_h); cs.write_cstr(" "); cs.write_fixed2(fy_h); cs.write_cstr(" cm /Im1 Do Q\n");
  cs.write_cstr("q ");
  cs.write_fixed2(bw_h); cs.write_cstr(" 0 0 "); cs.write_fixed2(bh_h); cs.write_cstr(" ");
  cs.write_fixed2(bx_h); cs.write_cstr(" "); cs.write_fixed2(by_h); cs.write_cstr(" cm /Im2 Do Q\n");
  if (cs.overflow) return 0;

  ByteWriter w(out_buf, out_cap);
  uint32_t offsets[7] = {0};

  // Header with binary marker comment
  w.write_cstr("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n");

  // 1: Catalog
  offsets[1] = w.len;
  w.write_cstr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  // 2: Pages
  offsets[2] = w.len;
  w.write_cstr("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");

  // 3: Page
  offsets[3] = w.len;
  w.write_cstr("3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] ");
  w.write_cstr("/Resources << /XObject << /Im1 5 0 R /Im2 6 0 R >> >> /Contents 4 0 R >>\nendobj\n");

  // 4: Content Stream
  offsets[4] = w.len;
  w.write_cstr("4 0 obj\n<< /Length ");
  w.write_uint(cs.len);
  w.write_cstr(" >>\nstream\n");
  w.write_bytes(stream_buf, cs.len);
  w.write_cstr("endstream\nendobj\n");

  // 5: Front Image XObject
  offsets[5] = w.len;
  w.write_cstr("5 0 obj\n<< /Type /XObject /Subtype /Image /Width ");
  w.write_uint(front_w);
  w.write_cstr(" /Height ");
  w.write_uint(front_h);
  w.write_cstr(" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ");
  w.write_uint(front_len);
  w.write_cstr(" >>\nstream\n");
  w.write_bytes(front_jpg, front_len);
  w.write_cstr("\nendstream\nendobj\n");

  // 6: Back Image XObject
  offsets[6] = w.len;
  w.write_cstr("6 0 obj\n<< /Type /XObject /Subtype /Image /Width ");
  w.write_uint(back_w);
  w.write_cstr(" /Height ");
  w.write_uint(back_h);
  w.write_cstr(" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ");
  w.write_uint(back_len);
  w.write_cstr(" >>\nstream\n");
  w.write_bytes(back_jpg, back_len);
  w.write_cstr("\nendstream\nendobj\n");

  // XRef table
  uint32_t xref_offset = w.len;
  w.write_cstr("xref\n0 7\n0000000000 65535 f \n");
  for (uint32_t i = 1; i <= 6u; ++i) {
    w.write_pad10(offsets[i]);
    w.write_cstr(" 00000 n \n");
  }

  // Trailer (zero /Info metadata dictionary for forensic privacy)
  w.write_cstr("trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n");
  w.write_uint(xref_offset);
  w.write_cstr("\n%%EOF\n");

  return w.overflow ? 0u : w.len;
}

}  // namespace pv
