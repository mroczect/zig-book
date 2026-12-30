# `@intCast`

[← Kembali ke Integer](../index.md)

`@intCast` mengonversi integer ke tipe integer lain sambil mempertahankan nilai numeriknya.

## Sintaks

```c
@intCast(value)
```

Tipe tujuan diinferensikan dari konteks hasil. Karena itu, tipe hasil biasanya ditulis pada deklarasi variabel atau ditentukan oleh konteks lain.

## Contoh

```c
const std = @import("std");

pub fn main() void {
    const source: u16 = 200;
    const destination: u8 = @intCast(source);

    std.debug.print("{d}\n", .{destination});
}
```

Nilai `200` muat di dalam `u8`, sehingga cast valid.

## Cast yang tidak muat

```c
const source: u16 = 300;
const destination: u8 = @intCast(source);
```

`300` tidak dapat direpresentasikan oleh `u8`. Jika nilainya diketahui saat compile time, compiler akan menolak program. Jika diketahui saat runtime, konversi out-of-range merupakan safety-checked illegal behavior.

## Signed ke unsigned

```c
const signed_value: i32 = -1;
const unsigned_value: u32 = @intCast(signed_value);
```

Ini tidak valid karena `u32` tidak dapat merepresentasikan `-1`.

Periksa rentang terlebih dahulu jika nilai dapat negatif.

## `@intCast` bukan truncation

Jika tujuanmu sengaja membuang bit yang lebih tinggi, gunakan [`@truncate`](truncate.md), bukan `@intCast`.

| Builtin     | Maksud                                                    |
| ----------- | --------------------------------------------------------- |
| `@intCast`  | Pertahankan nilai numerik; harus muat                     |
| `@truncate` | Ambil bit signifikan yang muat pada tipe tujuan           |
| `@bitCast`  | Pertahankan pola bit dengan ukuran sumber dan tujuan sama |

## Tips

- Pastikan nilai muat sebelum mempersempit tipe.
- Jangan memakai `@intCast` untuk membungkus nilai secara diam-diam.
- Untuk nilai yang belum dipercaya, lakukan validasi range sebelum cast.
- Jika konteks tipe belum jelas, gunakan anotasi tipe hasil.
