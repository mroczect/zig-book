# Boolean Exercises

Kerjakan latihan berikut dengan Zig Master. Usahakan menulis kode sendiri sebelum membuka catatan.

## Level 1 — Fundamentals

1. Deklarasikan variabel `is_ready` bertipe `bool` dengan nilai `true`.
2. Deklarasikan `has_error` dengan nilai `false` tanpa menuliskan tipe eksplisit.
3. Periksa tipe `true` menggunakan `@TypeOf` dan `@typeName`.
4. Buat ekspresi yang menghasilkan `true` ketika `age` minimal 18.
5. Jelaskan perbedaan `true` dengan string literal `"true"`.

## Level 2 — Operators

6. Buat truth table untuk `and`.
7. Buat truth table untuk `or`.
8. Gunakan `!` untuk membalik sebuah boolean.
9. Buat kondisi yang benar jika pengguna login dan memiliki izin.
10. Buat kondisi yang benar jika pengguna admin atau pemilik resource.
11. Jelaskan perbedaan `a == b` dan `a and b`.
12. Mengapa `true > false` tidak valid?

## Level 3 — Short-circuit

13. Buat fungsi yang mencetak pesan ketika dipanggil, lalu gunakan sebagai operand kanan `false and function()`.
14. Ulangi dengan `true or function()`.
15. Jelaskan mengapa fungsi di operand kanan tidak selalu dipanggil.
16. Rancang kondisi yang memeriksa syarat awal sebelum operasi berikutnya dilakukan.

## Level 4 — Control Flow

17. Buat program `if` yang mencetak `Adult` atau `Minor`.
18. Gunakan `if` expression untuk menentukan biaya berdasarkan status member.
19. Buat loop `while` yang berhenti ketika flag `running` menjadi `false`.
20. Jelaskan mengapa `if (count)` tidak valid jika `count` bertipe integer.

## Level 5 — Conversion and Collections

21. Ubah `true` menjadi `u1` menggunakan `@intFromBool`.
22. Ubah integer menjadi boolean dengan aturan `value != 0`.
23. Validasi input integer agar hanya menerima `0` atau `1` sebagai flag.
24. Buat array berisi lima boolean dan hitung jumlah nilai `true`.
25. Buat `@Vector(4, bool)` dan balik semua elemennya dengan `!`.

## Level 6 — Design and Testing

26. Buat fungsi `canLogin` yang menerima dua boolean dan mengembalikan hasil AND.
27. Tulis test untuk semua empat kombinasi dua input boolean.
28. Rancang tipe `enum` untuk status koneksi yang memiliki lebih dari dua keadaan.
29. Buat `bitpack struct(u8)` dengan empat field boolean dan empat bit cadangan.
30. Jelaskan kapan boolean lebih tepat daripada enum dan sebaliknya.

## Challenge — Access Policy

Buat fungsi berikut:

```zig
fn canAccess(
    is_authenticated: bool,
    has_permission: bool,
    account_active: bool,
    is_admin: bool,
) bool
```

Aturan:

- Admin dapat mengakses selama akun aktif.
- Pengguna biasa harus terautentikasi, memiliki izin, dan akun aktif.
- Buat test untuk kombinasi admin, pengguna biasa, akun nonaktif, dan izin yang tidak ada.
- Jelaskan mengapa tanda kurung membantu memperjelas logika kondisi.
