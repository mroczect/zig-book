# IEEE 754 Secara Konseptual

[← Kembali ke Fundamentals](index.md)

IEEE 754 adalah standar yang mendefinisikan format dan operasi floating-point biner maupun desimal. Tipe `f16`, `f32`, `f64`, dan `f128` Zig mengacu pada format biner IEEE 754 yang sesuai.

`f80` menggunakan format extended precision 80-bit yang juga disebutkan oleh Zig Language Reference.

## Mengapa standar ini penting?

Standar memberi aturan umum tentang:

- representasi tanda dan nilai;
- exponent dan significand;
- pembulatan;
- nilai normal dan subnormal;
- infinity;
- NaN;
- operasi aritmetika floating-point.

Dukungan perangkat keras dan detail implementasi tetap dapat berbeda, tetapi standar memberi model yang dapat dipahami programmer.

## Ide dasar representasi

Nilai floating-point biner secara konseptual terdiri dari:

```text
+---------+----------------+----------------------+
| Sign    | Exponent       | Fraction / Significand|
+---------+----------------+----------------------+
```

Pembagian bit persisnya bergantung pada format. Lihat [Sign, exponent, dan significand](sign-exponent-significand.md).

## Bukan bilangan real tak terbatas

Misalnya, nilai desimal `0.1` tidak dapat direpresentasikan secara eksak sebagai pecahan biner berhingga. Implementasi menyimpan nilai representabel yang paling dekat menurut aturan pembulatan format.

Itulah sebabnya operasi yang terlihat sederhana bisa menghasilkan angka seperti `0.30000000000000004`, bergantung tipe dan urutan operasi.

## Strict mode

Zig menyatakan bahwa floating-point operations secara default menggunakan strict mode, yang mengikuti strict IEEE compliance. Mode ini dapat diubah secara eksplisit dengan `@setFloatMode`.

Lihat [Floating-point mode](../operations/float-mode.md).

## Batas penjelasan

Halaman ini menjelaskan model konseptual. Untuk detail format, exponent, precision, dan nilai spesial, lanjutkan ke halaman terkait.
