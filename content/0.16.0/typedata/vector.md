---
title: Vektor di Zig
desc: Memahami vektor sebagai kumpulan elemen sejenis untuk operasi SIMD, konversi, dan manipulasi
zig-version: 0.16.0
---

# Vektor di Zig

Zig menyediakan tipe **vektor** untuk komputasi paralel bertipe SIMD (Single Instruction Multiple Data). Vektor adalah kumpulan elemen sejenis—boolean, integer, float, atau pointer—yang dioperasikan secara per‑elemen. Dengan vektor, kamu bisa menulis kode yang lebih ekspresif untuk pemrosesan data paralel tanpa kehilangan kendali tingkat rendah.

**Ringkasan Cepat:**

- Vektor dibuat dengan builtin `@Vector`.
- Panjang vektor harus diketahui saat kompilasi (_comptime‑known_).
- Operasi aritmatika, bitwise, perbandingan, dan boolean not didukung per‑elemen.
- `and` dan `or` **tidak** berlaku untuk vektor bool.
- Konversi antara vektor, array, dan slice dimungkinkan.
- Gunakan `@splat` untuk skalar → vektor dan `@reduce` untuk vektor → skalar.
- Untuk operasi antar vektor, gunakan `@shuffle` dan `@select`.

---

## Prinsip Dasar Vektor

Vektor adalah grup dari **boolean**, **integer**, **float**, atau **pointer** yang dioperasikan secara paralel menggunakan instruksi SIMD jika tersedia. Tipe vektor dibuat dengan fungsi bawaan `@Vector`.

Vektor umumnya mendukung operator bawaan yang sama dengan tipe dasarnya. Semua operasi dilakukan **per‑elemen** (_element‑wise_) dan mengembalikan vektor dengan panjang yang sama.

> **Pengecualian:** Kata kunci `and` dan `or` tidak berlaku untuk vektor `bool` karena keduanya memengaruhi alur kontrol, yang tidak diizinkan untuk vektor.

---

## Membuat Vektor

Gunakan `@Vector` dengan panjang dan tipe dasar yang diketahui saat kompilasi.

```zig
const a = @Vector(4, i32){ 1, 2, 3, 4 };
const b = @Vector(4, i32){ 5, 6, 7, 8 };
```

- `@Vector(4, i32)` berarti vektor dengan panjang 4 dan tipe elemen `i32`.
- Panjang vektor harus _comptime‑known_ dan secara teori bisa hingga 2^32‑1, tetapi pangkat dua kecil (2–64) adalah yang paling umum.

---

## Operasi pada Vektor

Operasi didukung secara per‑elemen:

- **Aritmatika:** `+`, `-`, `*`, `/`, serta builtin seperti `@divFloor`, `@sqrt`, `@ceil`, `@log`, dll.
- **Bitwise:** `>>`, `<<`, `&`, `|`, `~`, dll.
- **Perbandingan:** `<`, `>`, `==`, dll.
- **Boolean not:** `!`

> **Peringatan:** Dilarang mencampur skalar (bilangan tunggal) dengan vektor menggunakan operator matematika. Gunakan `@splat` untuk mengubah skalar menjadi vektor.

Contoh operasi aritmatika:

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "Basic vector usage" {
    const a = @Vector(4, i32){ 1, 2, 3, 4 };
    const b = @Vector(4, i32){ 5, 6, 7, 8 };

    const c = a + b; // {6, 8, 10, 12}

    try expectEqual(6, c[0]);
    try expectEqual(8, c[1]);
    try expectEqual(10, c[2]);
    try expectEqual(12, c[3]);
}
```

---

## Akses Elemen

Elemen vektor dapat diakses menggunakan sintaks indeks array:

```zig
const a = @Vector(4, i32){ 1, 2, 3, 4 };
const pertama = a[0]; // 1
const kedua = a[1];   // 2
```

---

## Konversi Vektor, Array, dan Slice

Vektor dapat dikonversi ke/dari array berukuran tetap secara implisit (type coercion), yang setara dengan `@bitCast`. Konversi ke slice juga dimungkinkan dengan syarat panjang _comptime‑known_.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "Conversion between vectors, arrays, and slices" {
    const arr1: [4]f32 = [_]f32{ 1.1, 3.2, 4.5, 5.6 };
    const vec: @Vector(4, f32) = arr1;       // array -> vektor
    const arr2: [4]f32 = vec;                // vektor -> array
    try expectEqual(arr1, arr2);

    // Ambil dari slice dengan panjang comptime-known
    const vec2: @Vector(2, f32) = arr1[1..3].*; // [3.2, 4.5]

    const slice: []const f32 = &arr1;
    var offset: u32 = 1;
    _ = &offset;
    const vec3: @Vector(2, f32) = slice[offset..][0..2].*;
    try expectEqual(slice[offset], vec2[0]);
    try expectEqual(slice[offset + 1], vec2[1]);
    try expectEqual(vec2, vec3);
}
```

> **Catatan:** Untuk slice dengan offset yang diketahui saat runtime, potong terlebih dahulu menjadi slice baru lalu ambil array dengan panjang yang diketahui saat kompilasi.

---

## Skalar ↔ Vektor

Gunakan `@splat` untuk mengubah skalar menjadi vektor, dan `@reduce` atau indeks array untuk mengubah vektor menjadi skalar.

```zig
const std = @import("std");

pub fn main() void {
    const scalar: i32 = 5;
    const vec: @Vector(4, i32) = @splat(scalar); // {5,5,5,5}

    const sum = @reduce(.Add, vec); // 20
    std.debug.print("{d}\n", .{sum});
}
```

> **Lihat juga:** Builtin `@splat`, `@reduce`, `@shuffle`, dan `@select` untuk manipulasi elemen vektor.

---

## Destructuring Vektor

Vektor dapat di‑destructure seperti array.

```zig
const print = @import("std").debug.print;

// emulate punpckldq
pub fn unpack(x: @Vector(4, f32), y: @Vector(4, f32)) @Vector(4, f32) {
    const a, const c, _, _ = x;
    const b, const d, _, _ = y;
    return .{ a, b, c, d };
}

pub fn main() void {
    const x: @Vector(4, f32) = .{ 1.0, 2.0, 3.0, 4.0 };
    const y: @Vector(4, f32) = .{ 5.0, 6.0, 7.0, 8.0 };
    print("{}", .{unpack(x, y)});
}
```

Output:

```
$ zig build-exe destructuring_vectors.zig
$ ./destructuring_vectors
{ 1, 5, 2, 6 }
```

---

## Hubungan dengan Array

Vektor dan array masing‑masing memiliki **bit layout** yang terdefinisi dengan baik sehingga mendukung `@bitCast` antara keduanya. Type coercion secara implisit melakukan `@bitCast`.

> **Peringatan:** Array memiliki _byte layout_ yang terdefinisi, tetapi vektor tidak. Oleh karena itu, `@ptrCast` antara keduanya merupakan **Illegal Behavior**.

---

## Operasi yang Didukung

Berikut ringkasan operator yang didukung oleh vektor:

| Kategori       | Operator                   | Catatan                                                       |
| -------------- | -------------------------- | ------------------------------------------------------------- |
| Aritmatika     | `+`, `-`, `*`, `/`         | Termasuk builtin: `@divFloor`, `@sqrt`, `@ceil`, `@log`, dll. |
| Bitwise        | `>>`, `<<`, `&`, `\|`, `~` | Operasi per elemen                                            |
| Perbandingan   | `<`, `>`, `==`, dll.       | Menghasilkan vektor bool                                      |
| Boolean Not    | `!`                        | Hanya untuk vektor bool                                       |
| Logical And/Or | **tidak didukung**         | Menyangkut control flow, dilarang untuk vektor                |

> **Catatan:** Semua operasi per‑elemen menghasilkan vektor dengan panjang yang sama dengan input.

---

## Perilaku Kompilasi

- Vektor yang lebih pendek dari ukuran SIMD native target biasanya dikompilasi menjadi satu instruksi SIMD.
- Vektor yang lebih panjang dari ukuran SIMD native akan dikompilasi menjadi beberapa instruksi SIMD.
- Jika operasi tidak memiliki dukungan SIMD di arsitektur target, kompiler akan memproses setiap elemen satu per satu.
- Zig mendukung panjang vektor _comptime‑known_ hingga 2^32‑1, tetapi pangkat dua kecil (2–64) paling umum. Panjang yang sangat besar (misal 2^20) dapat menyebabkan compiler crash pada versi Zig saat ini.

> **Peringatan:** Hati‑hati dengan panjang vektor yang ekstrem; gunakan ukuran yang wajar (2–64) untuk kestabilan.

---

## Hubungan dengan C ABI

> **TODO:** Bagian ini akan menjelaskan interop dengan C ABI di kemudian hari.

---

## Saran Penggunaan

> **TODO:** Pertimbangkan untuk menyarankan `std.MultiArrayList` untuk kasus penggunaan tertentu.

---

## Kesimpulan

Vektor di Zig memberikan abstraksi yang kuat untuk pemrograman SIMD dengan tetap eksplisit dan terkontrol. Dengan dukungan konversi ke array/slice, destructuring, dan builtin seperti `@splat`, `@reduce`, `@shuffle`, `@select`, kamu dapat menulis kode performa tinggi dengan sintaks yang bersih.

---

## Glosarium

- **Vektor** – Tipe data yang berisi sekumpulan elemen sejenis dan dioperasikan secara paralel.
- **SIMD** – Single Instruction Multiple Data; teknik paralelisme data.
- **Comptime** – Evaluasi pada saat kompilasi.
- **Element‑wise** – Operasi yang dilakukan pada setiap elemen secara terpisah.
- **Splat** – Menggandakan skalar ke seluruh elemen vektor.
- **Reduce** – Menggabungkan elemen vektor menjadi satu nilai.
- **Shuffle** – Mengatur ulang elemen antar vektor.

---

Dokumentasi resmi: [Zig Language Reference](https://ziglang.org/documentation/master/) dan [Zig Standard Library](https://ziglang.org/documentation/master/std/).
