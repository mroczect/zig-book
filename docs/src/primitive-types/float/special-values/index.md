# Special Floating-Point Values

[← Kembali ke Floating-Point](../index.md)

Floating-point dapat merepresentasikan nilai khusus selain bilangan finite biasa.

## Daftar materi

- [NaN](nan.md)
- [Infinity](infinity.md)
- [Positive zero dan negative zero](signed-zero.md)

## Nilai khusus

| Nilai  | Makna                                                        |
| ------ | ------------------------------------------------------------ |
| NaN    | Not a Number; hasil yang tidak merepresentasikan angka biasa |
| `+Inf` | Positive infinity                                            |
| `-Inf` | Negative infinity                                            |
| `+0.0` | Positive zero                                                |
| `-0.0` | Negative zero                                                |

Zig tidak menyediakan literal khusus untuk NaN, infinity, dan negative infinity. Gunakan fasilitas standard library yang didokumentasikan, misalnya `std.math.nan(T)` dan `std.math.inf(T)`.

Nilai khusus ini penting ketika memproses hasil pembagian, domain matematika, atau algoritma numerik.
