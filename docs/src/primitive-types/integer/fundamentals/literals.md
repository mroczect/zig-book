# Integer Literals dan Basis Bilangan

[← Kembali ke Integer](../index.md)

Integer literal adalah angka yang ditulis langsung di source code.

Zig mendukung beberapa basis bilangan.

## Decimal (basis 10)

Decimal adalah basis yang paling umum.

```zig
const decimal = 98222;
const population = 280_000_000;
```

## Binary (basis 2)

Gunakan prefix `0b`.

```zig
const flags = 0b1010;
const mask = 0b1111_0000;
```

Binary berguna untuk melihat bit secara langsung.

## Octal (basis 8)

Gunakan prefix `0o`.

```zig
const permissions = 0o755;
const octal_value = 0o17;
```

## Hexadecimal (basis 16)

Gunakan prefix `0x`.

```zig
const color = 0xFF_80_00;
const address_like_value = 0xFF80_0000_0000_0000;
```

Huruf hexadecimal boleh ditulis dengan huruf kecil atau besar.

## Underscore sebagai pemisah digit

Underscore dapat digunakan di antara digit untuk membuat angka lebih mudah dibaca.

```zig
const one_million = 1_000_000;
const binary_mask = 0b1111_0000;
const permissions = 0o7_5_5;
const hex_mask = 0xFF_00_FF;
```

Underscore hanya pemisah visual. Ia tidak mengubah nilai angka.

## Literal belum otomatis menjadi `u8`, `i32`, atau tipe lain

Integer literal pada awalnya bertipe `comptime_int`. Tipe target dapat ditentukan oleh konteks.

```zig
const byte: u8 = 255;
const counter: i32 = 1_000;
```

Lihat [`comptime_int`](comptime-int.md) untuk penjelasan lengkap.

## Contoh penggunaan berbagai basis

```zig
const std = @import("std");

pub fn main() void {
    const decimal: u8 = 10;
    const binary: u8 = 0b1010;
    const octal: u8 = 0o12;
    const hexadecimal: u8 = 0x0A;

    std.debug.print("{d} {d} {d} {d}\n", .{
        decimal,
        binary,
        octal,
        hexadecimal,
    });
}
```

Keempat nilai tersebut sama-sama merepresentasikan angka desimal `10`.

## Tips

- Gunakan decimal untuk nilai aplikasi biasa.
- Gunakan binary ketika menjelaskan flag dan bit mask.
- Gunakan hexadecimal untuk representasi byte, register, dan data mentah.
- Gunakan underscore untuk angka panjang agar lebih mudah dibaca.
