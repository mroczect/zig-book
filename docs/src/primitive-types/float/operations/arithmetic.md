# Aritmetika Floating-Point

[← Kembali ke Operations](index.md)

Floating-point mendukung operasi aritmetika dasar.

| Operator | Operasi     | Contoh   |
| -------- | ----------- | -------- |
| `+`      | Penjumlahan | `a + b`  |
| `-`      | Pengurangan | `a - b`  |
| `*`      | Perkalian   | `a * b`  |
| `/`      | Pembagian   | `a / b`  |
| `-x`     | Negasi      | `-value` |

## Addition

```c
const a: f64 = 12.5;
const b: f64 = 7.25;

const result = a + b;
```

## Subtraction

```c
const a: f64 = 12.5;
const b: f64 = 7.25;

const result = a - b;
```

## Multiplication

```c
const width: f64 = 12.5;
const height: f64 = 7.25;

const area = width * height;
```

## Division

```c
const distance: f64 = 150.0;
const duration: f64 = 2.5;

const speed = distance / duration;
```

Pembagian float dapat menghasilkan pecahan. Perilaku pembagian nol perlu dipahami sesuai floating-point mode.

## Compound assignment

```c
var total: f64 = 10.0;

total += 2.5;
total -= 1.0;
total *= 3.0;
total /= 2.0;
```

## Contoh lengkap

```c
const std = @import("std");

pub fn main() void {
    const a: f64 = 20.0;
    const b: f64 = 6.0;

    std.debug.print("add: {}\n", .{a + b});
    std.debug.print("subtract: {}\n", .{a - b});
    std.debug.print("multiply: {}\n", .{a * b});
    std.debug.print("divide: {}\n", .{a / b});
    std.debug.print("negative: {}\n", .{-a});
}
```

Gunakan `{}` untuk formatting float dalam contoh `std.debug.print`.

## Tidak ada wrapping dan saturating float arithmetic

Operator `+%`, `-%`, `*%`, `+|`, dan operator sejenis ditujukan untuk integer. Jangan membawa aturan wrapping atau saturating integer ke floating-point.

## Floating-point bukan associative

Secara matematika, penjumlahan real bersifat associative. Floating-point memiliki rounding sehingga:

\[
(a+b)+c
\]

tidak selalu menghasilkan bit pattern yang sama dengan:

\[
a+(b+c)
\]

Hal ini menjadi penting saat optimisasi dan parallel reduction.
