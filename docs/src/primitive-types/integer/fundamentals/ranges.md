# Rentang dan Batas Nilai Integer

[← Kembali ke Integer](../index.md)

Jumlah bit menentukan jumlah pola bit yang mungkin. Signedness menentukan bagaimana pola tersebut ditafsirkan.

## Rentang unsigned

Untuk unsigned integer dengan `N` bit:

\[
0 \leq x \leq 2^N - 1
\]

Contoh `u8`:

\[
0 \leq x \leq 2^8 - 1 = 255
\]

## Rentang signed

Zig menggunakan two's complement. Untuk signed integer dengan `N` bit:

\[
-2^{N-1} \leq x \leq 2^{N-1}-1
\]

Contoh `i8`:

\[
-2^7 \leq x \leq 2^7-1
\]

Hasilnya adalah `-128` sampai `127`.

## Mengapa rentang signed tidak simetris?

Signed 8-bit memiliki 256 pola bit. Rentangnya memerlukan satu nilai negatif lebih banyak daripada nilai positif karena representasi two's complement memasukkan nol pada sisi non-negatif.

| Tipe  | Nilai minimum | Nilai maksimum |
| ----- | ------------: | -------------: |
| `u8`  |             0 |            255 |
| `i8`  |          -128 |            127 |
| `u16` |             0 |         65.535 |
| `i16` |       -32.768 |         32.767 |

## `std.math.minInt` dan `std.math.maxInt`

Standard library menyediakan cara memperoleh batas tipe:

```c
const std = @import("std");

pub fn main() void {
    std.debug.print("u8 min: {d}\n", .{std.math.minInt(u8)});
    std.debug.print("u8 max: {d}\n", .{std.math.maxInt(u8)});
    std.debug.print("i8 min: {d}\n", .{std.math.minInt(i8)});
    std.debug.print("i8 max: {d}\n", .{std.math.maxInt(i8)});
}
```

Gunakan API standard library yang tersedia pada versi Zig yang sedang digunakan. Master adalah dokumentasi bergerak.

## Mengapa batas minimum signed penting?

Untuk `i8`, nilai minimum adalah `-128`, tetapi nilai positif `128` tidak dapat disimpan dalam `i8`.

Karena itu, operasi seperti negasi nilai minimum dapat overflow:

```c
const value: i8 = -128;
// -value tidak dapat direpresentasikan sebagai i8.
```

Jangan mengasumsikan `-minInt(T)` selalu valid untuk signed integer.

## Tips

Sebelum memilih tipe, tulis rentang domain datanya. Jika nilai penghitung dapat melampaui 255, jangan memakai `u8`. Jika suatu selisih dapat negatif, jangan memakai unsigned integer hanya karena kedua operand awalnya positif.
