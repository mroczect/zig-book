# Runtime Integer Values

[← Kembali ke Integer](../index.md)

Runtime integer value adalah nilai integer yang baru diketahui ketika program berjalan atau nilainya bergantung pada input/runtime state.

Nilai runtime harus memiliki tipe integer dengan lebar yang diketahui.

## Contoh nilai runtime

```c
const std = @import("std");

fn calculate(a: i32, b: i32) i32 {
    return a + b;
}

pub fn main() void {
    var left: i32 = 20;
    var right: i32 = 22;

    left += 1;
    const result = calculate(left, right);

    std.debug.print("result: {d}\n", .{result});
}
```

Nilai parameter `a` dan `b` diketahui ketika fungsi dijalankan, sehingga operasi harus mengikuti aturan runtime integer.

## Perbedaan compile-time dan runtime

| Compile-time                                          | Runtime                                                  |
| ----------------------------------------------------- | -------------------------------------------------------- |
| Diketahui saat kompilasi                              | Diketahui saat program berjalan                          |
| Dapat memakai `comptime_int`                          | Harus mempunyai tipe runtime berukuran tertentu          |
| Kesalahan nilai yang diketahui dapat ditolak compiler | Beberapa kesalahan bergantung pada runtime safety checks |
| Dapat dievaluasi ketika compile time diwajibkan       | Dieksekusi ketika program berjalan                       |

## Overflow pada runtime

```c
pub fn main() void {
    var value: u8 = 255;
    value += 1;
}
```

Operasi tersebut overflow. Ketika runtime safety checks aktif, Zig mendeteksi illegal behavior dan dapat menghentikan program melalui panic.

Jangan mengandalkan hasil overflow pada operasi biasa. Pilih wrapping atau saturating operator jika perilaku tersebut memang dibutuhkan.

Lihat [Integer overflow](../operations/overflow.md).

## Tips

- Beri tipe eksplisit kepada variabel runtime.
- Anggap data dari input, file, jaringan, atau fungsi eksternal sebagai nilai runtime.
- Validasi nilai sebelum mempersempit tipe.
- Jangan menyamakan compile-time checking dengan runtime safety checking.
