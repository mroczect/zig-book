# Boolean to Integer: `@intFromBool`

Builtin `@intFromBool` mengubah nilai boolean menjadi integer `u1`.

```c
@intFromBool(value: bool) u1
```

Aturannya:

| Boolean | Hasil `u1` |
| ------- | ---------: |
| `false` |        `0` |
| `true`  |        `1` |

## Contoh

```c
const std = @import("std");

pub fn main() void {
    const is_ready = true;
    const is_failed = false;

    const ready_bit: u1 = @intFromBool(is_ready);
    const failed_bit: u1 = @intFromBool(is_failed);

    std.debug.print("ready: {d}\n", .{ready_bit});
    std.debug.print("failed: {d}\n", .{failed_bit});
}
```

Output:

```text
ready: 1
failed: 0
```

## Menggunakan Hasil untuk Integer yang Lebih Lebar

```c
const enabled: bool = true;
const enabled_byte: u8 = @intFromBool(enabled);
```

Hasil `u1` dapat dikoersi ke tipe unsigned yang lebih lebar ketika nilainya dapat direpresentasikan.

## Mengapa Hasilnya `u1`?

`u1` adalah unsigned integer dengan satu bit, sehingga hanya dapat menyimpan `0` atau `1`.

Walaupun hasilnya memiliki dua kemungkinan yang sama, `bool` tetap merupakan tipe logis yang berbeda dari `u1`.

## Kapan Digunakan?

- Membentuk bit flag dari kondisi.
- Menyusun nilai bitpacked.
- Menghitung kondisi benar dalam algoritma yang memang membutuhkan integer.
- Menghubungkan logika boolean dengan operasi integer.

Jangan mengonversi boolean ke integer hanya untuk melakukan percabangan. Gunakan boolean langsung selama domain datanya tetap logis.
