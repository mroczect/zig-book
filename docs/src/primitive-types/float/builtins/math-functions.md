# Math Builtins

[← Kembali ke Builtins](index.md)

Zig menyediakan builtin matematika yang menerima floating-point. Builtin ini dapat menggunakan instruksi hardware khusus jika tersedia.

## Akar kuadrat: `@sqrt`

```zig
const value: f64 = 81.0;
const result = @sqrt(value); // 9.0
```

## Trigonometri

`@sin`, `@cos`, dan `@tan` menerima sudut dalam radian.

```zig
const angle: f64 = 0.0;

const sine = @sin(angle);
const cosine = @cos(angle);
const tangent = @tan(angle);
```

Konversi derajat ke radian jika input aplikasi menggunakan derajat.

## Eksponensial

```zig
const natural_exponential = @exp(@as(f64, 1.0));
const power_of_two = @exp2(@as(f64, 4.0));
```

- `@exp(x)` menghitung basis e pangkat x.
- `@exp2(x)` menghitung basis 2 pangkat x.

## Logarithm

```zig
const natural_log = @log(@as(f64, 10.0));
const binary_log = @log2(@as(f64, 8.0));
const decimal_log = @log10(@as(f64, 100.0));
```

- `@log(x)` adalah logaritma natural.
- `@log2(x)` adalah logaritma basis 2.
- `@log10(x)` adalah logaritma basis 10.

## Contoh gabungan

```zig
const std = @import("std");

pub fn main() void {
    const value: f64 = 25.0;

    std.debug.print("sqrt: {}\n", .{@sqrt(value)});
    std.debug.print("sin: {}\n", .{@sin(value)});
    std.debug.print("cos: {}\n", .{@cos(value)});
    std.debug.print("tan: {}\n", .{@tan(value)});
    std.debug.print("log: {}\n", .{@log(value)});
    std.debug.print("log2: {}\n", .{@log2(value)});
    std.debug.print("log10: {}\n", .{@log10(value)});
}
```

## Domain dan special values

Fungsi matematika memiliki domain. Misalnya, akar kuadrat bilangan negatif tidak menghasilkan nilai real biasa. Operasi dapat menghasilkan NaN, infinity, atau nilai finite tergantung input, mode, dan fungsi.

Validasi input jika domain merupakan bagian dari kontrak program.

## Vectors

Dokumentasi Zig menyatakan builtin matematika tersebut juga mendukung vector float. Pembahasan vector berada pada bab tersendiri karena operasi dan layout-nya memiliki konsep tambahan.
