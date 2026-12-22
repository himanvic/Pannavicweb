#pragma once
// Pannavic Web — Phase 2: Constant-Time GF(2^8) AES-256-CBC (Zero Secret-Dependent Table Lookups)
// Uses algebraic GF(2^8) inversion / affine S-box computation to resist cache-timing attacks.

#include <stdint.h>
#include "../common/arena.hpp"

namespace pv {

namespace aes_detail {

inline uint8_t gf_mul(uint8_t a, uint8_t b) {
  uint8_t p = 0;
  for (uint32_t i = 0; i < 8u; ++i) {
    uint8_t mask = static_cast<uint8_t>(0u - (b & 1u));
    p ^= static_cast<uint8_t>(a & mask);
    uint8_t hi = static_cast<uint8_t>(0u - ((a >> 7u) & 1u));
    a = static_cast<uint8_t>((a << 1u) ^ (0x1bu & hi));
    b >>= 1u;
  }
  return p;
}

inline uint8_t gf_inv(uint8_t a) {
  // a^254 in GF(2^8) — constant-time Fermat inversion (0 maps to 0)
  uint8_t a2 = gf_mul(a, a);
  uint8_t a3 = gf_mul(a2, a);
  uint8_t a6 = gf_mul(a3, a3);
  uint8_t a12 = gf_mul(a6, a6);
  uint8_t a15 = gf_mul(a12, a3);
  uint8_t a30 = gf_mul(a15, a15);
  uint8_t a60 = gf_mul(a30, a30);
  uint8_t a120 = gf_mul(a60, a60);
  uint8_t a126 = gf_mul(a120, a6);
  uint8_t a127 = gf_mul(a126, a);
  return gf_mul(a127, a127);
}

inline uint8_t rotl8(uint8_t x, uint32_t n) {
  return static_cast<uint8_t>((x << n) | (x >> (8u - n)));
}

inline uint8_t sbox_ct(uint8_t x) {
  uint8_t inv = gf_inv(x);
  return static_cast<uint8_t>(
      inv ^ rotl8(inv, 1u) ^ rotl8(inv, 2u) ^ rotl8(inv, 3u) ^ rotl8(inv, 4u) ^ 0x63u);
}

inline uint8_t inv_sbox_ct(uint8_t x) {
  uint8_t y = static_cast<uint8_t>(rotl8(x, 1u) ^ rotl8(x, 3u) ^ rotl8(x, 6u) ^ 0x05u);
  return gf_inv(y);
}

inline uint8_t xtime(uint8_t x) {
  uint8_t hi = static_cast<uint8_t>(0u - ((x >> 7u) & 1u));
  return static_cast<uint8_t>((x << 1u) ^ (0x1bu & hi));
}

inline void key_expand_256(const uint8_t key[32], uint8_t rk[240]) {
  for (uint32_t i = 0; i < 32u; ++i) rk[i] = key[i];
  uint8_t rcon = 1u;
  uint32_t bytes_gen = 32u;
  while (bytes_gen < 240u) {
    uint8_t t[4];
    for (uint32_t i = 0; i < 4u; ++i) t[i] = rk[bytes_gen - 4u + i];
    if ((bytes_gen % 32u) == 0u) {
      uint8_t tmp = t[0];
      t[0] = static_cast<uint8_t>(sbox_ct(t[1]) ^ rcon);
      t[1] = sbox_ct(t[2]);
      t[2] = sbox_ct(t[3]);
      t[3] = sbox_ct(tmp);
      rcon = xtime(rcon);
    } else if ((bytes_gen % 32u) == 16u) {
      for (uint32_t i = 0; i < 4u; ++i) t[i] = sbox_ct(t[i]);
    }
    for (uint32_t i = 0; i < 4u; ++i) {
      rk[bytes_gen] = static_cast<uint8_t>(rk[bytes_gen - 32u] ^ t[i]);
      ++bytes_gen;
    }
  }
}

inline void add_round_key(uint8_t s[16], const uint8_t* rk) {
  for (uint32_t i = 0; i < 16u; ++i) s[i] ^= rk[i];
}

inline void shift_rows(uint8_t s[16]) {
  uint8_t t;
  t = s[1]; s[1] = s[5]; s[5] = s[9]; s[9] = s[13]; s[13] = t;
  t = s[2]; s[2] = s[10]; s[10] = t; t = s[6]; s[6] = s[14]; s[14] = t;
  t = s[15]; s[15] = s[11]; s[11] = s[7]; s[7] = s[3]; s[3] = t;
}

inline void inv_shift_rows(uint8_t s[16]) {
  uint8_t t;
  t = s[13]; s[13] = s[9]; s[9] = s[5]; s[5] = s[1]; s[1] = t;
  t = s[2]; s[2] = s[10]; s[10] = t; t = s[6]; s[6] = s[14]; s[14] = t;
  t = s[3]; s[3] = s[7]; s[7] = s[11]; s[11] = s[15]; s[15] = t;
}

inline void mix_columns(uint8_t s[16]) {
  for (uint32_t c = 0; c < 4u; ++c) {
    uint8_t* col = s + c * 4u;
    uint8_t a0 = col[0], a1 = col[1], a2 = col[2], a3 = col[3];
    uint8_t t = static_cast<uint8_t>(a0 ^ a1 ^ a2 ^ a3);
    col[0] ^= static_cast<uint8_t>(t ^ xtime(static_cast<uint8_t>(a0 ^ a1)));
    col[1] ^= static_cast<uint8_t>(t ^ xtime(static_cast<uint8_t>(a1 ^ a2)));
    col[2] ^= static_cast<uint8_t>(t ^ xtime(static_cast<uint8_t>(a2 ^ a3)));
    col[3] ^= static_cast<uint8_t>(t ^ xtime(static_cast<uint8_t>(a3 ^ a0)));
  }
}

inline void inv_mix_columns(uint8_t s[16]) {
  for (uint32_t c = 0; c < 4u; ++c) {
    uint8_t* col = s + c * 4u;
    uint8_t a0 = col[0], a1 = col[1], a2 = col[2], a3 = col[3];
    col[0] = static_cast<uint8_t>(gf_mul(a0, 0x0eu) ^ gf_mul(a1, 0x0bu) ^ gf_mul(a2, 0x0du) ^ gf_mul(a3, 0x09u));
    col[1] = static_cast<uint8_t>(gf_mul(a0, 0x09u) ^ gf_mul(a1, 0x0eu) ^ gf_mul(a2, 0x0bu) ^ gf_mul(a3, 0x0du));
    col[2] = static_cast<uint8_t>(gf_mul(a0, 0x0du) ^ gf_mul(a1, 0x09u) ^ gf_mul(a2, 0x0eu) ^ gf_mul(a3, 0x0bu));
    col[3] = static_cast<uint8_t>(gf_mul(a0, 0x0bu) ^ gf_mul(a1, 0x0du) ^ gf_mul(a2, 0x09u) ^ gf_mul(a3, 0x0eu));
  }
}

inline void encrypt_block(const uint8_t rk[240], uint8_t s[16]) {
  add_round_key(s, rk);
  for (uint32_t r = 1u; r < 14u; ++r) {
    for (uint32_t i = 0; i < 16u; ++i) s[i] = sbox_ct(s[i]);
    shift_rows(s);
    mix_columns(s);
    add_round_key(s, rk + r * 16u);
  }
  for (uint32_t i = 0; i < 16u; ++i) s[i] = sbox_ct(s[i]);
  shift_rows(s);
  add_round_key(s, rk + 14u * 16u);
}

inline void decrypt_block(const uint8_t rk[240], uint8_t s[16]) {
  add_round_key(s, rk + 14u * 16u);
  for (uint32_t r = 13u; r >= 1u; --r) {
    inv_shift_rows(s);
    for (uint32_t i = 0; i < 16u; ++i) s[i] = inv_sbox_ct(s[i]);
    add_round_key(s, rk + r * 16u);
    inv_mix_columns(s);
  }
  inv_shift_rows(s);
  for (uint32_t i = 0; i < 16u; ++i) s[i] = inv_sbox_ct(s[i]);
  add_round_key(s, rk);
}

}  // namespace aes_detail

// Encrypts data_len bytes with PKCS#7 padding into out (requires ((data_len / 16) + 1) * 16 bytes).
inline uint32_t aes256_cbc_encrypt(const uint8_t key[32], const uint8_t iv[16],
                                   const uint8_t* data, uint32_t data_len, uint8_t* out) {
  uint8_t rk[240];
  aes_detail::key_expand_256(key, rk);
  uint8_t prev[16];
  for (uint32_t i = 0; i < 16u; ++i) prev[i] = iv[i];

  uint32_t full_blocks = data_len / 16u;
  uint32_t rem = data_len % 16u;
  uint8_t block[16];

  for (uint32_t b = 0; b < full_blocks; ++b) {
    for (uint32_t i = 0; i < 16u; ++i) block[i] = static_cast<uint8_t>(data[b * 16u + i] ^ prev[i]);
    aes_detail::encrypt_block(rk, block);
    for (uint32_t i = 0; i < 16u; ++i) {
      out[b * 16u + i] = block[i];
      prev[i] = block[i];
    }
  }

  uint8_t pad = static_cast<uint8_t>(16u - rem);
  for (uint32_t i = 0; i < rem; ++i) block[i] = static_cast<uint8_t>(data[full_blocks * 16u + i] ^ prev[i]);
  for (uint32_t i = rem; i < 16u; ++i) block[i] = static_cast<uint8_t>(pad ^ prev[i]);
  aes_detail::encrypt_block(rk, block);
  for (uint32_t i = 0; i < 16u; ++i) out[full_blocks * 16u + i] = block[i];

  secure_zero(rk, sizeof(rk));
  secure_zero(prev, sizeof(prev));
  secure_zero(block, sizeof(block));
  return (full_blocks + 1u) * 16u;
}

// Decrypts data_len (multiple of 16) and strips validated PKCS#7 padding. Returns plaintext len or -1 on bad pad.
inline int32_t aes256_cbc_decrypt(const uint8_t key[32], const uint8_t iv[16],
                                  const uint8_t* data, uint32_t data_len, uint8_t* out) {
  if (data_len == 0 || (data_len % 16u) != 0u) return -1;
  uint8_t rk[240];
  aes_detail::key_expand_256(key, rk);
  uint8_t prev[16];
  for (uint32_t i = 0; i < 16u; ++i) prev[i] = iv[i];
  uint8_t block[16];
  uint8_t ct[16];

  uint32_t blocks = data_len / 16u;
  for (uint32_t b = 0; b < blocks; ++b) {
    for (uint32_t i = 0; i < 16u; ++i) {
      ct[i] = data[b * 16u + i];
      block[i] = ct[i];
    }
    aes_detail::decrypt_block(rk, block);
    for (uint32_t i = 0; i < 16u; ++i) {
      out[b * 16u + i] = static_cast<uint8_t>(block[i] ^ prev[i]);
      prev[i] = ct[i];
    }
  }

  uint8_t pad = out[data_len - 1u];
  uint32_t valid = (pad >= 1u && pad <= 16u && pad <= data_len) ? 1u : 0u;
  uint32_t bad = 0u;
  for (uint32_t i = 0; i < 16u; ++i) {
    uint32_t check = (i < pad) ? 1u : 0u;
    uint32_t diff = out[data_len - 1u - i] ^ pad;
    bad |= (diff & (0u - check));
  }

  secure_zero(rk, sizeof(rk));
  secure_zero(prev, sizeof(prev));
  secure_zero(block, sizeof(block));
  secure_zero(ct, sizeof(ct));

  if (!valid || bad != 0u) {
    secure_zero(out, data_len);
    return -1;
  }
  return static_cast<int32_t>(data_len - pad);
}

}  // namespace pv
