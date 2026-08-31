---
title: Testing di Zig
desc: Memahami cara menulis dan menjalankan test di Zig, dari deklarasi test, skip, deteksi kebocoran memori, hingga namespace std.testing
zig-version: 0.16.0
---

# Testing di Zig

Testing di Zig dilakukan dengan mendeklarasikan blok `test` di dalam file sumber. Kode di dalam blok test dapat memverifikasi perilaku yang diharapkan. Test dijalankan menggunakan perintah `zig test` yang secara otomatis membangun dan menjalankan executable dengan default test runner dari Zig Standard Library.

**Ringkasan Cepat:**

- `zig test` digunakan untuk menjalankan test.
- Test dideklarasikan dengan keyword `test`.
- Nama test dapat berupa string literal atau identifier (doctest).
- `std.testing.expect` dan `std.testing.expectEqual` memverifikasi kondisi.
- Test dapat di-skip dengan `error.SkipZigTest` atau filter `--test-filter`.
- Alokasi memori dapat diperiksa dengan `std.testing.allocator`.
- Gunakan `@import("builtin").is_test` untuk mendeteksi test build.

---

## Prinsip Dasar Testing di Zig

Test declarations mirip dengan fungsi: memiliki blok kode dan tipe pengembalian implisit _Error Union_ `anyerror!void`. Ketika file sumber tidak dibangun dengan `zig test`, deklarasi test dihilangkan dari build.

Contoh sederhana:

```zig
const std = @import("std");

test "expect addOne adds one to 41" {
    // Fungsi expect memverifikasi argumennya true.
    try std.testing.expect(addOne(41) == 42);

    // Lebih baik gunakan expectEqual untuk pesan error yang lebih jelas.
    try std.testing.expectEqual(42, addOne(41));
}

test addOne {
    // Nama test dapat berupa identifier (doctest).
    try std.testing.expectEqual(42, addOne(41));
}

/// Menambahkan satu ke angka yang diberikan.
fn addOne(number: i32) i32 {
    return number + 1;
}
```

Untuk menjalankan test:

```zigonsole
$ zig test testing_introduction.zig
1/2 testing_introduction.test.expect addOne adds one to 41...OK
2/2 testing_introduction.decltest.addOne...OK
All 2 tests passed.
```

> **Catatan:** Output di atas ditulis ke **standard error** oleh default test runner. Baris yang menunjukkan test yang sedang berjalan akan dihapus ketika test berhasil.

---

## Test Declarations

Test declarations berisi keyword `test`, diikuti dengan nama opsional berupa string literal atau identifier, lalu blok kode berisi kode Zig valid yang diizinkan dalam fungsi.

Ciri-ciri test declaration:

- Nama test dapat berupa string literal atau identifier.
- Test tanpa nama selalu berjalan selama test build dan dikecualikan dari skip.
- Test declarations dapat ditulis di file yang sama atau terpisah dari kode yang diuji.
- Karena test adalah deklarasi _top-level_, urutannya tidak penting.

> **Catatan:** Tipe pengembalian test tidak dapat diubah; selalu `anyerror!void`.

> **Lihat juga:** Lihat bagian _Doctests_ untuk penjelasan test bernama identifier.

---

## Doctests

Test declarations yang diberi nama menggunakan identifier disebut **doctest**. Identifier harus merujuk ke deklarasi lain yang berada dalam scope. Sebuah doctest, seperti doc comment, berfungsi sebagai dokumentasi untuk deklarasi terkait dan akan muncul di dokumentasi yang dihasilkan.

Contoh doctest untuk fungsi `addOne`:

```zig
const std = @import("std");

/// Fungsi ``addOne`` menambahkan satu ke angka yang diberikan.
fn addOne(number: i32) i32 {
    return number + 1;
}

test addOne {
    try std.testing.expectEqual(42, addOne(41));
}
```

> **Catatan:** Doctest yang efektif harus mandiri dan fokus pada deklarasi yang diuji, menjawab pertanyaan pengguna baru tentang antarmuka atau penggunaan yang dimaksudkan.

---

## Test Failure

Default test runner memeriksa error yang dikembalikan dari sebuah test. Jika test mengembalikan error, test dianggap gagal dan _error return trace_ dicetak ke standard error. Jumlah total kegagalan dilaporkan setelah semua test selesai.

Contoh test yang gagal:

```zig
const std = @import("std");

test "expect this to fail" {
    try std.testing.expect(false);
}

test "expect this to succeed" {
    try std.testing.expect(true);
}
```

Output ketika dijalankan:

```zigonsole
$ zig test testing_failure.zig
1/2 testing_failure.test.expect this to fail...FAIL (TestUnexpectedResult)
/home/andy/src/zig/lib/std/testing.zig:615:14: 0x1234e39 in expect (std.zig)
    if (!ok) return error.TestUnexpectedResult;
             ^
/home/andy/src/zig/doc/langref/testing_failure.zig:4:5: 0x1234f2e in test.expect this to fail (testing_failure.zig)
    try std.testing.expect(false);
    ^
2/2 testing_failure.test.expect this to succeed...OK
1 passed; 0 skipped; 1 failed.
error: the following test command failed with exit code 1:
/home/andy/src/zig/.zig-cache/o/8b3fa8da11c9a50847bac61c047fa567/test --seed=0xf0359694
```

---

## Skip Tests

Ada dua cara untuk melewatkan test:

1. Menggunakan parameter baris perintah `--test-filter [text]` untuk hanya menyertakan test yang namanya mengandung teks filter. Test tanpa nama tetap dijalankan walaupun filter diberikan.
2. Membuat test mengembalikan error `error.SkipZigTest`; default test runner menganggap test tersebut _skipped_. Jumlah test yang dilewati dilaporkan setelah semua test.

Contoh skip menggunakan `error.SkipZigTest`:

```zig
test "this will be skipped" {
    return error.SkipZigTest;
}
```

Output:

```zigonsole
$ zig test testing_skip.zig
1/1 testing_skip.test.this will be skipped...SKIP
0 passed; 1 skipped; 0 failed.
```

---

## Report Memory Leaks

Ketika kode mengalokasikan memori menggunakan alokator testing `std.testing.allocator`, default test runner akan melaporkan kebocoran memori yang terdeteksi.

Contoh kebocoran:

```zig
const std = @import("std");

test "detect leak" {
    const gpa = std.testing.allocator;
    var list: std.ArrayList(u21) = .empty;
    // missing `defer list.deinit(gpa);`
    try list.append(gpa, '☔');

    try std.testing.expectEqual(1, list.items.len);
}
```

Output:

```zigonsole
$ zig test testing_detect_leak.zig
1/1 testing_detect_leak.test.detect leak...OK
[DebugAllocator] (err): memory address 0x7f1aed660000 leaked:
...
All 1 tests passed.
1 errors were logged.
1 tests leaked memory.
error: the following test command failed with exit code 1:
...
```

> **Catatan:** Setelah selesai menggunakan alokasi, jangan lupa `defer` untuk membebaskan memori agar tidak terdeteksi sebagai bocor.

---

## Detecting Test Build

Gunakan variabel kompilasi `@import("builtin").is_test` untuk mendeteksi apakah kode sedang di-build untuk test.

Contoh:

```zig
const std = @import("std");
const builtin = @import("builtin");
const expect = std.testing.expect;

test "builtin.is_test" {
    try expect(isATest());
}

fn isATest() bool {
    return builtin.is_test;
}
```

Output:

```zigonsole
$ zig test testing_detect_test.zig
1/1 testing_detect_test.test.builtin.is_test...OK
All 1 tests passed.
```

---

## Test Output and Logging

Default test runner dan namespace `std.testing` menulis pesan ke **standard error**. Gunakan fungsi `std.debug.print` atau `std.log` untuk logging dalam test.

---

## The Testing Namespace

Namespace `std.testing` berisi fungsi-fungsi yang membantu pembuatan test. Beberapa fungsi yang umum digunakan:

| Fungsi                                | Deskripsi                                              |
| ------------------------------------- | ------------------------------------------------------ |
| `expect(ok: bool) !void`              | Memverifikasi `ok` bernilai true.                      |
| `expectEqual(expected, actual)`       | Memverifikasi kesetaraan dengan casting tipe otomatis. |
| `expectError(expected, actual_union)` | Memverifikasi error yang dihasilkan.                   |

Contoh penggunaan:

```zig
const std = @import("std");

test "expectEqual demo" {
    const expected: i32 = 42;
    const actual = 42;

    try std.testing.expectEqual(expected, actual);
}

test "expectError demo" {
    const expected_error = error.DemoError;
    const actual_error_union: anyerror!void = error.DemoError;

    try std.testing.expectError(expected_error, actual_error_union);
}
```

Output:

```zigonsole
$ zig test testing_namespace.zig
1/2 testing_namespace.test.expectEqual demo...OK
2/2 testing_namespace.test.expectError demo...OK
All 2 tests passed.
```

> **Catatan:** Lihat dokumentasi lengkap `std.testing` di [Zig Standard Library](https://ziglang.org/documentation/master/std/) untuk fungsi perbandingan slice, string, dan lainnya.

---

## Test Tool Documentation

`zig test` memiliki beberapa parameter baris perintah yang memengaruhi kompilasi. Lihat `zig test --help` untuk daftar lengkap.

Beberapa opsi penting:

- `--test-filter [text]` : hanya menjalankan test yang mengandung filter teks.
- `--test-no-exec` : mengompilasi test tanpa menjalankannya.
- `--test-runner [path]` : menggunakan runner khusus.
- `--test-cmd [arg]` : menentukan perintah eksekusi test.
- `--test-cmd-bin` : menambahkan path biner test ke argumen perintah.
- `--test-execve` : menjalankan biner test dengan `execve` jika tersedia.

> **Lihat juga:** Dokumentasi resmi tentang [Zig Test](https://ziglang.org/documentation/master/#Zig-Test) di Zig Language Reference.

---

## Kesimpulan

Testing di Zig terintegrasi langsung dalam bahasa melalui deklarasi `test` dan alat `zig test`. Dengan memanfaatkan namespace `std.testing`, alokator testing, dan deteksi `builtin.is_test`, Anda dapat menulis test yang kuat dan mendeteksi kebocoran memori sejak dini.

---

## Glosarium

- **Test Declaration** – Blok kode yang ditandai dengan keyword `test`, berisi pengujian.
- **Doctest** – Test yang namanya berupa identifier dan berfungsi sebagai dokumentasi.
- **Error Union** – Tipe `anyerror!void` yang dapat berisi error atau nilai.
- **Memory Leak** – Alokasi memori yang tidak dibebaskan.
- **Standard Error** – Aliran output untuk pesan error dan diagnostik.
- **Builtin** – Modul `builtin` yang berisi informasi kompilasi.

---

Dokumentasi resmi: [Zig Language Reference](https://ziglang.org/documentation/master/) dan [Zig Standard Library](https://ziglang.org/documentation/master/std/).
