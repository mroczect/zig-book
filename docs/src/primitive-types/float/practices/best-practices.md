# Best Practices Floating-Point

[← Kembali ke Practices](index.md)

Gunakan aturan berikut sebagai panduan saat menulis program Zig yang melibatkan float.

## 1. Pilih tipe secara sadar

Gunakan tipe yang cukup untuk range dan precision aplikasi. Jangan otomatis menggunakan `f32` atau `f64` tanpa alasan.

## 2. Dokumentasikan tolerance

Jika hasil dibandingkan secara approximate, tulis alasan dan satuan tolerance.

## 3. Gunakan integer untuk data diskret

ID, counter, index, jumlah item, dan kode status biasanya merupakan domain integer.

## 4. Pisahkan perhitungan dan formatting

Jangan membulatkan nilai pada setiap langkah hanya untuk membuat output terlihat rapi. Lakukan formatting di batas presentasi.

## 5. Validasi domain input

Fungsi akar, logaritma, pembagian, dan fungsi matematika lain memiliki domain atau special values.

## 6. Perhatikan NaN dan infinity

Tentukan apakah aplikasi menerima, menolak, atau menangani nilai khusus.

## 7. Jangan aktifkan optimized mode tanpa pengujian

Mode ini dapat mengubah hasil yang bergantung pada IEEE special values, sign zero, dan urutan operasi.

## 8. Uji batas dan skala

Sertakan nilai:

- nol;
- dekat nol;
- nilai positif dan negatif;
- magnitudo besar;
- magnitudo kecil;
- nilai dekat batas aplikasi;
- NaN dan infinity jika memang relevan.

## 9. Hindari konversi yang tidak perlu

Setiap perubahan tipe dapat mengubah precision atau range. Tentukan tipe pada batas modul/API dan pertahankan konsistensi.

## 10. Pilih representasi sesuai domain

Floating-point cocok untuk pendekatan numerik. Untuk nilai diskret dan desimal eksak, pertimbangkan integer atau fixed-point.
