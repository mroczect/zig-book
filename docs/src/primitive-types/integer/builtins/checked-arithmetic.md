# Checked Arithmetic Builtins

[← Kembali ke Integer](../index.md)

Ketika program perlu mengetahui apakah operasi aritmetika mengalami overflow, Zig menyediakan builtin yang mengembalikan hasil operasi bersama bit status overflow.

## Builtin yang tersedia

| Builtin                      | Operasi     |
| ---------------------------- | ----------- |
| `@addWithOverflow(a, b)`     | Penjumlahan |
| `@subWithOverflow(a, b)`     | Pengurangan |
| `@mulWithOverflow(a, b)`     | Perkalian   |
| `@shlWithOverflow(a, shift)` | Left shift  |

Hasilnya berupa tuple dengan dua elemen:

1. hasil bit operasi;
2. flag overflow bertipe `u1`.

## Contoh `@addWithOverflow`

```c
const std = @import("std");

pub fn main() void {
    const value: u8 = 255;
    const result = @addWithOverflow(value, 10);

    if (result[1] != 0) {
        std.debug.print("overflow; result bits: {d}\n", .{result[0]});
    } else {
        std.debug.print("result: {d}\n", .{result[0]});
    }
}
```

Elemen `[0]` berisi hasil operasi pada lebar tipe, sedangkan `[1]` adalah flag overflow.

## Mengapa hasil bit tetap tersedia?

Builtin ini berguna ketika algoritma memang membutuhkan hasil bit dan sekaligus harus mengetahui apakah operasi melampaui rentang tipe.

Jangan mengabaikan flag overflow jika kebenaran program bergantung pada operasi yang tidak overflow.

## Alternatif `std.math`

Zig Language Reference juga mendokumentasikan fungsi `std.math` seperti `std.math.add`, `sub`, dan `mul` yang dapat mengembalikan error ketika overflow.

Contoh penggunaan API error-returning dapat berbeda antar versi standard library. Periksa dokumentasi standard library dari compiler yang digunakan.

## Tips

- Gunakan operasi biasa jika overflow adalah bug yang ingin terdeteksi oleh safety checks.
- Gunakan wrapping jika wrap adalah aturan algoritma.
- Gunakan saturating jika nilai harus berhenti pada batas.
- Gunakan `*WithOverflow` ketika perlu memperoleh flag overflow secara eksplisit.
