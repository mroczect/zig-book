# Positive Zero dan Negative Zero

[← Kembali ke Special Values](index.md)

Floating-point dapat memiliki dua representasi zero:

- positive zero (`+0.0`);
- negative zero (`-0.0`).

Keduanya memiliki nilai numerik yang sama saat dibandingkan dengan `==`, tetapi bit sign-nya berbeda.

## Membuat signed zero

```zig
const std = @import("std");

pub fn main() void {
    const positive_zero: f64 = 0.0;
    const negative_zero: f64 = -0.0;

    std.debug.print("positive: {}\n", .{positive_zero});
    std.debug.print("negative: {}\n", .{negative_zero});
    std.debug.print("equal: {}\n", .{positive_zero == negative_zero});
}
```

Perbandingan `positive_zero == negative_zero` bernilai true.

## Bit representation

Untuk `f32`, pola bit dapat diperiksa dengan `@bitCast` ke `u32` karena ukuran kedua tipe sama.

```zig
const positive_zero: f32 = 0.0;
const negative_zero: f32 = -0.0;

const positive_bits: u32 = @bitCast(positive_zero);
const negative_bits: u32 = @bitCast(negative_zero);
```

Pada format binary32, sign bit positive zero adalah 0 dan sign bit negative zero adalah 1; bit lainnya nol.

## Mengapa sign zero penting?

Dalam strict IEEE semantics, operasi tertentu dapat menghasilkan tanda berbeda. Contoh yang dikenal adalah reciprocal:

- `1.0 / +0.0` menghasilkan `+Inf`;
- `1.0 / -0.0` menghasilkan `-Inf`.

Perhatikan float mode dan aturan Division by Zero Zig sebelum mengandalkan hasil tersebut.

## Optimized mode

`.optimized` boleh memperlakukan sign zero sebagai tidak signifikan. Jika algoritma bergantung pada perbedaan `+0.0` dan `-0.0`, jangan mengaktifkan asumsi tersebut tanpa analisis.

Lihat [Floating-point mode](../operations/float-mode.md).
