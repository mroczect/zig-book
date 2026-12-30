# Konversi Float ke Integer

[← Kembali ke Conversions](index.md)

Float ke integer memerlukan keputusan tentang bagian pecahan. Zig menyediakan builtin pembulatan seperti `@trunc`, `@floor`, `@ceil`, dan `@round`.

## Gunakan konteks integer

```c
const std = @import("std");

pub fn main() void {
    const value: f64 = 12.75;

    const truncated: i32 = @trunc(value);
    const floored: i32 = @floor(value);
    const ceiled: i32 = @ceil(value);
    const rounded: i32 = @round(value);

    std.debug.print("trunc: {d}\n", .{truncated});
    std.debug.print("floor: {d}\n", .{floored});
    std.debug.print("ceil: {d}\n", .{ceiled});
    std.debug.print("round: {d}\n", .{rounded});
}
```

Output:

```text
trunc: 12
floor: 12
ceil: 13
round: 13
```

## Mengapa harus memilih aturan?

Untuk nilai `-12.75`:

| Operasi  | Hasil |
| -------- | ----: |
| `@trunc` | `-12` |
| `@floor` | `-13` |
| `@ceil`  | `-12` |
| `@round` | `-13` |

Aturan pembulatan dapat mengubah makna hasil. Pilih sesuai kebutuhan domain.

## Rentang tujuan

Hasil integer harus muat di tipe tujuan. Zig Language Reference menyatakan bahwa jika hasil integer tidak dapat muat, operasi pembulatan dengan hasil integer akan menimbulkan safety-checked Illegal Behavior.

Validasi rentang sebelum melakukan konversi terhadap input runtime yang tidak dipercaya.

## `@intFromFloat` pada Zig Master

`@intFromFloat` ditandai deprecated dalam Zig Language Reference Master dan setara dengan `@trunc`. Untuk kode baru, gunakan `@trunc` dengan tipe integer hasil yang jelas atau builtin pembulatan lain sesuai kebutuhan.

## NaN dan infinity

Jangan mengonversi NaN atau infinity menjadi integer tanpa kebijakan validasi. Nilai tersebut bukan integer finite biasa dan tidak memenuhi asumsi konversi aplikasi.
