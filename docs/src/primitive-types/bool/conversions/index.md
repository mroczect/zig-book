# Boolean Conversions

Bagian ini membahas konversi eksplisit antara boolean dan integer.

## Daftar Materi

- [Boolean to Integer: `@intFromBool`](bool-to-int.md)
- [Integer to Boolean](int-to-bool.md)

## Aturan Penting

Zig tidak memperlakukan `bool` sebagai integer secara otomatis.

- Gunakan `@intFromBool(value)` untuk mengubah `bool` menjadi `u1`.
- Gunakan perbandingan seperti `value != 0` untuk membentuk boolean dari integer.
- Jangan menganggap `bool` dan `u1` adalah tipe yang sama.
