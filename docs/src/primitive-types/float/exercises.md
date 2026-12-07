# Floating-Point Exercises

[← Kembali ke Floating-Point](index.md)

Kerjakan latihan menggunakan Zig Master. Simpan setiap program sebagai file `.zig` terpisah dan jalankan menggunakan `zig run` atau `zig test`.

Jangan hanya menyalin contoh. Jelaskan alasan pemilihan tipe dan aturan numerik yang digunakan.

## Level 1 — Dasar

1. Deklarasikan variabel `f32` bernilai `12.5`.
2. Deklarasikan variabel `f64` bernilai `0.125`.
3. Cetak nilai dan tipe menggunakan `@TypeOf`.
4. Jelaskan perbedaan `f32` dan `f64`.
5. Jelaskan mengapa `const value = 1.25` tidak otomatis bertipe `f64`.

## Level 2 — Literal dan representation

6. Tulis nilai `0.5`, `0.25`, dan `0.125` sebagai pecahan pangkat dua.
7. Jelaskan mengapa `0.1` tidak memiliki representasi biner berhingga.
8. Tulis `6.0` menggunakan hexadecimal float literal.
9. Buat contoh notasi scientific dengan `e`.
10. Jelaskan perbedaan exponent `e` dan `p`.

## Level 3 — Precision

11. Bandingkan precision `f32` dan `f64`.
12. Jelaskan mengapa penambahan angka kecil ke angka besar dapat tidak mengubah nilai.
13. Buat program penjumlahan `0.1` sebanyak sepuluh kali.
14. Jelaskan perbedaan precision dan range.
15. Pilih tipe float untuk data simulasi yang membutuhkan sekitar 7 digit signifikan.

## Level 4 — Special values

16. Buat positive infinity menggunakan standard library.
17. Buat negative infinity.
18. Buat NaN.
19. Jelaskan mengapa `NaN == NaN` bernilai false.
20. Buat positive zero dan negative zero.
21. Gunakan `@bitCast` untuk membandingkan bit pattern kedua zero `f32`.

## Level 5 — Operations dan rounding

22. Buat program aritmetika dasar dengan `f64`.
23. Jelaskan mengapa float equality perlu hati-hati.
24. Hitung `@trunc`, `@floor`, `@ceil`, dan `@round` untuk `2.5` dan `-2.5`.
25. Jelaskan perbedaan `@rem` dan `@mod`.
26. Buat fungsi untuk membandingkan dua float dengan absolute tolerance.

## Level 6 — Conversions

27. Konversi `f64` ke `f32` dengan `@floatCast`.
28. Konversi `u32` ke `f64` menggunakan `@floatFromInt`.
29. Konversi `-12.75` ke `i32` menggunakan `@trunc`.
30. Konversi `-12.75` ke `i32` menggunakan `@round`.
31. Gunakan `@bitCast` untuk membaca bit pattern `f32` sebagai `u32`.

## Level 7 — Float mode dan analisis

32. Jelaskan perbedaan `.strict` dan `.optimized`.
33. Mengapa optimized mode dapat mengubah hasil `a + b + c`?
34. Jelaskan risiko mengabaikan NaN dan infinity.
35. Tentukan apakah data nominal uang lebih cocok disimpan sebagai `f64` atau integer berskala. Jelaskan alasan.

## Challenge — Numerical Report

Buat program yang:

- menerima beberapa nilai `f64` yang telah ditentukan dalam source;
- menghitung total dan rata-rata;
- menghitung nilai minimum dan maksimum;
- menolak atau melaporkan NaN dan infinity sesuai kebijakan yang kamu pilih;
- membandingkan hasil rata-rata dengan nilai expected menggunakan tolerance;
- menuliskan alasan pemilihan tolerance.

Sertakan test untuk nilai normal, nilai dekat nol, nilai negatif, dan nilai dengan magnitudo besar.
