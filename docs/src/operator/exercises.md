# Operator Exercises

[← Kembali ke Operator](index.md)

Kerjakan latihan dengan memprediksi hasil terlebih dahulu, lalu validasi dengan compiler Zig. Untuk setiap operasi integer, perhatikan tipe operand dan kemungkinan overflow.

## Level 1 — Aritmetika

1. Hitung hasil `10 + 5`, `10 - 5`, `10 * 5`, dan pembagian integer `10 / 5`.
2. Buat operasi aritmetika menggunakan `i8` dan `u8`.
3. Jelaskan mengapa pengurangan unsigned dapat overflow.
4. Buat operasi float menggunakan `f64`.

## Level 2 — Pembagian

5. Bandingkan `@divTrunc(-10, 3)`, `@divFloor(-10, 3)`, dan `@divCeil(-10, 3)`.
6. Gunakan `@divExact` pada dua nilai yang hasil baginya eksak.
7. Buat fungsi pembagian yang menangani denominator nol.
8. Jelaskan batasan `/` pada signed integer runtime.

## Level 3 — Remainder dan overflow

9. Bandingkan `@rem(-10, 3)` dan `@mod(-10, 3)`.
10. Buat overflow `u8` menggunakan `+` dan periksa perilaku pada build dengan safety.
11. Perbaiki contoh tersebut menggunakan `+%` dan `+|`.
12. Gunakan `@addWithOverflow` dan periksa bit overflow.

## Level 4 — Logika

13. Gunakan `and`, `or`, dan `!` pada kondisi boolean.
14. Buat guard optional menggunakan short-circuit.
15. Buat guard pembagi nol dengan `and`.
16. Jelaskan mengapa integer tidak otomatis dianggap boolean.

## Level 5 — Bitwise dan shift

17. Lakukan AND, OR, XOR, dan NOT pada dua nilai `u8`.
18. Buat tiga bit flag, set flag dengan `|=`, dan periksa dengan `&`.
19. Hapus satu flag menggunakan mask.
20. Geser nilai `u8` ke kiri dan kanan dengan shift amount `u3`.
21. Bandingkan `<<`, `<<|`, `@shlExact`, dan `@shlWithOverflow`.

## Level 6 — Special expressions

22. Gabungkan dua array dengan `++`.
23. Buat pola berulang menggunakan concatenation compile-time.
24. Unwrap optional dengan `.?`, lalu bandingkan dengan `orelse`.
25. Buat fungsi yang meneruskan error menggunakan `try`.
26. Tangani error menggunakan `catch |err|`.
27. Gabungkan dua error set menggunakan `||`.

## Level 7 — Kombinasi

28. Buat kalkulasi indeks siklik untuk rentang positif dengan `@mod`.
29. Buat parser bilangan yang mengembalikan error union.
30. Buat permission byte menggunakan bit flags.

## Challenge — Kalkulator integer

Buat program yang:

- menerima dua nilai integer;
- menerima operasi tambah, kurang, kali, dan bagi;
- menggunakan `@divTrunc` untuk pembagian integer bertanda;
- menangani pembagian nol;
- menentukan kebijakan overflow secara eksplisit;
- membedakan error input dan error perhitungan;
- menampilkan hasil atau pesan error.

Tuliskan alasan pemilihan tipe integer dan kebijakan overflow pada komentar singkat.
