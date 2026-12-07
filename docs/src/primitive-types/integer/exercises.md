# Integer Exercises

[← Kembali ke Integer](index.md)

Kerjakan latihan ini menggunakan Zig Master. Buat file `.zig` terpisah untuk setiap latihan atau kelompok latihan.

## Level 1 — Dasar

1. Deklarasikan satu variabel `u8` bernilai `200` dan tampilkan tipenya menggunakan `@TypeOf`.
2. Deklarasikan satu variabel `i16` bernilai `-1200`.
3. Tulis nilai desimal `42` dalam binary, octal, dan hexadecimal.
4. Jelaskan mengapa `const value = 1` dan `var value = 1` tidak selalu memiliki perilaku tipe yang sama.
5. Hitung rentang `u5` dan `i5` menggunakan rumus.

## Level 2 — Signedness dan rentang

6. Pilih tipe untuk menyimpan temperatur yang dapat berada dari `-40` sampai `150`.
7. Pilih tipe fixed-width untuk menyimpan ukuran file yang maksimum secara spesifik tidak lebih dari `4.000.000.000`.
8. Jelaskan mengapa `i8` memiliki minimum `-128` tetapi maksimum `127`.
9. Tulis program yang mencetak min dan max `i16` menggunakan `std.math`.
10. Jelaskan mengapa `usize` tidak cocok untuk format file yang mewajibkan lebar tepat 64-bit.

## Level 3 — Operasi dan overflow

11. Buat contoh penjumlahan dan pengurangan menggunakan `u16`.
12. Apa yang terjadi ketika `u8` bernilai `255` ditambah `1` menggunakan `+`?
13. Ubah contoh nomor 12 menjadi wrapping addition.
14. Ubah contoh nomor 12 menjadi saturating addition.
15. Bandingkan hasil `u8(200) *% 2` dan `u8(200) *| 2`.
16. Jelaskan bahaya menegasikan nilai minimum signed.

## Level 4 — Division dan remainder

17. Hitung `@divTrunc(-7, 3)`.
18. Hitung `@divFloor(-7, 3)`.
19. Hitung `@divCeil(-7, 3)`.
20. Bandingkan `@rem(-5, 3)` dengan `@mod(-5, 3)`.
21. Buat contoh pembagian exact menggunakan `@divExact`.

## Level 5 — Conversion

22. Konversi `u16` bernilai `200` ke `u8` dengan `@intCast`.
23. Jelaskan mengapa mengonversi `u16` bernilai `300` ke `u8` dengan `@intCast` tidak valid.
24. Gunakan `@truncate` untuk mengambil byte paling rendah dari `0xABCD`.
25. Gunakan `@bitCast` untuk menafsirkan pola `u8` `255` sebagai `i8`.

## Level 6 — Bit operations

26. Terapkan AND, OR, dan XOR pada `0b1100` dan `0b1010`.
27. Buat bit mask untuk flag 0, 1, dan 2.
28. Gunakan `@popCount` untuk menghitung jumlah bit satu.
29. Gunakan `@clz` dan `@ctz` pada nilai `u8` `0b0010_1100`.
30. Jelaskan perbedaan logical right shift dan arithmetic right shift.

## Level 7 — Analisis

31. Rancang fungsi yang menambahkan dua `u8` dan melaporkan apakah overflow terjadi dengan `@addWithOverflow`.
32. Tentukan tipe integer yang tepat untuk nomor item, suhu, ukuran array, dan timestamp.
33. Jelaskan kapan `@truncate` lebih tepat daripada `@intCast`.
34. Jelaskan mengapa wrapping arithmetic tidak selalu berarti program lebih aman.
35. Rancang kumpulan test untuk menguji batas minimum dan maksimum satu tipe integer.

---

## Challenge: Safe Counter

Buat fungsi penghitung dengan ketentuan:

- tipe counter `u16`;
- fungsi `increment` menerima pointer ke counter;
- fungsi harus mencegah overflow;
- jika nilai sudah maksimum, fungsi tidak boleh menambah nilai;
- tulis test untuk nilai normal, nol, dan maksimum.

Tentukan sendiri apakah kebijakan yang dipilih lebih tepat disebut saturating atau checked update. Jelaskan alasanmu.
