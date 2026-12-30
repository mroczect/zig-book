# Bitwise Operators

[← Kembali ke Integer](../index.md)

Bitwise operators bekerja pada bit-bit integer, bukan pada nilai boolean sebagai keseluruhan.

Operator utama:

| Operator | Nama | Fungsi                            |
| -------- | ---- | --------------------------------- |
| `&`      | AND  | Bit hasil 1 jika kedua bit 1      |
| `\|`     | OR   | Bit hasil 1 jika salah satu bit 1 |
| `^`      | XOR  | Bit hasil 1 jika bit berbeda      |
| `~`      | NOT  | Membalik setiap bit               |

## AND (`&`)

```c
const a: u8 = 0b1100;
const b: u8 = 0b1010;
const result = a & b; // 0b1000
```

## OR (`|`)

```c
const a: u8 = 0b1100;
const b: u8 = 0b1010;
const result = a | b; // 0b1110
```

## XOR (`^`)

```c
const a: u8 = 0b1100;
const b: u8 = 0b1010;
const result = a ^ b; // 0b0110
```

## NOT (`~`)

```c
const value: u8 = 0b1010_1111;
const result = ~value; // 0b0101_0000
```

Hasil `~` bergantung pada lebar tipe operand. Itulah sebabnya tipe eksplisit berguna ketika menjelaskan pola bit.

## Bit mask

Bit mask adalah nilai integer yang digunakan untuk memeriksa, mengaktifkan, mematikan, atau membalik bit tertentu.

```c
const std = @import("std");

pub fn main() void {
    const read: u8 = 1 << 0;
    const write: u8 = 1 << 1;
    const execute: u8 = 1 << 2;

    const permissions = read | write;
    const can_write = (permissions & write) != 0;

    std.debug.print("permissions: {b}\n", .{permissions});
    std.debug.print("can write: {}\n", .{can_write});
    std.debug.print("execute mask: {b}\n", .{execute});
}
```

## Pola umum

```c
// Set bit
value |= mask;

// Clear bit
value &= ~mask;

// Toggle bit
value ^= mask;

// Check bit
const is_set = (value & mask) != 0;
```

Pada contoh di atas, `value` harus mutable jika ingin diubah.

## Tips

- Tentukan lebar integer untuk mask.
- Gunakan literal binary ketika ingin memperjelas posisi bit.
- Hindari signed integer untuk bit mask kecuali signedness memang dibutuhkan.
- Untuk operasi byte order gunakan `@byteSwap`, bukan rangkaian shift yang tidak perlu.
- Untuk menghitung jumlah bit satu gunakan `@popCount`.
