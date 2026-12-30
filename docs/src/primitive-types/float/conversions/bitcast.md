# `@bitCast` pada Floating-Point

[← Kembali ke Conversions](index.md)

`@bitCast` menafsirkan ulang pola bit suatu nilai sebagai tipe lain. Ini bukan konversi numerik.

Sumber dan tujuan harus memiliki ukuran penyimpanan yang sama.

## f32 ke u32

`f32` dan `u32` sama-sama berukuran 32 bit pada target yang mendukung tipe tersebut.

```c
const value: f32 = 1.0;
const bits: u32 = @bitCast(value);
```

`bits` berisi pola bit representasi `f32` untuk nilai `1.0`.

## u32 ke f32

```c
const bits: u32 = 0x3F80_0000;
const value: f32 = @bitCast(bits);
```

Pola bit tersebut merupakan representasi IEEE 754 binary32 untuk `1.0`.

## `@bitCast` vs `@floatCast`

| Builtin      | Tujuan                                                    |
| ------------ | --------------------------------------------------------- |
| `@floatCast` | Mengonversi nilai numerik ke tipe float lain              |
| `@bitCast`   | Mempertahankan pola bit dan mengubah cara bit ditafsirkan |

Contoh:

```c
const source: f64 = 1.5;
const narrowed: f32 = @floatCast(source);
```

Ini mengonversi nilai numerik.

Sebaliknya:

```c
const source: f32 = 1.0;
const bits: u32 = @bitCast(source);
```

Ini membaca pola bit float sebagai integer.

## Persyaratan dan risiko

- Ukuran sumber dan tujuan harus sama.
- Tujuan tidak boleh tipe pointer.
- Jangan menganggap setiap bit pattern valid untuk setiap tipe.
- Jangan menggunakan `@bitCast` sebagai pengganti konversi numerik.
- Untuk pointer gunakan builtin pointer khusus, bukan `@bitCast`.

## Kapan berguna?

- debugging representasi IEEE 754;
- membaca sign, exponent, dan fraction;
- parsing atau serialisasi format biner dengan aturan yang jelas;
- membuat test tingkat rendah.
