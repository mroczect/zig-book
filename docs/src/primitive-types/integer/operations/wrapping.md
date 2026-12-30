# Wrapping Arithmetic

[← Kembali ke Integer](../index.md)

Wrapping arithmetic adalah operasi integer yang melingkar kembali ketika hasilnya melewati batas representasi tipe. Zig menggunakan operator khusus dengan tanda `%`.

## Wrapping addition: `+%`

```c
const std = @import("std");

pub fn main() void {
    const value: u8 = 255;
    const result = value +% 1;

    std.debug.print("{d}\n", .{result});
}
```

Hasilnya `0` karena nilai unsigned 8-bit berputar setelah `255`.

## Wrapping subtraction: `-%`

```c
const value: u8 = 0;
const result = value -% 1;
```

Hasilnya `255`.

## Wrapping multiplication: `*%`

```c
const value: u8 = 200;
const result = value *% 2;
```

Hasilnya `144`, yaitu bagian bit yang tersisa pada lebar `u8`.

## Wrapping negation: `-%value`

Operator unary wrapping negation menggunakan bentuk `-%` sebelum operand.

```c
const value: i8 = -128;
const result = -%value;
```

Hasil wrapping tetap `-128`, karena nilai positif `128` tidak dapat direpresentasikan oleh `i8`.

## Assignment variants

| Operasi  | Assignment |
| -------- | ---------- |
| `a +% b` | `a +%= b`  |
| `a -% b` | `a -%= b`  |
| `a *% b` | `a *%= b`  |

## Kapan wrapping berguna?

- algoritma yang memang bekerja pada word berukuran tetap;
- operasi hash dan checksum tertentu;
- counter yang didefinisikan melingkar;
- manipulasi bit dengan semantik modulo lebar tipe;
- implementasi protokol atau algoritma yang mensyaratkan wrapping.

## Jangan memakai wrapping sebagai default

Wrapping dapat menyembunyikan bug ketika nilai yang seharusnya tidak melewati batas justru melakukannya. Gunakan hanya jika perilaku tersebut memang bagian dari spesifikasi program.

Bandingkan dengan [Saturating arithmetic](saturating.md) dan [Integer overflow](overflow.md).
