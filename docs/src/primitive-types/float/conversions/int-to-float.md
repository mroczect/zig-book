# `@floatFromInt`

[← Kembali ke Conversions](index.md)

`@floatFromInt` mengonversi integer menjadi representasi floating-point terdekat.

## Syntax

```zig
@floatFromInt(value)
```

Tipe hasil diinferensikan dari konteks.

## Contoh

```zig
const std = @import("std");

pub fn main() void {
    const count: u32 = 123;

    const as_float: f64 = @floatFromInt(count);

    std.debug.print("integer: {d}\n", .{count});
    std.debug.print("float: {}\n", .{as_float});
}
```

## Precision loss

Tidak semua integer dapat direpresentasikan tepat oleh semua tipe float.

Floating-point memiliki precision significand yang terbatas. Ketika integer terlalu besar atau memiliki bit signifikan melebihi precision target, konversi dapat menghasilkan nilai terdekat, bukan nilai integer eksak.

Contoh konsep:

```zig
const large_integer: u64 = 9_007_199_254_740_993;
const approximate: f64 = @floatFromInt(large_integer);
```

`f64` tidak dapat membedakan setiap integer berurutan pada seluruh rentang `u64`.

## Konversi integer ke float bukan sekadar memperbesar ukuran

`u64` memiliki 64 bit integer, sedangkan `f64` memiliki 53 bit significand precision. Karena itu, rentang integer yang dapat dikonversi secara eksak terbatas.

## Tips

- Perkirakan apakah integer sumber dapat direpresentasikan eksak.
- Jangan memakai float sebagai pengganti integer ID atau counter.
- Untuk konversi balik, tentukan kebijakan pembulatan dengan eksplisit.
- Lihat juga [Precision dan range](../fundamentals/precision-and-range.md).
