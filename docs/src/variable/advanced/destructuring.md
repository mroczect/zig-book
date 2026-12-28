# Destructuring Assignment

Zig mendukung destructuring assignment untuk memisahkan elemen dari aggregate yang dapat diindeks, seperti tuple, array, dan vector.

Destructuring assignment hanya dapat muncul di dalam block, bukan pada namespace scope.

## Existing variables

```c
const std = @import("std");

pub fn main() void {
    var x: u32 = 0;
    var y: u32 = 0;
    var z: u32 = 0;

    const values = .{ 10, 20, 30 };

    x, y, z = values;

    std.debug.print("{d}, {d}, {d}\n", .{ x, y, z });
}
```

## Deklarasi baru dalam destructuring

```c
pub fn main() void {
    const values = .{ 10, 20, 30 };

    const x, var y: u32, const z = values;

    y = 200;
    _ = .{ x, y, z };
}
```

Dalam bentuk destructuring, setiap elemen dapat menjadi lvalue yang sudah ada atau variable declaration baru.

## Mengabaikan elemen

Gunakan `_` untuk membuang elemen yang tidak dibutuhkan:

```c
pub fn main() void {
    var selected: u32 = 0;
    const values = .{ 10, 20, 30 };

    _, selected, _ = values;
    _ = selected;
}
```

## Comptime destructuring

Destructuring dapat diawali `comptime`. Dalam kasus itu seluruh destructuring expression dievaluasi saat compile time dan variable yang dideklarasikan menjadi comptime variables.

## Gunakan bila membuat kode lebih jelas

Destructuring cocok ketika bentuk tuple/array sudah jelas. Jika assignment panjang membuat urutan elemen sulit dibaca, deklarasikan nilai satu per satu.
