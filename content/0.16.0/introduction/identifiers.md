---
title: Identifiers
desc: Aturan penamaan di Zig
zig-version: 0.16.0
---

# Identifiers di Zig

Identifiers adalah nama yang kamu berikan untuk variabel, fungsi, tipe data, dan elemen lain dalam kode. Di Zig, ada aturan yang cukup sederhana namun ketat, agar kode tetap mudah dibaca dan dipahami.

---

## Aturan Dasar

1. **Harus dimulai** dengan huruf alfabet (`A-Z`, `a-z`) atau underscore (`_`).
2. **Setelah karakter pertama**, boleh diikuti huruf, angka (`0-9`), atau underscore.
3. **Tidak boleh** menggunakan spasi atau tanda hubung (`-`).
4. **Tidak boleh** menggunakan kata kunci (keyword) Zig.

Contoh yang benar:

```zig
const _myName = "Riduwan";
var myName = "Riduwan";
var MyName = "Riduwan";
var nilai_1 = 100;
```

Contoh yang salah:

```zig
// ❌ Tidak boleh dimulai dengan angka
const 9Siswa = true;

// ❌ Tidak boleh memakai tanda hubung
const my-name = true;

// ❌ Tidak boleh hanya angka atau format aneh
const 0xoe0 = true;

// ❌ Tidak boleh memakai spasi
const nama lengkap = true;
```

---

## String Identifier (Nama dengan Karakter Spesial)

Ada kalanya kamu butuh nama yang tidak memenuhi aturan di atas—misalnya saat menghubungkan dengan pustaka eksternal atau membuat nama yang lebih ekspresif. Zig menyediakan sintaks `@"..."` untuk kasus ini.

```zig
const @"identifier with spaces in it" = 0xff;
const @"1SmallStep4Man" = 112358;

const c = @import("std").c;
pub extern "c" fn @"error"() void;
pub extern "c" fn @"fstat$INODE64"(fd: c.fd_t, buf: *c.Stat) c_int;

const Color = enum {
    red,
    @"really red",
};
const color: Color = .@"really red";
```

Dengan `@"..."`, hampir semua karakter bisa dipakai sebagai bagian dari identifier, asalkan tidak bentrok dengan keyword yang sudah dipesan.

---

## Kata Kunci (Keyword)

Zig memiliki daftar kata kunci yang tidak boleh dipakai sebagai identifier. Berikut ringkasannya:

| Keyword       | Fungsi singkat                                |
| ------------- | --------------------------------------------- |
| `addrspace`   | Menentukan ruang alamat pointer               |
| `align`       | Menentukan alignment pointer atau deklarasi   |
| `allowzero`   | Mengizinkan pointer bernilai nol              |
| `and`         | Operator logika AND                           |
| `anyframe`    | Tipe untuk frame fungsi async                 |
| `anytype`     | Parameter fungsi dengan tipe yang diinferensi |
| `asm`         | Ekspresi inline assembly                      |
| `break`       | Keluar dari blok atau loop                    |
| `callconv`    | Menentukan calling convention                 |
| `catch`       | Menangani error                               |
| `comptime`    | Eksekusi pada waktu kompilasi                 |
| `const`       | Deklarasi variabel yang tidak bisa diubah     |
| `continue`    | Lompat ke awal loop                           |
| `defer`       | Eksekusi saat meninggalkan blok               |
| `else`        | Cabang alternatif untuk if/switch/loop        |
| `enum`        | Mendefinisikan tipe enum                      |
| `errdefer`    | `defer` khusus saat terjadi error             |
| `error`       | Mendefinisikan tipe error                     |
| `export`      | Membuat simbol terlihat eksternal             |
| `extern`      | Deklarasi fungsi/variabel eksternal           |
| `fn`          | Mendeklarasikan fungsi                        |
| `for`         | Loop untuk slice, array, atau tuple           |
| `if`          | Ekspresi kondisional                          |
| `inline`      | Unroll loop atau inline function              |
| `linksection` | Menentukan section pada objek file            |
| `noalias`     | Menandai pointer tidak alias                  |
| `noinline`    | Mencegah fungsi di-inline                     |
| `nosuspend`   | Menandai scope tanpa suspension point         |
| `opaque`      | Tipe opaque                                   |
| `or`          | Operator logika OR                            |
| `orelse`      | Menangani nilai null                          |
| `packed`      | Layout struct packed                          |
| `pub`         | Membuat deklarasi dapat diakses lintas file   |
| `resume`      | Melanjutkan eksekusi frame fungsi             |
| `return`      | Keluar dari fungsi dengan nilai               |
| `struct`      | Mendefinisikan struct                         |
| `suspend`     | Menangguhkan kontrol alur                     |
| `switch`      | Ekspresi percabangan                          |
| `test`        | Blok pengujian                                |
| `threadlocal` | Variabel thread-local                         |
| `try`         | Evaluasi error union                          |
| `union`       | Mendefinisikan union                          |
| `unreachable` | Menandai kode yang tidak akan dieksekusi      |
| `var`         | Deklarasi variabel yang bisa diubah           |
| `volatile`    | Menandai load/store dengan side effect        |
| `while`       | Loop dengan kondisi                           |

> Untuk daftar lengkap beserta deskripsi mendetail, lihat [Keyword Reference](https://ziglang.org/documentation/0.16.0/#Keyword-Reference).

---

## Kesimpulan

Dengan mengikuti aturan identifier ini, kamu bisa menulis kode Zig yang konsisten dan mudah dipahami oleh orang lain (maupun dirimu sendiri di masa depan). Jika butuh nama yang melanggar aturan, ingat ada jalan keluar lewat `@"..."`.

> **Zig Zen:** _Favor reading code over writing code._ Artinya, usahakan kode yang kamu tulis mudah dibaca, bukan hanya sekadar berfungsi.
