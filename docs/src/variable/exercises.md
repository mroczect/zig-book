# Variable Exercises

Kerjakan latihan menggunakan Zig Master. Jangan langsung membuka contoh jika belum mencoba sendiri.

## Level 1 — Deklarasi dasar

1. Deklarasikan `const` bertipe `u8` dengan nilai `25`.
2. Deklarasikan `var` bertipe `u32` dengan nilai awal `0`.
3. Cetak kedua nilai menggunakan `std.debug.print`.
4. Jelaskan bagian-bagian dari `const age: u8 = 19;`.
5. Ubah deklarasi dengan tipe eksplisit menjadi bentuk yang menggunakan type inference jika memungkinkan.

## Level 2 — `const` dan `var`

6. Buat sebuah `const` dan coba jelaskan mengapa assignment ulang tidak valid.
7. Buat sebuah `var`, ubah nilainya dua kali, lalu cetak nilai akhirnya.
8. Perbaiki `var name = "Zig"` jika binding tidak pernah dimutasi.
9. Jelaskan mengapa `var count = 1` membutuhkan tipe konkret.
10. Buat dua deklarasi dengan nama berbeda untuk configuration dan runtime state.

## Level 3 — Initialization dan type inference

11. Buat variable yang nilainya berasal dari function return.
12. Periksa tipe variable menggunakan `@TypeOf` dan `@typeName`.
13. Jelaskan perbedaan nilai compile-time-known dan runtime-known.
14. Buat `var` bertipe `u16` yang diinisialisasi menggunakan `@as`.
15. Buat contoh `undefined` yang aman karena ditulis sebelum dibaca. Jelaskan urutan assignment-nya.

## Level 4 — Scope

16. Buat dua local variable di dalam function dan satu variable di file scope.
17. Buat block `{}` dengan satu local variable. Tunjukkan bahwa namanya tidak tersedia setelah block.
18. Buat namespace-level `var` yang dipakai oleh dua function.
19. Buat `struct` dengan satu field dan satu namespace-level variable. Jelaskan perbedaannya.
20. Buat function dengan namespace lokal yang menyimpan counter persisten.

## Level 5 — Comptime

21. Buat `const` dengan nilai literal dan jelaskan mengapa ia compile-time-known.
22. Buat `const` yang initializer-nya berasal dari function runtime. Jelaskan mengapa `const` tidak otomatis memaksa compile-time.
23. Buat `comptime var` yang bertambah dua kali.
24. Buat `comptime` block yang memeriksa nilai dengan `@compileError`.
25. Buat tabel perbandingan `const`, `var`, dan `comptime var`.

## Level 6 — Advanced

26. Jelaskan perbedaan `pub`, `export`, dan `extern`.
27. Buat contoh deklarasi `extern var` yang menggunakan tipe C ABI.
28. Jelaskan kapan `threadlocal var` relevan.
29. Buat destructuring assignment dari tuple ke dua variable yang sudah dideklarasikan.
30. Jelaskan mengapa pointer ke local variable tidak boleh digunakan setelah function selesai.

## Challenge — State Tracker

Buat program kecil dengan ketentuan:

- `const app_name` menyimpan nama aplikasi;
- `var total_requests` menyimpan jumlah request;
- function `recordRequest` menambah total request;
- function `getRequestCount` mengembalikan jumlah saat ini;
- gunakan namespace-level variable hanya untuk state yang memang perlu dibagikan;
- tambahkan unit test untuk menguji kenaikan counter;
- jelaskan mengapa setiap binding menggunakan `const` atau `var`.
