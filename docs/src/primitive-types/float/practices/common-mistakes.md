# Kesalahan Umum Floating-Point

[← Kembali ke Practices](index.md)

Berikut kesalahan yang sering terjadi ketika menggunakan float.

## 1. Menganggap `0.1` eksak

Banyak pecahan desimal tidak memiliki representasi biner berhingga.

**Perbaikan:** pahami rounding error dan gunakan tolerance yang sesuai.

## 2. Membandingkan hasil komputasi dengan `==`

```zig
const result = 0.1 + 0.2;
const same = result == 0.3;
```

Perbandingan ini tidak cocok untuk semua hasil komputasi.

**Perbaikan:** gunakan absolute atau relative tolerance sesuai domain.

## 3. Menganggap `f64` berarti selalu eksak

`f64` memiliki precision lebih tinggi daripada `f32`, tetapi tetap terbatas.

**Perbaikan:** pilih representasi berdasarkan kebutuhan, jangan menganggap float sebagai bilangan real tak terbatas.

## 4. Menggunakan float untuk ID dan counter

Float tidak dapat membedakan semua integer besar.

**Perbaikan:** gunakan integer.

## 5. Mengonversi integer besar ke float tanpa memikirkan precision

`@floatFromInt` menghasilkan representasi float terdekat. Nilai dapat kehilangan precision.

**Perbaikan:** periksa apakah sumber dapat direpresentasikan eksak oleh tipe tujuan.

## 6. Mengonversi float ke integer tanpa kebijakan rounding

`@trunc`, `@floor`, `@ceil`, dan `@round` memiliki perilaku berbeda.

**Perbaikan:** pilih aturan sesuai kebutuhan.

## 7. Mengaktifkan `.optimized` tanpa evaluasi

Optimized mode boleh mengasumsikan tidak ada NaN dan infinity, mengabaikan sign zero, serta mengubah susunan operasi.

**Perbaikan:** pahami kontrak numerik dan lakukan benchmark serta pengujian.

## 8. Menganggap NaN sama dengan dirinya sendiri

`NaN == NaN` bernilai false.

**Perbaikan:** gunakan pemeriksaan yang memang sesuai untuk mendeteksi kondisi NaN; jangan mengandalkan equality.

## 9. Menganggap `c_longdouble` selalu sama

`c_longdouble` mengikuti ABI target.

**Perbaikan:** jangan mengasumsikan ukuran atau format lintas platform.

## 10. Menggunakan float untuk nilai uang tanpa desain

Rounding dapat menimbulkan selisih akumulasi.

**Perbaikan:** pertimbangkan integer dalam satuan terkecil atau fixed-point.
