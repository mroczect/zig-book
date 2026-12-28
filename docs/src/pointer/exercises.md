# Pointer Exercises

[← Kembali ke Pointer](index.md)

Kerjakan latihan secara bertahap. Untuk setiap program, pastikan tipe pointer yang dipilih sesuai dengan jumlah elemen, mutabilitas, dan lifetime data.

## Level 1 — Konsep dasar

1. Jelaskan perbedaan nilai variabel, alamat variabel, dan pointer.
2. Deklarasikan `var value: i32 = 5`, ambil alamatnya, lalu baca nilainya melalui dereference.
3. Ubah nilai variabel melalui `pointer.*`.
4. Buat fungsi `increment` yang menerima `*i32`.
5. Jelaskan mengapa `const pointer: *i32` masih dapat mengubah child.

## Level 2 — Tipe pointer

6. Jelaskan perbedaan `*i32`, `*const i32`, `*[4]i32`, `[*]i32`, dan `[]i32`.
7. Buat pointer ke array berisi empat elemen.
8. Buat many-item pointer dari slice.
9. Jelaskan kapan `?*T` lebih tepat daripada `*T`.
10. Nyatakan sebuah string C dengan sentinel nol.

## Level 3 — Optional dan sentinel

11. Buat fungsi pencarian yang mengembalikan `?*const u8`.
12. Akses hasil pencarian menggunakan `if (result) |pointer|`.
13. Ubah hasil optional menjadi nilai dengan `orelse`.
14. Jelaskan risiko menggunakan `.?` tanpa jaminan non-null.
15. Ubah sentinel pointer menjadi sentinel slice dan baca `.len`.

## Level 4 — Operasi pointer

16. Index elemen ke-2 dari many-item pointer.
17. Geser many-item pointer dua elemen, kemudian baca elemen yang ditunjuk.
18. Buat slice dari pointer dan panjang yang diberikan terpisah.
19. Hitung jarak dua pointer yang menunjuk elemen dalam array yang sama.
20. Jelaskan mengapa mengubah `.ptr` tanpa `.len` dapat merusak makna slice.

## Level 5 — Alignment dan casting

21. Cetak nilai `@alignOf(u32)`.
22. Jelaskan perbedaan `@ptrCast` dan `@bitCast`.
23. Buat contoh konversi `*u32` ke `*anyopaque` dan kembali dengan alignment yang benar.
24. Jelaskan kapan `@constCast` aman dan kapan tidak.
25. Jelaskan mengapa `@ptrFromInt` tidak membuktikan alamat valid.

## Level 6 — Safety

26. Identifikasi masalah pada fungsi yang mengembalikan alamat variabel lokal.
27. Buat contoh alokasi dengan allocator dan pastikan objek dibebaskan tepat sekali.
28. Temukan risiko out-of-bounds ketika mengakses `[*]T`.
29. Jelaskan perbedaan `volatile` dan atomic.
30. Buat checklist validitas pointer sebelum dereference.

## Challenge — Buffer dinamis

Buat fungsi yang:

- menerima `std.mem.Allocator`;
- mengalokasikan buffer `u8` dengan panjang yang diberikan;
- mengisi setiap elemen melalui slice atau pointer;
- menghitung jumlah byte;
- membebaskan buffer pada semua jalur keluar;
- tidak mengembalikan pointer yang lifetime-nya sudah berakhir.

Tuliskan juga kontrak ownership dan lifetime fungsi tersebut.
