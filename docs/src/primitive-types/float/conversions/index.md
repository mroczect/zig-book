# Floating-Point Conversions

[← Kembali ke Floating-Point](../index.md)

Bagian ini menjelaskan konversi antara tipe float, integer, dan representasi bit.

## Daftar materi

- [`@floatCast`](float-cast.md)
- [`@floatFromInt`](int-to-float.md)
- [Float ke integer](float-to-int.md)
- [Rounding sebelum konversi](rounding.md)
- [`@bitCast` pada floating-point](bitcast.md)

## Perbedaan tujuan konversi

| Operasi                               | Tujuan                                                                      |
| ------------------------------------- | --------------------------------------------------------------------------- |
| `@floatCast`                          | Mengubah satu tipe float ke tipe float lain                                 |
| `@floatFromInt`                       | Mengubah integer menjadi float terdekat                                     |
| `@trunc`, `@floor`, `@ceil`, `@round` | Menghasilkan nilai hasil pembulatan; dapat dikontekstualkan ke tipe integer |
| `@bitCast`                            | Menafsirkan ulang bit pattern dengan ukuran sama                            |

Jangan mencampur konversi numerik dengan reinterpretasi bit.
