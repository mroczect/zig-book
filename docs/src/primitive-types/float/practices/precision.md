# Mengelola Precision

[← Kembali ke Practices](index.md)

Precision adalah salah satu keputusan terpenting saat menggunakan floating-point.

## Pilih tipe berdasarkan kebutuhan

Pertimbangkan:

1. rentang nilai input;
2. jumlah operasi;
3. magnitudo nilai;
4. toleransi error;
5. biaya memori dan komputasi;
6. interoperabilitas dengan API lain.

## Jangan menyimpan identifier sebagai float

Floating-point tidak dapat merepresentasikan setiap integer besar secara berurutan. Gunakan integer untuk ID, nomor urut, counter, dan nilai yang harus eksak.

## Jangan mengandalkan penambahan kecil ke angka besar

Ketika jarak nilai representable lebih besar daripada perubahan yang ditambahkan, hasil dapat tidak berubah.

```zig
const large: f64 = 1.0e20;
const updated = large + 1.0;
```

## Hindari premature rounding

Jangan membulatkan setiap langkah jika hasil akhir membutuhkan akumulasi precision. Pertahankan precision secukupnya dan bulatkan pada batas domain yang tepat, misalnya saat menampilkan hasil atau menerapkan aturan bisnis.

## Gunakan numerically stable algorithms

Untuk algoritma numerik yang kompleks, memilih `f64` saja tidak cukup. Susunan rumus juga dapat memengaruhi error. Gunakan algoritma yang diketahui stabil untuk masalahnya.

## Uang dan desimal eksak

Untuk nilai uang dengan pecahan tetap, integer dalam satuan terkecil sering lebih mudah diaudit.

Misalnya, simpan rupiah atau sen sebagai integer sesuai skala domain, lalu lakukan formatting terpisah.

## Tips

- Tulis tolerance error yang dapat diterima.
- Uji nilai ekstrem dan nilai dekat nol.
- Bandingkan absolute dan relative error.
- Hindari konversi float berulang tanpa alasan.
