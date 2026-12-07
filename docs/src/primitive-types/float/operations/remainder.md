# Remainder dan Modulo pada Float

[← Kembali ke Operations](index.md)

Zig menyediakan operator `%` untuk remainder division, serta builtin `@rem` dan `@mod`.

Untuk signed atau floating-point operands, operator `%` memiliki batasan: operand harus diketahui saat compile time dan positif. Untuk kasus lain, gunakan `@rem` atau `@mod` sesuai definisi yang dibutuhkan.

## `@rem`

`@rem` merupakan remainder division. Untuk bilangan signed, hasil mengikuti konsep pembagian yang dipotong menuju nol.

## `@mod`

`@mod` merupakan modulus division. Untuk signed values, definisinya berkaitan dengan pembagian floor.

## Contoh integer sebagai ilustrasi perbedaan

```zig
const a: i32 = -5;
const b: i32 = 3;

const remainder = @rem(a, b); // -2
const modulus = @mod(a, b);   // 1
```

Builtin tersebut bersifat generic dan dapat digunakan pada tipe numerik yang didukung, termasuk float.

## Contoh float

```zig
const std = @import("std");

pub fn main() void {
    const a: f64 = -5.5;
    const b: f64 = 3.0;

    std.debug.print("remainder: {}\n", .{@rem(a, b)});
    std.debug.print("modulo: {}\n", .{@mod(a, b)});
}
```

Periksa definisi yang diperlukan algoritma. `@rem` dan `@mod` bukan dua nama untuk operasi dengan aturan tanda yang selalu sama.

## Pembagi nol

Caller harus memastikan denominator bukan nol. Jangan melakukan remainder atau modulo dengan pembagi nol.

## Tips

- Gunakan `@rem` ketika membutuhkan remainder berdasarkan truncating division.
- Gunakan `@mod` ketika membutuhkan modulus berdasarkan floored division.
- Jangan mengasumsikan `%` selalu cocok untuk float runtime.
- Uji kasus dengan numerator negatif dan nilai pecahan.
