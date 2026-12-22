#pragma once
// Pannavic Web — Freestanding C++20 Common Utilities (Arena, SpanReader, ByteWriter, secure_zero)
// Zero stdlib / zero exceptions / zero RTTI.

#include <stdint.h>

namespace pv {

inline void secure_zero(volatile uint8_t* p, uint32_t len) {
  for (uint32_t i = 0; i < len; ++i) {
    p[i] = 0;
  }
}

inline uint32_t rotl32(uint32_t x, uint32_t n) {
  return (x << n) | (x >> (32u - n));
}

inline uint32_t rotr32(uint32_t x, uint32_t n) {
  return (x >> n) | (x << (32u - n));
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

inline uint32_t load_be32(const uint8_t* p) {
  return (static_cast<uint32_t>(p[0]) << 24u) |
         (static_cast<uint32_t>(p[1]) << 16u) |
         (static_cast<uint32_t>(p[2]) << 8u) |
         static_cast<uint32_t>(p[3]);
}

inline void store_be32(uint8_t* p, uint32_t v) {
  p[0] = static_cast<uint8_t>((v >> 24u) & 0xffu);
  p[1] = static_cast<uint8_t>((v >> 16u) & 0xffu);
  p[2] = static_cast<uint8_t>((v >> 8u) & 0xffu);
  p[3] = static_cast<uint8_t>(v & 0xffu);
}

inline void store_be64(uint8_t* p, uint64_t v) {
  store_be32(p, static_cast<uint32_t>(v >> 32u));
  store_be32(p + 4u, static_cast<uint32_t>(v & 0xffffffffull));
}

// Bounds-checked non-owning byte cursor for safe untrusted parsing
struct SpanReader {
  const uint8_t* data;
  uint32_t size;
  uint32_t pos;

  SpanReader(const uint8_t* d, uint32_t s) : data(d), size(s), pos(0) {}

  uint32_t remaining() const { return pos <= size ? (size - pos) : 0u; }

  bool read_u8(uint8_t& out) {
    if (pos >= size) return false;
    out = data[pos++];
    return true;
  }

  bool read_be16(uint16_t& out) {
    if (remaining() < 2u) return false;
    out = static_cast<uint16_t>((static_cast<uint16_t>(data[pos]) << 8u) | data[pos + 1u]);
    pos += 2u;
    return true;
  }

  bool read_be32(uint32_t& out) {
    if (remaining() < 4u) return false;
    out = load_be32(data + pos);
    pos += 4u;
    return true;
  }

  bool skip(uint32_t n) {
    if (remaining() < n) return false;
    pos += n;
    return true;
  }
};

// Fixed-capacity bounds-checked byte writer (writes directly into arena buffer)
struct ByteWriter {
  uint8_t* buf;
  uint32_t cap;
  uint32_t len;
  bool overflow;

  ByteWriter(uint8_t* b, uint32_t c) : buf(b), cap(c), len(0), overflow(false) {}

  bool write_byte(uint8_t b) {
    if (len >= cap) {
      overflow = true;
      return false;
    }
    buf[len++] = b;
    return true;
  }

  bool write_bytes(const uint8_t* src, uint32_t n) {
    if (n > cap - len) {
      overflow = true;
      return false;
    }
    for (uint32_t i = 0; i < n; ++i) buf[len + i] = src[i];
    len += n;
    return true;
  }

  bool write_cstr(const char* s) {
    while (*s) {
      if (!write_byte(static_cast<uint8_t>(*s++))) return false;
    }
    return true;
  }

  bool write_uint(uint32_t v) {
    char tmp[16];
    uint32_t n = 0;
    if (v == 0) {
      tmp[n++] = '0';
    } else {
      while (v > 0) {
        tmp[n++] = static_cast<char>('0' + (v % 10u));
        v /= 10u;
      }
    }
    for (uint32_t i = 0; i < n; ++i) {
      if (!write_byte(static_cast<uint8_t>(tmp[n - 1u - i]))) return false;
    }
    return true;
  }

  bool write_fixed2(int32_t hundredths) {
    if (hundredths < 0) {
      if (!write_byte('-')) return false;
      hundredths = -hundredths;
    }
    uint32_t whole = static_cast<uint32_t>(hundredths) / 100u;
    uint32_t frac = static_cast<uint32_t>(hundredths) % 100u;
    if (!write_uint(whole)) return false;
    if (!write_byte('.')) return false;
    if (!write_byte(static_cast<uint8_t>('0' + (frac / 10u)))) return false;
    return write_byte(static_cast<uint8_t>('0' + (frac % 10u)));
  }

  bool write_pad10(uint32_t v) {
    char tmp[10];
    for (int32_t i = 9; i >= 0; --i) {
      tmp[i] = static_cast<char>('0' + (v % 10u));
      v /= 10u;
    }
    return write_bytes(reinterpret_cast<const uint8_t*>(tmp), 10u);
  }
};

}  // namespace pv
