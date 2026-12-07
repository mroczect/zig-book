# NaN (Not a Number)

[← Kembali ke Special Values](index.md)

NaN adalah singkatan dari *Not a Number*. NaN digunakan untuk mewakili hasil floating-point yang bukan bilangan biasa.

## Membuat NaN

Zig tidak menyediakan syntax literal khusus untuk NaN. Gunakan standard library:

```zig
const std = @import("std");

pub fn main() void {
    const value = std.math.nan(f64);

    std.debug.print("NaN: {}\n", .{value});
}
```

## Sifat perbandingan NaN

NaN memiliki perilaku perbandingan khusus:

```zig
const std = @import("std");

pub fn main() void {
    const nan = std.math.nan(f64);

    std.debug.print("nan == nan: {}\n", .{nan == nan});
    std.debug.print("nan != nan: {}\n", .{nan != nan});
    std.debug.print("nan < 1.0: {}\n", .{nan < 1.0});
    std.debug.print("nan > 1.0: {}\n", .{nan > 1.0});
}
```

Dalam strict IEEE floating-point semantics:

- NaN tidak sama dengan dirinya sendiri menggunakan `==`;
- `!=` dengan NaN bernilai true;
- perbandingan terurut seperti `<`, `>`, `<=`, dan `>=` dengan NaN bernilai false.

## Sumber NaN

NaN dapat muncul dari operasi yang tidak memiliki hasil real yang valid, misalnya bentuk `0.0 / 0.0` dalam strict IEEE semantics atau fungsi matematika di luar domain real.

Jangan bergantung pada satu operasi tertentu untuk membuat NaN. Jika memang memerlukan nilai NaN, gunakan `std.math.nan(T)`.

## `@min` dan `@max`

Zig mendokumentasikan perlakuan khusus NaN untuk `@min` dan `@max`: nilai non-NaN dipilih jika ada; jika semua operand NaN, hasilnya NaN.

## Tips

- Jangan mendeteksi NaN dengan `value == nan`.
- Jangan berasumsi NaN akan tersortir seperti angka biasa.
- Tentukan kebijakan aplikasi ketika input atau hasil menjadi NaN.
- Optimized float mode dapat membuat asumsi bahwa nilai bukan NaN; lihat [Float mode](../operations/float-mode.md).
