# Saturating Arithmetic

[← Kembali ke Arithmetic](index.md)

Saturating arithmetic membatasi hasil operasi integer pada batas tipe. Hasil tidak berputar seperti wrapping arithmetic.

## Operator saturating

| Operator | Operasi | Assignment             |
| -------- | ------- | ---------------------- |
| `+       | `       | Penjumlahan saturating | `+  | =`  |
| `-       | `       | Pengurangan saturating | `-  | =`  |
| `*       | `       | Perkalian saturating   | `*  | =`  |
| `<<      | `       | Left shift saturating  | `<< | =`  |

## Penjumlahan

```c
const a: u8 = 250;
const b: u8 = 10;
const result = a +| b; // 255
```

Hasil matematis 260 dibatasi pada maksimum `u8`, yaitu 255.

## Pengurangan

```c
const a: u8 = 5;
const b: u8 = 10;
const result = a -| b; // 0
```

Nilai tidak berputar ke 251.

## Perkalian

```c
const a: u8 = 200;
const b: u8 = 2;
const result = a *| b; // 255
```

## Tipe signed

```c
const high: i8 = 127;
const high_result = high +| 1; // 127

const low: i8 = -128;
const low_result = low -| 1; // -128
```

## Saturating shift

Zig juga menyediakan `<<|` untuk left shift saturating:

```c
const value: u8 = 1;
const shifted = value <<| 8; // 255
```

Shift amount harus tetap mengikuti ketentuan bahasa untuk tipe operand.

## Wrapping vs saturating

| Operasi `u8` |          Wrapping |      Saturating |
| ------------ | ----------------: | --------------: |
| `250 + 10`   |   `4` dengan `+%` | `255` dengan `+ | `   |
| `5 - 10`     | `251` dengan `-%` |   `0` dengan `- | `   |
| `200 * 2`    | `144` dengan `*%` | `255` dengan `* | `   |

## Kapan digunakan?

Saturating arithmetic berguna ketika nilai harus tetap berada pada rentang yang ditentukan, misalnya level intensitas, nilai kontrol, atau pembacaan sensor yang memang didefinisikan untuk di-clamp.

Untuk nilai bisnis, jangan memilih saturating tanpa kebijakan domain yang jelas. Pembatasan nilai dapat menyembunyikan kesalahan input jika tidak dilaporkan.
