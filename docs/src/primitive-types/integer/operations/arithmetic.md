# Operasi Aritmetika Integer

[← Kembali ke Integer](../index.md)

Integer mendukung operasi aritmetika dasar: penjumlahan, pengurangan, perkalian, pembagian, dan negasi.

## Addition

```zig
const a: u32 = 10;
const b: u32 = 20;
const result = a + b;
```

Operator assignment:

```zig
var total: u32 = 10;
total += 5;
```

## Subtraction

```zig
const a: i32 = 20;
const b: i32 = 8;
const result = a - b;
```

Operator assignment:

```zig
var total: i32 = 20;
total -= 5;
```

Signed integer cocok ketika hasil pengurangan dapat negatif.

## Multiplication

```zig
const width: u32 = 12;
const height: u32 = 8;
const area = width * height;
```

Operator assignment:

```zig
var product: u32 = 4;
product *= 3;
```

## Negation

Negasi mengubah tanda nilai signed integer.

```zig
const value: i32 = 12;
const negative = -value;
```

Negasi terhadap nilai minimum signed dapat overflow karena pasangan positifnya tidak dapat direpresentasikan.

## Contoh lengkap

```zig
const std = @import("std");

pub fn main() void {
    const a: i32 = 20;
    const b: i32 = 6;

    std.debug.print("add: {d}\n", .{a + b});
    std.debug.print("subtract: {d}\n", .{a - b});
    std.debug.print("multiply: {d}\n", .{a * b});
    std.debug.print("negative: {d}\n", .{-a});
}
```

## Overflow

Operasi aritmetika biasa dapat overflow. Zig tidak mendefinisikan operasi biasa sebagai wrapping arithmetic.

Lihat [Integer overflow](overflow.md), [Wrapping arithmetic](wrapping.md), dan [Saturating arithmetic](saturating.md).
