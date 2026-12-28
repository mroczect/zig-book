# Kesalahan Umum Operator

[← Kembali ke Practices](index.md)

## 1. Mengira `/` integer harus selalu menghasilkan bilangan bulat eksak

`10 / 3` dapat digunakan untuk operand unsigned atau signed positif yang diketahui saat comptime. Untuk signed integer runtime atau operand negatif, gunakan builtin pembagian eksplisit.

## 2. Menggunakan operator pembagian yang salah

`@divTrunc`, `@divFloor`, `@divCeil`, dan `@divExact` memiliki aturan pembulatan yang berbeda. Hasil negatif adalah kasus yang wajib diuji.

## 3. Menganggap `@rem` sama dengan `@mod`

Untuk operand negatif, hasilnya dapat berbeda. Jangan mengganti satu dengan yang lain tanpa memeriksa makna algoritma.

## 4. Mengandalkan overflow ReleaseFast menjadi wrapping

Overflow pada operasi integer biasa adalah Illegal Behavior. Gunakan operator wrapping jika wrap-around memang dikehendaki.

## 5. Menukar `and` dengan `&`

`and` adalah logical operator untuk bool scalar. `&` adalah bitwise operator.

## 6. Mengira `~` sama dengan `!`

`~` membalik bit integer. `!` membalik nilai boolean; pada vector bool, `!` berlaku element-wise.

## 7. Menggunakan shift amount dengan tipe yang salah

Untuk operand `u8`, shift amount runtime yang sesuai bertipe `u3`; untuk `u32`, `u5`.

## 8. Mencampur operator bitwise tanpa tanda kurung

Zig memiliki partial precedence. Beri tanda kurung pada kombinasi shift, AND, OR, XOR, atau operator dengan prioritas ambigu.

## 9. Menganggap bool dapat diurutkan

`bool` mendukung equality dan inequality, bukan ordering scalar seperti `<`.

## 10. Membandingkan float hasil komputasi dengan equality tanpa analisis

Representasi floating-point dapat membuat nilai yang tampak sama secara desimal memiliki bit pattern berbeda.

## 11. Menggunakan `catch unreachable` secara sembarangan

Jika error terjadi, program memasuki `unreachable`. Jangan menggunakannya sebagai pengganti error handling.

## 12. Mengira `++` bisa menggabungkan slice runtime

`++` memerlukan panjang operand yang diketahui saat compile time. Gunakan alokasi dan operasi salin untuk slice runtime.

## 13. Menganggap `**` pasti tersedia di Zig Master

Jangan mengandalkan operator repeat dari contoh dokumentasi versi lama tanpa memeriksa versi compiler target. Materi Master di chapter ini tidak menganggap `**` sebagai operator aktif.
