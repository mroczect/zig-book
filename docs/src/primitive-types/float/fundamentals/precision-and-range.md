# Precision dan Range

[← Kembali ke Fundamentals](index.md)

Precision dan range adalah dua karakteristik berbeda dari tipe floating-point.

## Precision

Precision menjelaskan seberapa rapat nilai-nilai floating-point yang dapat direpresentasikan pada suatu skala.

Semakin banyak bit significand, semakin banyak digit biner signifikan yang dapat disimpan.

Perkiraan digit desimal signifikan:

| Tipe   | Significand precision | Perkiraan digit desimal |
| ------ | --------------------: | ----------------------: |
| `f16`  |                11 bit |               sekitar 3 |
| `f32`  |                24 bit |               sekitar 7 |
| `f64`  |                53 bit |           sekitar 15–16 |
| `f80`  |                64 bit |              sekitar 19 |
| `f128` |               113 bit |              sekitar 34 |

Angka desimal tersebut adalah perkiraan umum, bukan jaminan bahwa setiap nilai dengan digit sebanyak itu dapat direpresentasikan tepat.

## Range

Range adalah seberapa kecil dan besar magnitudo nilai yang dapat direpresentasikan.

Range terutama ditentukan oleh exponent. Format dengan exponent lebih banyak dapat mencakup rentang magnitudo lebih luas.

## Precision tidak sama dengan range

Dua tipe dapat memiliki exponent range yang serupa, tetapi jumlah digit signifikan berbeda.

Contohnya, `f80` dan `f128` memiliki exponent field 15-bit pada format yang dijelaskan Zig, tetapi significand precision berbeda.

## Mengapa nilai besar kehilangan ketelitian?

Jarak antara dua nilai representable bertambah ketika magnitudo nilai bertambah. Akibatnya, menambahkan bilangan kecil ke bilangan sangat besar mungkin tidak mengubah nilai yang tersimpan.

```c
const large: f64 = 1.0e20;
const result = large + 1.0;

// Pada precision f64, penambahan 1 dapat terlalu kecil
// untuk mengubah nilai representable di sekitar 1e20.
```

## Panduan memilih tipe

- Gunakan range berdasarkan nilai maksimum dan minimum domain.
- Gunakan precision berdasarkan toleransi error perhitungan.
- Uji operasi pada skala terkecil dan terbesar aplikasi.
- Jangan memilih `f32` hanya karena angka input terlihat kecil.
- Jangan menganggap `f64` membuat perhitungan real menjadi eksak.

Lihat [Mengelola precision](../practices/precision.md).
