# Apa Itu Floating-Point?

[← Kembali ke Fundamentals](index.md)

Floating-point adalah cara merepresentasikan bilangan real menggunakan jumlah bit yang terbatas. Tipe ini umum dipakai untuk nilai pecahan, pengukuran, simulasi, grafik, sains, dan komputasi numerik.

Contoh:

```c
const std = @import("std");

pub fn main() void {
    const temperature: f32 = 36.5;
    const distance: f64 = 12_345.678;

    std.debug.print("temperature: {}\n", .{temperature});
    std.debug.print("distance: {}\n", .{distance});
}
```

## Floating-point vs integer

Integer menyimpan nilai bulat dalam rentang diskret. Floating-point menyimpan nilai dengan skala eksponen sehingga dapat mencakup nilai sangat besar dan sangat kecil, tetapi jarak antar nilai yang dapat direpresentasikan tidak selalu sama.

| Integer                                                 | Floating-point                                                |
| ------------------------------------------------------- | ------------------------------------------------------------- |
| Bilangan bulat                                          | Bilangan dengan pecahan                                       |
| Nilai dalam rentang tipe direpresentasikan secara eksak | Banyak nilai real dibulatkan ke representasi terdekat         |
| Tidak memiliki NaN atau infinity                        | Memiliki representasi khusus seperti NaN dan infinity         |
| Overflow integer mengikuti aturan operasi integer Zig   | Perilaku float mengikuti aturan floating-point dan float mode |

## Mengapa disebut floating-point?

Secara konseptual, sebuah nilai ditulis dalam bentuk:

\[
(-1)^{sign} \times significand \times base^{exponent}
\]

Pada format biner, basisnya adalah 2. Posisi titik biner dapat berubah mengikuti exponent, sehingga disebut _floating point_.

## Kapan digunakan?

Gunakan floating-point ketika perhitungan memang membutuhkan pecahan atau rentang eksponen besar, misalnya:

- temperatur dan pengukuran;
- posisi, kecepatan, dan simulasi;
- rasio dan persentase;
- grafik dan transformasi;
- perhitungan ilmiah.

Untuk uang, jangan langsung menganggap `f64` sebagai pilihan aman. Nilai uang biasanya lebih tepat direpresentasikan dengan integer satuan terkecil atau tipe desimal khusus yang dirancang untuk domain tersebut.

## Hal yang harus diingat

Floating-point bukan representasi eksak semua bilangan real. Hasil perhitungan dapat mengandung rounding error. Desain algoritma harus mempertimbangkan precision, skala nilai, serta cara membandingkan hasil.
