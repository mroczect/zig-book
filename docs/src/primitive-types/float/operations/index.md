# Floating-Point Operations

[← Kembali ke Floating-Point](../index.md)

Bagian ini membahas operator dan aturan yang digunakan saat mengoperasikan nilai float.

## Daftar materi

- [Aritmetika floating-point](arithmetic.md)
- [Perbandingan floating-point](comparison.md)
- [Remainder dan modulo](remainder.md)
- [Floating-point mode](float-mode.md)

## Catatan penting

Operasi floating-point tidak identik dengan operasi integer. Nilai dapat mengalami pembulatan, operasi tidak selalu associative, dan special values seperti NaN serta infinity memiliki perilaku tersendiri.

Zig secara default menjalankan floating-point operations dalam `.strict` mode.
