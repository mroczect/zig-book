# `usize` dan `isize`

[← Kembali ke Integer](../index.md)

`usize` dan `isize` adalah integer yang ukurannya menyesuaikan target platform.

| Tipe    | Makna                          |
| ------- | ------------------------------ |
| `usize` | Unsigned pointer-sized integer |
| `isize` | Signed pointer-sized integer   |

Lebar bit keduanya tidak harus sama pada semua target.

## `usize`

`usize` umum digunakan untuk nilai yang berhubungan dengan ukuran atau indeks, misalnya:

- panjang slice (`slice.len`);
- indeks array/slice;
- jumlah byte;
- ukuran alokasi;
- nilai yang harus mampu merepresentasikan alamat atau ukuran objek pada target.

Contoh:

```c
const std = @import("std");

pub fn main() void {
    const numbers = [_]u8{ 10, 20, 30 };
    const length: usize = numbers.len;
    const index: usize = 1;

    std.debug.print("length: {d}\n", .{length});
    std.debug.print("value: {d}\n", .{numbers[index]});
}
```

## `isize`

`isize` adalah signed counterpart untuk kebutuhan integer berukuran pointer. Gunakan ketika nilai bertanda dengan lebar pointer diperlukan.

## Jangan mengasumsikan lebar tetap

Jangan menganggap `usize` selalu 64-bit. Pada target 32-bit, ukuran pointer berbeda dari target 64-bit.

Jika format data atau protokol mewajibkan lebar tertentu, gunakan tipe fixed-width seperti `u32` atau `u64`, bukan `usize`.

## Kapan menggunakan `usize`?

Gunakan `usize` ketika API atau operasi memang bekerja dengan ukuran/index. Jangan memilih `usize` hanya karena semua nilai contoh kebetulan positif.

## Perbedaan dengan `u64`

- `u64` selalu menyatakan 64-bit.
- `usize` mengikuti ukuran pointer target.

Keduanya tidak dapat dipertukarkan tanpa memperhatikan target dan aturan coercion/casting.
