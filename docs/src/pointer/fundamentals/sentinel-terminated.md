# Sentinel-Terminated Pointer

[← Kembali ke Fundamentals](index.md)

Sentinel adalah nilai khusus yang menandai akhir urutan. Tipe `[*:sentinel]T` menyatakan bahwa many-item pointer menunjuk ke urutan yang diakhiri nilai sentinel tertentu.

## Bentuk tipe

```text
[*:0]const u8   urutan byte read-only yang diakhiri byte 0
[*:255]u8       urutan byte mutable yang diakhiri nilai 255
[:0]const u8    slice read-only dengan panjang dan sentinel 0
```

## String C

```c
const c_string: [*:0]const u8 = "hello";
```

String literal Zig memiliki terminator sentinel nol dan dapat dikoersi ke bentuk pointer sentinel yang sesuai.

## Mengubah sentinel pointer menjadi slice

```c
const std = @import("std");

pub fn main() void {
    const c_string: [*:0]const u8 = "hello";
    const text = std.mem.span(c_string);

    std.debug.print("panjang = {d}\n", .{text.len});
}
```

`std.mem.span` mencari sentinel dan menghasilkan slice sentinel-terminated. Operasi ini mengandalkan kontrak bahwa sentinel memang ada dan dapat dicapai.

## Sentinel slice

```c
const text: [:0]const u8 = "hello";
```

`[:0]const u8` menyimpan panjang dan menjamin byte sentinel `0` berada tepat setelah elemen terakhir, yaitu pada indeks `len`.

## Perbandingan bentuk

| Tipe     | Menyimpan panjang? | Menjamin sentinel? |
| -------- | -----------------: | -----------------: |
| `[*]T`   |              Tidak |              Tidak |
| `[*:0]T` |              Tidak |     Ya, sentinel 0 |
| `[]T`    |                 Ya |              Tidak |
| `[:0]T`  |                 Ya |     Ya, sentinel 0 |

## Sentinel adalah kontrak

Tipe sentinel tidak otomatis memindai atau memperbaiki buffer. Membuat sentinel pointer dari data yang sebenarnya tidak memiliki sentinel merupakan pelanggaran kontrak dan dapat menyebabkan Illegal Behavior ketika operasi mengandalkan sentinel.

## Kapan digunakan?

- C string yang diakhiri `\0`;
- API yang secara eksplisit meminta sentinel;
- representasi string atau buffer yang panjangnya ditentukan melalui sentinel.

Untuk data dengan panjang yang sudah diketahui, slice biasa biasanya lebih sederhana dan aman.
