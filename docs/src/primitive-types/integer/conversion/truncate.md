# `@truncate`

[← Kembali ke Integer](../index.md)

`@truncate` memotong bit signifikan dari integer sehingga menghasilkan integer dengan ukuran bit yang lebih kecil atau sama.

## Sintaks

```zig
@truncate(value)
```

Tipe hasil diinferensikan dari konteks.

## Contoh

```zig
const std = @import("std");

pub fn main() void {
    const wide: u16 = 0xABCD;
    const low: u8 = @truncate(wide);

    std.debug.print("0x{x}\n", .{low});
}
```

Hasilnya `0xCD`, karena bit signifikan yang muat pada `u8` dipertahankan.

## Truncation selalu memotong bit signifikan

Perilaku `@truncate` tidak bergantung pada endianness target. Operasi ini memotong bit signifikan, bukan memilih byte berdasarkan urutan byte memori.

## Kapan digunakan?

- mengambil bagian bit paling rendah dari sebuah integer;
- menghasilkan nilai dengan lebar bit yang lebih kecil sesuai protokol;
- mengimplementasikan algoritma yang secara eksplisit memerlukan truncation.

## `@truncate` vs `@intCast`

Gunakan `@intCast` jika nilai numerik dijamin muat dan harus tetap sama.

Gunakan `@truncate` jika membuang bit merupakan bagian dari maksud algoritma.

Jangan menggunakan `@truncate` untuk menyembunyikan input yang terlalu besar tanpa memahami bit mana yang dibuang.
