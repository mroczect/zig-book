# Saturating Arithmetic

[← Kembali ke Integer](../index.md)

Saturating arithmetic membatasi hasil operasi pada batas tipe. Jika hasil matematis melewati maksimum, hasil menjadi maksimum. Jika melewati minimum, hasil menjadi minimum.

Zig menggunakan operator `|` pada operasi saturating.

## Saturating addition: `+|`

```c
const value: u8 = 250;
const result = value +| 20;
```

Hasilnya `255`, bukan wrapping ke angka kecil.

## Saturating subtraction: `-|`

```c
const value: u8 = 3;
const result = value -| 10;
```

Hasilnya `0`.

## Saturating multiplication: `*|`

```c
const value: u8 = 200;
const result = value *| 2;
```

Hasilnya `255`.

## Assignment variants

| Operasi | Assignment |
| ------- | ---------- |
| `a +    | b`         | `a + | = b` |
| `a -    | b`         | `a - | = b` |
| `a *    | b`         | `a * | = b` |

## Contoh program

```c
const std = @import("std");

pub fn main() void {
    const maxed: u8 = 250 +| 20;
    const floored: u8 = 3 -| 10;
    const multiplied: u8 = 200 *| 2;

    std.debug.print("{d} {d} {d}\n", .{
        maxed,
        floored,
        multiplied,
    });
}
```

Output:

```text
255 0 255
```

## Wrapping vs saturating

| Input         | Wrapping | Saturating |
| ------------- | -------: | ---------: |
| `u8(255) + 1` |        0 |        255 |
| `u8(0) - 1`   |      255 |          0 |
| `u8(200) * 2` |      144 |        255 |

## Kapan digunakan?

Saturating arithmetic berguna ketika batas adalah perilaku produk yang diinginkan, misalnya:

- level volume yang tidak boleh kurang dari 0 atau lebih dari 100;
- skor atau meter yang memiliki rentang tetap;
- penghitungan yang harus berhenti pada batas representasi.

Jangan menggunakannya jika overflow seharusnya menjadi error atau menandakan bug. Dalam kasus itu, gunakan operasi biasa dengan safety checks atau checked arithmetic.
