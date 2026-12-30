# Floating-Point

> **Language:** Zig Master  
> **Category:** Primitive Types  
> **Topic:** Floating-Point Types and Operations

Floating-point adalah tipe numerik yang digunakan untuk merepresentasikan bilangan yang memiliki bagian pecahan, rentang nilai yang sangat besar, atau nilai yang sangat kecil.

Contohnya:

```c
const temperature: f32 = 36.5;
const ratio: f64 = 0.125;
const distance: f64 = 299_792_458.0;
```

Berbeda dengan integer, floating-point tidak menyimpan setiap nilai real secara eksak. Sebuah tipe floating-point memiliki jumlah bit terbatas untuk menyimpan sign, exponent, dan significand. Akibatnya, banyak nilai desimal hanya dapat direpresentasikan sebagai pendekatan biner.

Bab ini membahas floating-point di Zig berdasarkan **Zig Language Reference Master**. Materi dipisah menjadi modul kecil agar tiap konsep dapat dipelajari dan diperbarui secara terpisah.

## Learning objectives

Setelah menyelesaikan bab ini, kamu diharapkan mampu:

- memahami apa itu floating-point dan perbedaannya dengan integer;
- mengenali tipe `f16`, `f32`, `f64`, `f80`, `f128`, dan `c_longdouble`;
- memahami representasi IEEE 754 secara konseptual;
- membedakan precision, range, rounding, dan representation error;
- memahami float literal dan `comptime_float`;
- menggunakan NaN, infinity, dan signed zero dengan benar;
- melakukan operasi aritmetika dan perbandingan float;
- memahami strict dan optimized floating-point mode;
- melakukan konversi antara float dan integer;
- menggunakan builtin matematika yang disediakan Zig;
- menguji hasil floating-point tanpa mengandalkan equality secara sembarangan.

## Learning path

### Fundamentals

1. [Apa itu floating-point?](fundamentals/what-is-floating-point.md)
2. [Tipe floating-point Zig](fundamentals/float-types.md)
3. [IEEE 754 secara konseptual](fundamentals/ieee-754.md)
4. [Sign, exponent, dan significand](fundamentals/sign-exponent-significand.md)
5. [Precision dan range](fundamentals/precision-and-range.md)
6. [Representasi biner dan pecahan desimal](fundamentals/binary-representation.md)
7. [Rounding dan rounding error](fundamentals/rounding-error.md)
8. [Float literals](fundamentals/float-literals.md)
9. [Hexadecimal float literals](fundamentals/hex-float-literals.md)
10. [`comptime_float`](fundamentals/comptime-float.md)
11. [Subnormal numbers](fundamentals/subnormal-numbers.md)

### Special values

1. [NaN](special-values/nan.md)
2. [Infinity](special-values/infinity.md)
3. [Positive zero dan negative zero](special-values/signed-zero.md)

### Operations

1. [Aritmetika floating-point](operations/arithmetic.md)
2. [Perbandingan floating-point](operations/comparison.md)
3. [Remainder dan modulo](operations/remainder.md)
4. [Floating-point mode](operations/float-mode.md)

### Conversions

1. [`@floatCast`](conversions/float-cast.md)
2. [`@floatFromInt`](conversions/int-to-float.md)
3. [Float ke integer](conversions/float-to-int.md)
4. [Rounding sebelum konversi](conversions/rounding.md)
5. [`@bitCast` pada floating-point](conversions/bitcast.md)

### Builtins and platform

1. [Math builtins](builtins/math-functions.md)
2. [`@min`, `@max`, dan `@abs`](builtins/min-max-abs.md)
3. [`c_longdouble`](platform/c-longdouble.md)

### Practices

1. [Mengelola precision](practices/precision.md)
2. [Menguji hasil floating-point](practices/testing.md)
3. [Kesalahan umum](practices/common-mistakes.md)
4. [Best practices](practices/best-practices.md)
5. [Contoh penerapan](examples.md)
6. [Latihan](exercises.md)
7. [Referensi](references.md)

## Ringkasan cepat

| Syntax / konsep             | Makna                                                                |
| --------------------------- | -------------------------------------------------------------------- |
| `f16`                       | IEEE 754 binary16                                                    |
| `f32`                       | IEEE 754 binary32                                                    |
| `f64`                       | IEEE 754 binary64                                                    |
| `f80`                       | 80-bit extended precision                                            |
| `f128`                      | IEEE 754 binary128                                                   |
| `c_longdouble`              | `long double` sesuai C ABI target                                    |
| `comptime_float`            | Tipe float literal yang hanya boleh dipakai untuk nilai compile-time |
| `@floatCast(x)`             | Konversi antar tipe float                                            |
| `@floatFromInt(x)`          | Konversi integer ke float terdekat                                   |
| `@trunc(x)`                 | Membulatkan ke arah nol                                              |
| `@floor(x)`                 | Membulatkan ke bawah                                                 |
| `@ceil(x)`                  | Membulatkan ke atas                                                  |
| `@round(x)`                 | Membulatkan ke integer terdekat; tie menjauh dari nol                |
| `@bitCast(x)`               | Menafsirkan ulang pola bit dengan ukuran sumber dan tujuan sama      |
| `std.math.inf(T)`           | Membuat infinity bertipe `T`                                         |
| `std.math.nan(T)`           | Membuat NaN bertipe `T`                                              |
| `@setFloatMode(.strict)`    | Floating-point strict mode                                           |
| `@setFloatMode(.optimized)` | Floating-point optimized mode                                        |

Untuk memahami perbedaan penggunaan bilangan bulat dan pecahan, lanjutkan juga ke bab [Integer](../integer/index.md).

## Versi dan akurasi

Catatan ini ditulis berdasarkan dokumentasi bergerak **Zig Language Reference Master**. Master dapat berubah. Ketika memperbarui materi, periksa kembali syntax, builtin, dan standard library terhadap compiler Zig yang benar-benar digunakan.

Referensi utama: [Zig Language Reference — Floats](https://ziglang.org/documentation/master/#Floats).
