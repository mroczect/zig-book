# Floating-Point Mode

[← Kembali ke Operations](index.md)

Zig memiliki dua floating-point mode yang dapat dipilih untuk scope tertentu:

- `.strict` (default);
- `.optimized`.

Mode ditentukan menggunakan builtin `@setFloatMode`.

## Strict mode

Secara default, floating-point operations menggunakan `.strict`. Zig Language Reference menyatakan bahwa mode ini mengikuti strict IEEE compliance.

Untuk menjaga perilaku numerik yang sesuai strict semantics, jangan menambahkan optimized mode tanpa alasan yang jelas.

## Optimized mode

```zig
@setFloatMode(.optimized);
```

Mode `.optimized` memberi compiler ruang optimisasi yang lebih agresif. Dokumentasi Zig menyatakan optimisasi dapat:

- mengasumsikan argumen dan hasil bukan NaN;
- mengasumsikan argumen dan hasil bukan `+Inf` atau `-Inf`;
- memperlakukan sign zero sebagai tidak signifikan;
- menggunakan reciprocal suatu argumen alih-alih pembagian langsung;
- melakukan floating-point contraction, misalnya menggabungkan multiply dan add menjadi fused multiply-add;
- melakukan transformasi aljabar seperti reassociation yang dapat mengubah hasil floating-point.

Mode ini setara secara konsep dengan `-ffast-math` pada GCC.

## Contoh

```zig
const big: f64 = 1 << 40;

export fn strictCalculation(x: f64) f64 {
    return x + big - big;
}

export fn optimizedCalculation(x: f64) f64 {
    @setFloatMode(.optimized);
    return x + big - big;
}
```

Hasil dapat berbeda karena operasi floating-point tidak selalu dapat direasosiasi tanpa mengubah pembulatan.

## Scope

Floating-point mode berlaku pada scope saat ini dan diwariskan ke child scopes. Scope tertentu dapat mengubahnya kembali.

Mode juga dapat diatur pada struct atau module scope menggunakan comptime block.

## Kapan menggunakan optimized?

Gunakan hanya setelah:

1. mengukur kebutuhan performa;
2. memahami bahwa NaN, infinity, signed zero, dan urutan operasi dapat diperlakukan berbeda;
3. memiliki pengujian numerik yang memadai;
4. memastikan perubahan hasil dapat diterima aplikasi.

Jangan memakai `.optimized` hanya karena namanya terdengar lebih cepat.
