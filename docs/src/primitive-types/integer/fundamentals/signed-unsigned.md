# Signed dan Unsigned Integer

[← Kembali ke Integer](../index.md)

Zig menyediakan dua kelompok integer utama: signed dan unsigned.

## Unsigned integer (`uN`)

Unsigned integer hanya merepresentasikan nilai nol dan positif.

Contoh tipe bawaan:

```c
const a: u8 = 255;
const b: u16 = 65_535;
const c: u32 = 4_000_000_000;
const d: u64 = 10_000_000_000;
```

Pola nama `uN`:

- `u` berarti unsigned;
- `N` berarti jumlah bit.

## Signed integer (`iN`)

Signed integer dapat merepresentasikan nilai negatif, nol, dan positif.

```c
const a: i8 = -128;
const b: i16 = -32_000;
const c: i32 = 2_000_000;
const d: i64 = -5_000_000_000;
```

Pola nama `iN`:

- `i` berarti signed;
- `N` berarti jumlah bit.

Zig menggunakan representasi two's complement untuk signed integer.

## Perbandingan

| Tipe  | Jumlah bit |                             Rentang |
| ----- | ---------: | ----------------------------------: |
| `u8`  |          8 |                        0 sampai 255 |
| `i8`  |          8 |                     -128 sampai 127 |
| `u16` |         16 |                     0 sampai 65.535 |
| `i16` |         16 |               -32.768 sampai 32.767 |
| `u32` |         32 |              0 sampai 4.294.967.295 |
| `i32` |         32 | -2.147.483.648 sampai 2.147.483.647 |

## Kapan menggunakan unsigned?

Gunakan unsigned ketika domain nilai memang tidak negatif, misalnya:

- jumlah byte;
- ukuran buffer;
- bit mask;
- nilai protokol yang didefinisikan unsigned;
- indeks atau panjang yang secara API menggunakan `usize`.

## Kapan menggunakan signed?

Gunakan signed ketika nilai negatif merupakan bagian dari domain, misalnya:

- selisih suhu;
- koordinat relatif;
- perubahan saldo;
- offset yang bisa bergerak ke dua arah;
- hasil pengurangan yang mungkin negatif.

## Jangan memilih unsigned hanya karena angka tidak negatif saat ini

Pertimbangkan seluruh operasi. Misalnya, selisih dua angka non-negatif dapat menjadi negatif:

```c
const std = @import("std");

pub fn main() void {
    const current: i32 = 10;
    const previous: i32 = 25;
    const difference = current - previous;

    std.debug.print("difference: {d}\n", .{difference});
}
```

Hasilnya `-15`. Jika nilai tersebut harus disimpan, signed integer lebih sesuai.

## Kesalahan umum

Menganggap `u8` sebagai tipe yang lebih kecil daripada `i8` adalah keliru. Keduanya sama-sama 8 bit, tetapi rentang nilainya berbeda.

Mencampur signed dan unsigned juga memerlukan perhatian terhadap type coercion. Baca [Type coercion](type-coercion.md) dan [Integer casts](../conversion/int-cast.md).
