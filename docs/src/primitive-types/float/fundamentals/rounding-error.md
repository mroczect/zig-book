# Rounding dan Rounding Error

[← Kembali ke Fundamentals](index.md)

Rounding terjadi ketika nilai matematis tidak dapat disimpan secara tepat oleh format floating-point yang dipilih.

Compiler atau operasi runtime harus menghasilkan nilai representable sesuai aturan pembulatan yang berlaku.

## Rounding error

Rounding error adalah selisih antara nilai matematis ideal dan nilai floating-point yang benar-benar disimpan.

Secara sederhana:

\[
error = stored\_value - exact\_value
\]

Error dapat muncul saat:

- mengubah literal ke tipe runtime seperti `f32`;
- melakukan operasi aritmetika;
- mengonversi `f64` ke `f32`;
- melakukan banyak operasi berurutan.

## Error absolut dan relatif

Error absolut:

\[
|actual - expected|
\]

Error relatif:

\[
\frac{|actual - expected|}{|expected|}
\]

Error absolut berguna ketika skala nilai sudah diketahui. Error relatif berguna saat membandingkan error terhadap magnitudo nilai. Untuk nilai expected yang mendekati nol, relative error saja tidak cukup.

## Contoh akumulasi

```zig
const std = @import("std");

pub fn main() void {
    var total: f64 = 0.0;

    for (0..10) |_| {
        total += 0.1;
    }

    std.debug.print("total = {}\n", .{total});
}
```

Secara matematika hasil idealnya 1.0. Representasi dan operasi floating-point dapat menghasilkan nilai yang sangat dekat, tetapi tidak harus bit-for-bit sama dengan `1.0`.

## Cara mengurangi masalah

- pilih tipe dengan precision yang sesuai;
- hindari mengurangi dua nilai besar yang hampir sama jika algoritma memungkinkan;
- gunakan algoritma numerik yang stabil;
- lakukan perbandingan dengan tolerance yang sesuai domain;
- jangan membulatkan terlalu dini;
- validasi input sebelum operasi yang sensitif.

Lihat [Menguji hasil floating-point](../practices/testing.md).
