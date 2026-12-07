# Bit Introspection Builtins

[← Kembali ke Integer](../index.md)

Zig menyediakan builtin untuk menganalisis pola bit integer.

## `@clz`

`@clz(value)` menghitung jumlah nol di depan (leading zeroes) pada lebar tipe operand.

```zig
const value: u8 = 0b0010_1100;
const count = @clz(value); // 2
```

Jika operand bernilai nol, hasilnya sama dengan bit width tipe operand.

## `@ctz`

`@ctz(value)` menghitung jumlah nol di belakang (trailing zeroes).

```zig
const value: u8 = 0b0010_1100;
const count = @ctz(value); // 2
```

Jika operand bernilai nol, hasilnya sama dengan bit width tipe operand.

## `@popCount`

`@popCount(value)` menghitung jumlah bit yang bernilai `1`.

```zig
const value: u8 = 0b0010_1100;
const count = @popCount(value); // 3
```

Nama lain konsep ini adalah population count atau Hamming weight.

## `@bitReverse`

`@bitReverse(value)` membalik urutan bit.

```zig
const value: u8 = 0b1011_0110;
const reversed = @bitReverse(value); // 0b0110_1101
```

Operasi ini membalik pola bit, termasuk sign bit apabila operand signed.

## `@byteSwap`

`@byteSwap(value)` menukar urutan byte sebuah integer. Tipe operand harus memiliki jumlah bit yang habis dibagi delapan.

```zig
const value: u32 = 0x12_34_56_78;
const swapped = @byteSwap(value); // 0x78_56_34_12
```

Perhatikan catatan penting untuk integer dengan lebar non-byte seperti `u24`: layout storage dan jumlah byte yang diproses perlu dipahami. Language Reference menjelaskan perbedaan `@sizeOf(u24)` dan jumlah byte yang dipertimbangkan oleh tipe integer pada operasi byte swap.

## Contoh ringkas

```zig
const std = @import("std");

pub fn main() void {
    const value: u8 = 0b0010_1100;

    std.debug.print("leading zeros: {d}\n", .{@clz(value)});
    std.debug.print("trailing zeros: {d}\n", .{@ctz(value)});
    std.debug.print("set bits: {d}\n", .{@popCount(value)});
    std.debug.print("reversed: {b}\n", .{@bitReverse(value)});
}
```

## Catatan tipe hasil

`@clz`, `@ctz`, dan `@popCount` menghasilkan unsigned integer dengan jumlah bit minimum yang dapat merepresentasikan hitungan tersebut. Jangan mengasumsikan tipe hasilnya selalu `u32` atau sama dengan tipe operand.
