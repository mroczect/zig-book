# `@min`, `@max`, dan `@abs`

[← Kembali ke Builtins](index.md)

Tiga builtin ini berguna untuk memilih batas nilai dan memperoleh magnitudo.

## `@min`

Mengembalikan nilai paling kecil dari dua atau lebih argumen yang kompatibel.

```zig
const smaller = @min(@as(f64, 10.5), 20.0);
```

## `@max`

Mengembalikan nilai paling besar dari dua atau lebih argumen yang kompatibel.

```zig
const larger = @max(@as(f64, 10.5), 20.0);
```

## Perlakuan NaN pada `@min` dan `@max`

Zig Language Reference mendokumentasikan aturan berikut:

- jika ada nilai non-NaN, `@min` atau `@max` memilih nilai non-NaN yang sesuai;
- jika semua operand NaN, hasilnya NaN.

Jangan menyamakan perilaku ini dengan operator `<` atau `>` biasa.

## `@abs`

`@abs` menghasilkan nilai absolut/magnitudo.

```zig
const value: f64 = -12.5;
const magnitude = @abs(value); // 12.5
```

Untuk float, hasilnya tetap bertipe float.

Untuk integer, aturan tipe hasil berbeda: hasilnya unsigned integer dengan bit width yang sama. Perilaku integer tersebut dibahas pada bab Integer.

## Contoh

```zig
const std = @import("std");

pub fn main() void {
    const a: f64 = -12.5;
    const b: f64 = 8.75;

    std.debug.print("abs: {}\n", .{@abs(a)});
    std.debug.print("min: {}\n", .{@min(a, b)});
    std.debug.print("max: {}\n", .{@max(a, b)});
}
```
