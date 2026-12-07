# Numeric Limits dan Integer Reflection

[← Kembali ke Integer](../index.md)

Zig menyediakan builtin dan standard library untuk mengetahui properti tipe integer.

## `@TypeOf`

Mengetahui tipe suatu ekspresi:

```zig
const value: u16 = 500;
const ValueType = @TypeOf(value);
```

## `@typeName`

Menghasilkan nama tipe sebagai string compile-time:

```zig
const name = @typeName(@TypeOf(value));
```

## `@bitSizeOf`

Mengambil jumlah bit tipe dalam konteks bit-level:

```zig
const bits = @bitSizeOf(u24);
```

## `@sizeOf`

Mengambil ukuran tipe dalam byte untuk target saat ini:

```zig
const bytes = @sizeOf(u24);
```

Jangan menyamakan kedua hasil tersebut untuk tipe dengan lebar non-byte.

## `std.math.minInt` dan `std.math.maxInt`

Standard library menyediakan fungsi untuk batas integer:

```zig
const std = @import("std");

pub fn main() void {
    const low = std.math.minInt(i16);
    const high = std.math.maxInt(i16);

    std.debug.print("min: {d}\n", .{low});
    std.debug.print("max: {d}\n", .{high});
}
```

## `@min` dan `@max`

Builtin `@min` dan `@max` memilih nilai paling kecil atau paling besar dari argumennya.

```zig
const lower = @min(@as(i32, 10), 20);
const higher = @max(@as(i32, 10), 20);
```

Builtin tersebut juga mendukung tipe lain yang didokumentasikan, termasuk float dan vector.

## `@abs`

Untuk integer signed, `@abs` menghasilkan unsigned integer dengan lebar bit yang sama. Ini memungkinkan nilai absolut dari signed minimum direpresentasikan pada unsigned type dengan lebar sama.

```zig
const value: i8 = -128;
const magnitude: u8 = @abs(value); // 128
```

Periksa tipe hasil jika menggunakannya dalam ekspresi yang lebih besar.

## Tips

Gunakan reflection daripada hard-code ukuran atau batas ketika kode memang generic terhadap tipe integer.
