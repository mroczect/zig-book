---
title: Operator di Zig
desc: Memahami semua operator di Zig, mulai dari aritmatika, bitwise, logika, hingga presedensi dan keamanan overflow
zig-version: 0.16.0
---

# Operator di Zig

Zig **tidak memiliki operator overloading**. Setiap operator memiliki satu arti yang pasti dan perilaku yang jelas. Ini membuat kode lebih dapat diprediksi dan mudah dibaca. Operator bekerja pada tipe‑tipe tertentu; beberapa dapat menyebabkan _overflow_ pada integer, dan beberapa memerlukan operan yang diketahui saat kompilasi (_comptime_).

**Ringkasan Cepat:**

- Tidak ada operator overloading.
- Operator aritmatika: `+`, `-`, `*`, `/`, `%`.
- Varian wrapping: `+%`, `-%`, `*%`.
- Varian saturating: `+|`, `-|`, `*|`.
- Operator bitwise: `&`, `|`, `^`, `~`, `<<`, `>>`.
- Operator logika: `and`, `or`, `!`.
- Operator opsional: `orelse`, `.?`.
- Operator error: `catch`.
- Operator array: `++`, `**`.
- Lihat [tabel presedensi](#presedensi-operator) untuk urutan evaluasi.

---

## Operator Aritmatika

Operator aritmatika bekerja pada tipe integer dan float. Untuk integer, operasi dapat menyebabkan _overflow_, kecuali varian wrapping atau saturating.

| Operator                  | Sintaks               | Tipe           | Keterangan                                                                                                                                                                                                     |
| ------------------------- | --------------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Penjumlahan               | `a + b`, `a += b`     | Integer, Float | Dapat menyebabkan overflow pada integer. Melakukan _Peer Type Resolution_. Lihat `@addWithOverflow`.                                                                                                           |
| Wrapping Addition         | `a +% b`, `a +%= b`   | Integer        | Perilaku _twos‑complement wrapping_. Melakukan _Peer Type Resolution_.                                                                                                                                         |
| Saturating Addition       | `a +\| b`, `a +\|= b` | Integer        | Hasil dibatasi pada nilai maksimum/minimum. Melakukan _Peer Type Resolution_.                                                                                                                                  |
| Pengurangan               | `a - b`, `a -= b`     | Integer, Float | Dapat menyebabkan overflow pada integer. Melakukan _Peer Type Resolution_. Lihat `@subWithOverflow`.                                                                                                           |
| Wrapping Subtraction      | `a -% b`, `a -%= b`   | Integer        | Perilaku _twos‑complement wrapping_. Melakukan _Peer Type Resolution_.                                                                                                                                         |
| Saturating Subtraction    | `a -\| b`, `a -\|= b` | Integer        | Hasil dibatasi pada nilai maksimum/minimum. Melakukan _Peer Type Resolution_.                                                                                                                                  |
| Negation                  | `-a`                  | Integer, Float | Dapat menyebabkan overflow pada integer.                                                                                                                                                                       |
| Wrapping Negation         | `-%a`                 | Integer        | Perilaku _twos‑complement wrapping_.                                                                                                                                                                           |
| Multiplication            | `a * b`, `a *= b`     | Integer, Float | Dapat menyebabkan overflow pada integer. Melakukan _Peer Type Resolution_. Lihat `@mulWithOverflow`.                                                                                                           |
| Wrapping Multiplication   | `a *% b`, `a *%= b`   | Integer        | Perilaku _twos‑complement wrapping_. Melakukan _Peer Type Resolution_.                                                                                                                                         |
| Saturating Multiplication | `a *\| b`, `a *\|= b` | Integer        | Hasil dibatasi pada nilai maksimum/minimum. Melakukan _Peer Type Resolution_.                                                                                                                                  |
| Division                  | `a / b`, `a /= b`     | Integer, Float | Dapat menyebabkan overflow pada integer. Dapat menyebabkan _division by zero_. Untuk signed integer, operan harus _comptime‑known_ dan positif; gunakan `@divTrunc`, `@divFloor`, atau `@divExact` selain itu. |
| Remainder Division        | `a % b`, `a %= b`     | Integer, Float | Dapat menyebabkan _division by zero_. Untuk signed atau float, operan harus _comptime‑known_ dan positif; gunakan `@rem` atau `@mod` selain itu.                                                               |

**Contoh:**

```zig
const std = @import("std");

pub fn main() void {
    const a: u8 = 255;
    const b: u8 = 1;

    const plus = a +% b;  // 0 (wrapping)
    const sat  = a +| b;  // 255 (saturating)
    const minus = a -% b; // 254 (wrapping)
    const neg = -%a;      // 1 (wrapping negation)

    std.debug.print("plus: {d}\n", .{plus});
    std.debug.print("sat : {d}\n", .{sat});
    std.debug.print("minus: {d}\n", .{minus});
    std.debug.print("neg: {d}\n", .{neg});
}
```

> **Lihat juga:** Builtin terkait: `@addWithOverflow`, `@subWithOverflow`, `@mulWithOverflow`, `@divTrunc`, `@divFloor`, `@divExact`, `@rem`, `@mod`.

---

## Operator Bit Shift

Operator pergeseran bit memindahkan bit ke kiri atau kanan.

| Operator                  | Sintaks                 | Keterangan                                                                                                                                                               |
| ------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Bit Shift Left            | `a << b`, `a <<= b`     | Menggeser bit ke kiri, mengisi bit kosong dengan nol. `b` harus _comptime‑known_ atau bertipe dengan ukuran log2 sama dengan `a`. Lihat `@shlExact`, `@shlWithOverflow`. |
| Saturating Bit Shift Left | `a <<\| b`, `a <<\|= b` | Seperti shift kiri, tetapi hasil saturasi pada batas. Lihat `@shlExact`, `@shlWithOverflow`.                                                                             |
| Bit Shift Right           | `a >> b`, `a >>= b`     | Menggeser bit ke kanan, mengisi bit kosong dengan nol. `b` harus _comptime‑known_ atau bertipe dengan ukuran log2 sama dengan `a`. Lihat `@shrExact`.                    |

**Contoh:**

```zig
const std = @import("std");

pub fn main() void {
    const a: u8 = 0b0000_0001;
    const left = a << 3;        // 0b0000_1000
    const sat_left = a <<| 8;   // 255 (saturating)
    const right: u8 = 0b1000_0000 >> 7; // 1

    std.debug.print("left: {b}\n", .{left});
    std.debug.print("sat_left: {d}\n", .{sat_left});
    std.debug.print("right: {b}\n", .{right});
}
```

---

## Operator Bitwise

Operator bitwise bekerja pada representasi bit dari integer.

| Operator    | Sintaks             | Keterangan                                                           |
| ----------- | ------------------- | -------------------------------------------------------------------- |
| Bitwise And | `a & b`, `a &= b`   | Melakukan operasi AND bit per bit. Melakukan _Peer Type Resolution_. |
| Bitwise Or  | `a \| b`, `a \|= b` | Melakukan operasi OR bit per bit. Melakukan _Peer Type Resolution_.  |
| Bitwise Xor | `a ^ b`, `a ^= b`   | Melakukan operasi XOR bit per bit. Melakukan _Peer Type Resolution_. |
| Bitwise Not | `~a`                | Membalikkan semua bit.                                               |

**Contoh:**

```zig
const std = @import("std");

pub fn main() void {
    const a: u8 = 0b1100; // 12
    const b: u8 = 0b1010; // 10

    std.debug.print("AND: {b}\n", .{a & b}); // 1000
    std.debug.print("OR : {b}\n", .{a | b}); // 1110
    std.debug.print("XOR: {b}\n", .{a ^ b}); // 0110
    std.debug.print("NOT: {b}\n", .{~a});    // 0011 (dalam u8, terpotong)
}
```

---

## Operator Logika

Operator logika hanya bekerja pada tipe `bool`.

| Operator    | Sintaks   | Keterangan                                                                           |
| ----------- | --------- | ------------------------------------------------------------------------------------ |
| Logical And | `a and b` | Jika `a` false, hasil false tanpa mengevaluasi `b`. Jika `a` true, hasil adalah `b`. |
| Logical Or  | `a or b`  | Jika `a` true, hasil true tanpa mengevaluasi `b`. Jika `a` false, hasil adalah `b`.  |
| Boolean Not | `!a`      | Menghasilkan kebalikan nilai boolean.                                                |

**Contoh:**

```zig
const std = @import("std");

pub fn main() void {
    const a = false;
    const b = true;

    std.debug.print("a and b = {}\n", .{a and b}); // false
    std.debug.print("a or b  = {}\n", .{a or b});  // true
    std.debug.print("!a      = {}\n", .{!a});      // true
}
```

---

## Operator Perbandingan

Operator perbandingan menghasilkan nilai `bool`.

| Operator         | Sintaks  | Keterangan                                                               |
| ---------------- | -------- | ------------------------------------------------------------------------ |
| Equality         | `a == b` | True jika sama. Berlaku untuk integer, float, bool, type, packed struct. |
| Inequality       | `a != b` | True jika tidak sama.                                                    |
| Greater Than     | `a > b`  | True jika `a` lebih besar dari `b`.                                      |
| Greater or Equal | `a >= b` | True jika `a` lebih besar atau sama dengan `b`.                          |
| Less Than        | `a < b`  | True jika `a` kurang dari `b`.                                           |
| Lesser or Equal  | `a <= b` | True jika `a` kurang dari atau sama dengan `b`.                          |

**Contoh:**

```zig
const std = @import("std");

pub fn main() void {
    const x = 5;
    const y = 10;

    std.debug.print("x == y : {}\n", .{x == y}); // false
    std.debug.print("x != y : {}\n", .{x != y}); // true
    std.debug.print("x < y  : {}\n", .{x < y});  // true
    std.debug.print("x >= y : {}\n", .{x >= y}); // false
}
```

---

## Operator Opsional dan Error

Operator ini digunakan dengan tipe opsional (`?T`) dan error union (`!T`).

| Operator                   | Sintaks                              | Keterangan                                                                                                                                                      |
| -------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Defaulting Optional Unwrap | `a orelse b`                         | Jika `a` null, hasil `b` (default), selain itu hasil nilai `a` yang di‑unwrap. `b` boleh bertipe `noreturn`.                                                    |
| Optional Unwrap            | `a.?`                                | Setara dengan `a orelse unreachable`.                                                                                                                           |
| Defaulting Error Unwrap    | `a catch b` atau `a catch \|err\| b` | Jika `a` error, hasil `b` (default), selain itu hasil nilai `a` yang di‑unwrap. `err` adalah error yang tersedia di ekspresi `b`. `b` boleh bertipe `noreturn`. |
| Null Check                 | `a == null`                          | True jika `a` null.                                                                                                                                             |
| Non‑Null Check             | `a != null`                          | True jika `a` tidak null.                                                                                                                                       |

**Contoh:**

```zig
const std = @import("std");

pub fn main() void {
    const value: ?u32 = null;
    const unwrapped = value orelse 1234; // 1234

    const result: anyerror!u32 = error.Broken;
    const recovered = result catch 0; // 0

    std.debug.print("{d} {d}\n", .{unwrapped, recovered});
}
```

---

## Operator Pointer

Operator pointer digunakan untuk mengakses data melalui alamat memori.

| Operator            | Sintaks | Keterangan                                  |
| ------------------- | ------- | ------------------------------------------- |
| Pointer Dereference | `a.*`   | Mengambil nilai dari pointer yang ditunjuk. |
| Address Of          | `&a`    | Mengambil alamat memori dari variabel.      |

**Contoh:**

```zig
const std = @import("std");

pub fn main() void {
    const x: u32 = 1234;
    const ptr = &x;
    std.debug.print("{d}\n", .{ptr.*}); // 1234
}
```

---

## Operator Array

Operator array bekerja pada tipe array, dengan syarat panjang diketahui saat kompilasi.

| Operator             | Sintaks  | Keterangan                                                                          |
| -------------------- | -------- | ----------------------------------------------------------------------------------- |
| Array Concatenation  | `a ++ b` | Menggabungkan dua array. Panjang keduanya harus _comptime‑known_.                   |
| Array Multiplication | `a ** b` | Mengulangi array `a` sebanyak `b` kali. Panjang `a` dan `b` harus _comptime‑known_. |

**Contoh:**

```zig
const std = @import("std");

pub fn main() void {
    const array1 = [_]u32{1,2};
    const array2 = [_]u32{3,4};
    const together = array1 ++ array2;
    const pattern = "ab" ** 3;

    std.debug.print("{any}\n", .{together}); // {1,2,3,4}
    std.debug.print("{s}\n", .{pattern});    // ababab
}
```

---

## Operator Error Set Merge

Operator `||` menggabungkan dua set error.

```zig
const A = error{One};
const B = error{Two};
const AB = A || B;

// AB setara dengan error{One, Two}
```

---

## Presedensi Operator

Berikut urutan evaluasi operator dari tertinggi ke terendah:

```
x() x[] x.y x.* x.?
a!b
x{}
!x -x -%x ~x &x ?x
* / % ** *% *| ||
+ - ++ +% -% +| -|
<< >> <<|
& ^ | orelse catch
== != < > <= >=
and
or
= *= *%= *|= /= %= += +%= +|= -= -%= -|= <<= <<|= >>= &= ^= |=
```

> **Catatan:** Operator pada baris yang sama memiliki presedensi yang setara. Gunakan tanda kurung untuk memperjelas ekspresi yang kompleks.

---

## Peer Type Resolution

Banyak operator menerapkan _Peer Type Resolution_ untuk menentukan tipe hasil ketika operan memiliki tipe berbeda. Misalnya, `u8 + u16` akan menghasilkan `u16` karena menyesuaikan dengan tipe yang lebih besar.

> **Lihat juga:** Dokumentasi resmi tentang [Peer Type Resolution](https://ziglang.org/documentation/master/#Peer-Type-Resolution) di Zig Language Reference.

---

## Overflow dan Keamanan

Untuk integer, operator aritmatika standar (`+`, `-`, `*`, `-` (negasi)) dapat menyebabkan _overflow_. Pada mode Debug/ReleaseSafe, _overflow_ menyebabkan panic. Varian wrapping (`+%`, `-%`, `*%`, `-%`) dan saturating (`+|`, `-|`, `*|`) memberikan kontrol eksplisit.

> **Peringatan:** Pada mode ReleaseFast, _overflow_ bawaan menjadi wrapping tanpa panic. Gunakan varian yang sesuai untuk mengontrol perilaku dengan pasti.

---

## Kesimpulan

Operator di Zig dirancang sederhana dan tidak dapat di‑overload. Pemahaman tabel operator dan presedensi sangat penting untuk menulis kode yang benar dan efisien.

---

## Glosarium

- **Wrapping** – Perilaku overflow yang memutar balik nilai ke batas lainnya.
- **Saturating** – Perilaku overflow yang membatasi nilai pada batas maksimum/minimum.
- **Peer Type Resolution** – Aturan untuk menentukan tipe hasil dari operasi dengan tipe berbeda.
- **Comptime** – Sesuatu yang dievaluasi pada saat kompilasi.
- **Overflow** – Kondisi ketika hasil operasi melebihi kapasitas tipe data.
- **Optional** – Tipe yang dapat berisi nilai atau null.
- **Error Union** – Tipe yang dapat berisi nilai atau error.

---

Dokumentasi resmi: [Zig Language Reference](https://ziglang.org/documentation/master/) dan [Zig Standard Library](https://ziglang.org/documentation/master/std/).
