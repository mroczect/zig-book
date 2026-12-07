# Boolean dan Representasi Memori

Secara konseptual, boolean memiliki satu bit informasi: dua kemungkinan nilai, `true` dan `false`.

Zig menyediakan `@bitSizeOf` untuk mengetahui jumlah bit yang dibutuhkan sebuah tipe ketika menjadi field pada `bitpack struct` atau `bitpack union`.

```zig
const std = @import("std");

pub fn main() void {
    std.debug.print("bool bit size: {d}\n", .{@bitSizeOf(bool)});
    std.debug.print("bool byte size: {d}\n", .{@sizeOf(bool)});
}
```

`@bitSizeOf(bool)` adalah ukuran bit dari field boolean. `@sizeOf(bool)` adalah ukuran penyimpanan dalam byte pada target kompilasi.

## Jangan Menyamakan Ukuran Field dan Ukuran Objek

Boolean yang berada sebagai field biasa di `struct` tidak otomatis berarti seluruh struct akan dipadatkan menjadi satu bit per field. Layout struct mengikuti aturan layout struct yang digunakan.

Jika membutuhkan layout bit yang eksplisit, Zig Master menyediakan `bitpack struct` dengan backing integer type. Lihat [Boolean in bitpack struct](../collections/bitpack-struct.md).

## Jangan Mengandalkan Representasi Byte Mentah

Untuk kode aplikasi biasa, gunakan nilai `true` dan `false`. Jangan mengasumsikan bahwa representasi boolean di memori selalu dapat diperlakukan sebagai byte integer `0` atau `1` melalui cast sembarang.

Jika membutuhkan integer 0/1, gunakan [`@intFromBool`](../conversions/bool-to-int.md).

## Ringkasan

- Domain logis `bool` hanya memiliki dua nilai.
- `@bitSizeOf` mengukur bit size dalam konteks packed layout.
- `@sizeOf` mengukur ukuran storage dalam byte untuk target.
- Gunakan `bitpack struct` ketika layout bit memang menjadi bagian dari desain.
- Jangan menyimpulkan layout ABI atau representasi byte dari model mental boolean saja.
