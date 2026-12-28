# Arithmetic Operators

[← Kembali ke Operator](../index.md)

Bagian ini membahas perhitungan numerik, pembagian integer, remainder, modulo, overflow, wrapping, dan saturating arithmetic.

## Daftar materi

- [Operator aritmetika dasar](basic.md)
- [Pembagian](division.md)
- [Remainder dan modulo](remainder-modulo.md)
- [Wrapping arithmetic](wrapping.md)
- [Saturating arithmetic](saturating.md)
- [Overflow](overflow.md)

## Prinsip utama

Integer Zig memiliki lebar dan rentang yang jelas. Operasi yang melewati rentang tipe tidak boleh dibiarkan sebagai asumsi. Tentukan apakah overflow harus dianggap bug, dibungkus, dibatasi, atau dideteksi.
