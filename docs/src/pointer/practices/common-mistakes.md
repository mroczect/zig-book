# Kesalahan Umum Pointer

[← Kembali ke Practices](index.md)

## 1. Mengira `*T` dapat bernilai null

`*T` adalah pointer non-null. Gunakan `?*T` jika nilai pointer boleh tidak ada.

## 2. Menyamakan `*T`, `[*]T`, dan `[]T`

- `*T`: satu item;
- `[*]T`: many-item pointer tanpa panjang;
- `[]T`: slice yang membawa panjang.

Pilih tipe berdasarkan kontrak data.

## 3. Menganggap `const p: *T` membuat child read-only

`const` pada binding pointer tidak membuat child immutable. Gunakan `*const T` untuk membatasi mutasi melalui pointer.

## 4. Menggunakan `->` seperti C

Zig menggunakan dot untuk akses field melalui pointer struct: `pointer.field`.

## 5. Mengindeks `[*]T` tanpa memeriksa panjang

Many-item pointer tidak menyimpan batas. Pastikan rentang valid atau ubah menjadi slice dengan panjang yang benar.

## 6. Menggeser `.ptr` slice secara langsung

Mengubah pointer tanpa memperbarui panjang membuat slice tidak lagi merepresentasikan rentang yang dimaksud. Gunakan slicing.

## 7. Menganggap `volatile` menyelesaikan data race

`volatile` bukan atomic dan bukan primitive sinkronisasi thread.

## 8. Menggunakan `@constCast` untuk menulis ke string literal

String literal immutable. Menghapus qualifier tidak menjadikan storage writable.

## 9. Menganggap `@alignCast` memperbaiki alamat

`@alignCast` menyatakan jaminan alignment. Ia tidak memindahkan data ke alamat yang aligned.

## 10. Membuat pointer dari integer sembarang

Alamat numerik tidak otomatis menunjuk memori yang valid.

## 11. Mengabaikan sentinel

`[*:0]T` mensyaratkan sentinel nol. Jangan membuat tipe sentinel dari data yang tidak memenuhi kontraknya.

## 12. Menyimpan pointer setelah free

Setelah objek dibebaskan, seluruh alias yang mengarah ke objek tersebut tidak boleh digunakan lagi.
