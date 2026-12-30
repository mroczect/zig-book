# Subnormal Numbers

[← Kembali ke Fundamentals](index.md)

Subnormal numbers adalah nilai floating-point kecil yang direpresentasikan dengan exponent minimum dan significand tanpa implicit leading one.

Subnormal memungkinkan representasi nilai yang lebih dekat ke nol daripada nilai normal positif terkecil.

## Mengapa diperlukan?

Tanpa subnormal, terdapat celah antara nol dan nilai normal terkecil. Subnormal menyediakan transisi bertahap menuju nol yang disebut _gradual underflow_.

## Normal vs subnormal

| Normal number                                                      | Subnormal number                               |
| ------------------------------------------------------------------ | ---------------------------------------------- |
| Exponent tidak berada pada pola khusus minimum                     | Exponent memakai pola minimum yang dicadangkan |
| Memiliki implicit leading significand bit pada format yang relevan | Tidak memiliki implicit leading one            |
| Precision relatif penuh untuk format                               | Precision berkurang mendekati nol              |
| Mendukung nilai lebih besar dari batas normal minimum              | Mengisi rentang di bawah batas normal minimum  |

## Dampak

- Nilai sangat kecil tidak langsung menjadi nol.
- Precision absolut tetap terbatas.
- Dukungan performa subnormal dapat berbeda pada hardware dan target.
- Algoritma numerik perlu memahami underflow jika bekerja pada skala ekstrem.

## Tips

Jangan mengasumsikan nilai kecil selalu dapat dipertahankan hanya karena tipe float mempunyai exponent besar. Uji nilai pada batas normal dan subnormal target yang digunakan.

Untuk detail format, lihat IEEE 754 dan dokumentasi arsitektur target.
