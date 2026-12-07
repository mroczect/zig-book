# Common Integer Mistakes

[← Kembali ke Integer](../index.md)

Kesalahan yang sering muncul ketika baru mempelajari integer Zig.

## 1. Menganggap `u8` dapat menyimpan 256

Salah:

```zig
const value: u8 = 256;
```

Benar: pilih tipe yang rentangnya cukup, misalnya `u16`.

## 2. Mengira signed dan unsigned berbeda ukuran untuk lebar yang sama

`i8` dan `u8` sama-sama 8 bit. Yang berbeda adalah rentang nilai yang direpresentasikan.

## 3. Menggunakan `var value = 1` untuk runtime counter

Tentukan tipe runtime:

```zig
var value: u32 = 1;
```

## 4. Mengira overflow otomatis wrapping

Operasi `+` biasa bukan wrapping. Gunakan `+%` jika wrapping memang diperlukan.

## 5. Menggunakan `@intCast` untuk membuang bit

`@intCast` mempertahankan nilai numerik dan memerlukan nilai muat. Gunakan `@truncate` jika pemotongan bit adalah maksud operasi.

## 6. Menggunakan `@bitCast` untuk konversi numerik biasa

`@bitCast` menafsirkan ulang pola bit dan mensyaratkan ukuran sumber/tujuan sama. Ia bukan pengganti `@intCast`.

## 7. Mengabaikan nilai minimum signed

Untuk `i8`, `-128` tidak dapat dinegasikan menjadi `128` dalam `i8`.

## 8. Menganggap `%` dan `@mod` selalu sama

Pada nilai positif, hasil dapat terlihat sama. Pada pembilang negatif, `@rem` dan `@mod` dapat berbeda.

## 9. Menganggap `usize` selalu 64-bit

`usize` bergantung pada target.

## 10. Menganggap tipe `u24` pasti menggunakan tepat 3 byte ketika disimpan

Bit width dan storage size adalah konsep berbeda. Gunakan `@bitSizeOf` dan `@sizeOf` untuk memeriksanya.

## 11. Mengabaikan flag dari `@addWithOverflow`

Jika menggunakan checked-arithmetic builtin, selalu periksa elemen flag overflow.

## 12. Membandingkan integer campuran tanpa memahami coercion

Perjelas tipe operand atau konversi terlebih dahulu ketika aturan peer type resolution tidak langsung jelas.
