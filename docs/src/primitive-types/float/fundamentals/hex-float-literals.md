# Hexadecimal Float Literals

[← Kembali ke Fundamentals](index.md)

Zig mendukung hexadecimal floating-point literal.

Hexadecimal float menggunakan prefix `0x` dan exponent bertanda `p` atau `P`. Exponent `p` menyatakan pangkat dua, bukan pangkat sepuluh.

## Contoh

```c
const a = 0x1.0p+1; // 2.0
const b = 0x1.8p+2; // 6.0
const c = 0x1.0p-1; // 0.5
```

Penjelasan `0x1.8p+2`:

- `0x1.8` adalah significand hexadecimal;
- fractional digit `.8` berarti 8/16 dalam basis 16;
- nilai significand adalah 1.5;
- `p+2` berarti dikalikan dengan \(2^2\);
- hasilnya 1.5 × 4 = 6.0.

## Contoh dengan underscore

```c
const value = 0x1234_5678.9ABC_CDEFp-10;
```

Underscore membantu keterbacaan dan tidak mengubah nilai.

## Bedanya `e` dan `p`

| Notasi    | Basis eksponen |
| --------- | -------------- |
| `1.25e2`  | Pangkat 10     |
| `0x1.4p2` | Pangkat 2      |

## Kapan berguna?

Hexadecimal float berguna ketika nilai perlu ditulis dengan hubungan yang jelas terhadap representasi biner, misalnya konstanta numerik low-level atau pengujian pola nilai floating-point.

## Catatan

Zig tidak menggunakan prefix binary atau octal untuk float literal. Gunakan decimal atau hexadecimal float syntax.
