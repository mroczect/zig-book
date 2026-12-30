# Tipe Floating-Point di Zig

[← Kembali ke Fundamentals](index.md)

Zig menyediakan beberapa tipe floating-point dengan precision dan range yang berbeda.

## Tipe bawaan

| Zig type       | Format                    | Significand precision | Keterangan                       |
| -------------- | ------------------------- | --------------------: | -------------------------------- |
| `f16`          | IEEE 754 binary16         |                11 bit | 16-bit float                     |
| `f32`          | IEEE 754 binary32         |                24 bit | 32-bit float                     |
| `f64`          | IEEE 754 binary64         |                53 bit | 64-bit float                     |
| `f80`          | 80-bit extended precision |                64 bit | Extended precision               |
| `f128`         | IEEE 754 binary128        |               113 bit | 128-bit float                    |
| `c_longdouble` | Bergantung target         |     Bergantung target | Cocok dengan C ABI `long double` |

Angka precision pada tabel menghitung seluruh significand, termasuk leading bit yang tersirat pada format binary16, binary32, binary64, dan binary128. Untuk `f80`, format extended menyimpan significand 64-bit.

## Contoh deklarasi

```c
const half: f16 = 1.5;
const single: f32 = 1.5;
const double: f64 = 1.5;
const extended: f80 = 1.5;
const quad: f128 = 1.5;
```

Nilai literal `1.5` awalnya bertipe `comptime_float`, lalu dikoersi ke tipe tujuan.

## Memilih tipe

- Pilih `f32` ketika precision dan konsumsi data 32-bit cukup.
- Pilih `f64` untuk kebutuhan umum yang memerlukan precision lebih tinggi.
- Pilih `f16` untuk kasus yang memang membutuhkan format 16-bit dan sudah memahami keterbatasannya.
- Pilih `f80` atau `f128` jika kebutuhan numerik dan dukungan target membenarkannya.
- Gunakan `c_longdouble` ketika harus mengikuti tipe `long double` pada C ABI target.

Jangan memilih tipe terbesar hanya karena terlihat paling presisi. Pertimbangkan biaya komputasi, dukungan hardware, format data, interoperabilitas, dan kebutuhan aplikasi.

## `c_longdouble` bukan alias universal untuk `f80`

Ukuran dan representasi C `long double` berbeda antar platform dan ABI. Jangan berasumsi bahwa `c_longdouble` selalu sama dengan `f80` atau `f128`.

## Lihat juga

- [Precision dan range](precision-and-range.md)
- [`c_longdouble`](../platform/c-longdouble.md)
- [IEEE 754](ieee-754.md)

Sumber daftar primitive types: [Zig Language Reference — Primitive Types](https://ziglang.org/documentation/master/#Primitive-Types).
