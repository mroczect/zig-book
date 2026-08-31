---
title: Integer di Zig
desc: Memahami tipe integer, operator, overflow, dan konversi
zig-version: 0.16.0
---

# Integer di Zig

Integer adalah tipe data untuk **bilangan bulat** (tanpa koma), misalnya 0, -5, 42, 1000. Zig membagi integer menjadi dua kategori besar:

- **Signed** (diawali `i`): bisa menyimpan nilai negatif, nol, dan positif.
- **Unsigned** (diawali `u`): hanya bisa menyimpan nilai nol dan positif.

**Ringkasan Cepat:**

- Zig **tidak punya tipe integer default**; ukuran dan tanda harus jelas.
- Gunakan `iN` untuk signed, `uN` untuk unsigned.
- Literal mendukung basis biner, oktal, desimal, heksadesimal.
- Overflow dapat ditangani dengan operator **wrapping** dan **saturating**.
- Konversi aman pakai `@intCast`, paksa potong pakai `@truncate`.
- Indeks array dan panjang slice selalu `usize`.

---

## Tipe Integer di Zig

Zig menyediakan berbagai ukuran integer, dari 8-bit hingga 128-bit, serta tipe pointer-sized (`isize`/`usize`).

| Tipe              | Ukuran (bit)                  | Jangkauan (Signed)               | Jangkauan (Unsigned) |
| ----------------- | ----------------------------- | -------------------------------- | -------------------- |
| `i8` / `u8`       | 8 bit                         | -128 s/d 127                     | 0 s/d 255            |
| `i16` / `u16`     | 16 bit                        | -32,768 s/d 32,767               | 0 s/d 65,535         |
| `i32` / `u32`     | 32 bit                        | -2,147,483,648 s/d 2,147,483,647 | 0 s/d 4,294,967,295  |
| `i64` / `u64`     | 64 bit                        | ±9.22×10¹⁸                       | 0 s/d 1.84×10¹⁹      |
| `i128` / `u128`   | 128 bit                       | ±1.70×10³⁸                       | 0 s/d 3.40×10³⁸      |
| `isize` / `usize` | sesuai arsitektur (32/64 bit) | –                                | –                    |

> **Catatan:**
>
> - `isize` dan `usize` biasanya dipakai untuk **indeks array** dan **panjang slice**. Ukurannya mengikuti arsitektur komputer (64-bit di komputer modern).
> - Integer literal default di Zig adalah `comptime_int` (bisa menyesuaikan dengan konteks), tapi saat disimpan ke variabel, tipe harus jelas.

---

## Literal Integer dan Basis Bilangan

Zig mendukung penulisan angka dalam berbagai basis:

| Basis        | Awalan  | Contoh       | Nilai Desimal |
| ------------ | ------- | ------------ | ------------- |
| Biner        | `0b`    | `0b11111111` | 255           |
| Oktal        | `0o`    | `0o377`      | 255           |
| Desimal      | (tanpa) | `255`        | 255           |
| Heksadesimal | `0x`    | `0xFF`       | 255           |

Underscore (`_`) bisa dipakai sebagai pemisah agar mudah dibaca:

```zig
const satu_juta = 1_000_000;      // sama dengan 1000000
const biner_rapi = 0b1111_0000;   // sama dengan 0b11110000
```

---

## Overflow dan Keamanan

Overflow terjadi ketika hasil operasi melebihi jangkauan tipe. Zig menyediakan beberapa cara menangani overflow secara eksplisit.

### Mode Aman (Debug/ReleaseSafe)

Dalam mode Debug (default), operasi yang melebihi batas akan **panic** (program berhenti).

```zig
var a: u8 = 255;
a += 1; // PANIC: integer overflow
```

### Wrapping (Muter Balik)

Operator `+%`, `-%`, `*%` membuat hasil **muter balik** (wrap around). Jika nilai melebihi batas, kembali ke batas minimum, dan sebaliknya.

```zig
const a: u8 = 255;
const b = a +% 1; // 0, karena 255 + 1 melebihi max, muter ke 0
const c: u8 = 0;
const d = c -% 1; // 255, karena 0 - 1 di bawah min, muter ke max
```

### Saturating (Mentok di Batas)

Operator `+|`, `-|`, `*|` membuat hasil **mentok** di batas maksimum/minimum. Tidak muter, tapi berhenti di nilai ekstrem.

```zig
const a: u8 = 255;
const b = a +| 1; // 255, tetap di max
const c: u8 = 0;
const d = c -| 1; // 0, tetap di min
```

### Mode ReleaseFast

Dalam mode ReleaseFast, operasi overflow bawaan (`+`, `-`, `*`) otomatis menjadi **wrapping** tanpa panic. Operator khusus tetap bisa dipakai untuk saturating.

> **Peringatan:** Pada mode ReleaseFast, tidak ada pemeriksaan overflow. Pastikan Anda benar-benar memahami implikasi keamanan sebelum menggunakannya.

---

## Konversi Antar Integer

Karena Zig eksplisit, konversi antar tipe integer harus jelas. Berikut builtin yang disediakan:

| Builtin     | Kegunaan                                                         |
| ----------- | ---------------------------------------------------------------- |
| `@intCast`  | Mengubah integer ke tipe integer lain, dengan **cek jangkauan**. |
| `@truncate` | Memotong bit (menghilangkan bit yang tidak muat), **tanpa cek**. |
| `@as`       | Mengubah tipe pada ekspresi (biasanya untuk literal).            |

```zig
const x: i32 = 100;
const y: u8 = @intCast(x); // OK, karena 100 muat di u8
// const z: u8 = @intCast(300); // PANIC: 300 > 255

const besar: u32 = 0x12345678;
const kecil: u16 = @truncate(besar); // hanya 16 bit terakhir, tanpa cek

const lit: u8 = @as(u8, 42); // eksplisit, jarang diperlukan
```

---

## Operasi Aritmatika

Zig mendukung operator aritmatika standar untuk integer.

| Operator | Fungsi                                      | Contoh      |
| -------- | ------------------------------------------- | ----------- |
| `+`      | Penjumlahan                                 | `a + b`     |
| `-`      | Pengurangan                                 | `a - b`     |
| `*`      | Perkalian                                   | `a * b`     |
| `/`      | Pembagian (integer division, memotong sisa) | `7 / 2` = 3 |
| `%`      | Sisa bagi (modulo)                          | `7 % 2` = 1 |
| `-`      | Negasi (membuat negatif)                    | `-a`        |

> **Catatan:** Pembagian integer memotong sisa (tidak membulatkan). Untuk pembulatan ke bawah/atas, gunakan `@divFloor`, `@divCeil`, `@divTrunc`, `@divExact`, atau fungsi di `std.math`.

---

## Operasi Bitwise

Operasi bitwise bekerja langsung pada bit-bit bilangan.

| Operator | Fungsi      | Contoh                       |
| -------- | ----------- | ---------------------------- |
| `&`      | AND bitwise | `0b1100 & 0b1010` = `0b1000` |
| `        | `           | OR bitwise                   | `0b1100 | 0b1010`=`0b1110` |
| `^`      | XOR bitwise | `0b1100 ^ 0b1010` = `0b0110` |
| `~`      | NOT bitwise | `~0b1100` (tergantung tipe)  |
| `<<`     | Shift kiri  | `1 << 3` = `8`               |
| `>>`     | Shift kanan | `8 >> 2` = `2`               |

```zig
const a: u8 = 0b1100; // 12
const b: u8 = 0b1010; // 10

std.debug.print("{b}\n", .{a & b}); // 1000
std.debug.print("{b}\n", .{a | b}); // 1110
std.debug.print("{b}\n", .{a ^ b}); // 0110
std.debug.print("{d}\n", .{1 << 3}); // 8
```

> **Catatan:** Operator shift memiliki aturan khusus untuk tipe signed (logical vs arithmetic shift). Untuk detail, lihat dokumentasi resmi.

---

## Perbandingan dan Logika

Operator perbandingan: `==`, `!=`, `<`, `>`, `<=`, `>=`.
Operator logika: `and`, `or`, `!`.

```zig
const x: i32 = 10;
const y: i32 = 20;

if (x < y and x != 0) {
    std.debug.print("x lebih kecil dari y dan tidak nol\n", .{});
}
```

---

## Integer dalam Konteks Lain

### Indeks Array

Indeks array harus bertipe `usize` (atau `isize`).

```zig
const arr = [_]u8{1,2,3};
const idx: usize = 1;
const nilai = arr[idx];
```

### Loop

Variabel loop otomatis bertipe `usize`.

```zig
for (0..5) |i| {
    std.debug.print("{d}\n", .{i});
}
```

### Panjang Array/Slice

Panjang array/slice selalu `usize`.

```zig
const data: []const u8 = "Hello";
const len: usize = data.len; // tipe usize
```

---

## Contoh Program Lengkap

```zig
const std = @import("std");

pub fn main() !void {
    // Deklarasi
    const umur: u8 = 25;
    var suhu: i32 = -5;
    const populasi: u64 = 7_800_000_000;

    // Operasi aritmatika
    const jumlah = umur + 10; // 35
    const selisih = suhu - 3; // -8
    const bagi = 7 / 2;       // 3
    const sisa = 7 % 2;       // 1

    // Overflow
    const a: u8 = 255;
    const b = a +% 1; // 0 (wrapping)
    const c = a +| 1; // 255 (saturating)

    // Konversi
    const angka_besar: i32 = 300;
    // const angka_kecil: u8 = @intCast(angka_besar); // PANIC
    const angka_potong: u8 = @truncate(angka_besar); // 44 (300-256=44)

    // Bitwise
    const x: u8 = 0b1100;
    const y: u8 = 0b1010;
    const bitwise_and = x & y;

    // Cetak
    std.debug.print("umur: {d}\n", .{umur});
    std.debug.print("suhu: {d}\n", .{suhu});
    std.debug.print("populasi: {d}\n", .{populasi});
    std.debug.print("jumlah: {d}\n", .{jumlah});
    std.debug.print("selisih: {d}\n", .{selisih});
    std.debug.print("bagi: {d}\n", .{bagi});
    std.debug.print("sisa: {d}\n", .{sisa});
    std.debug.print("wrapping 255 +% 1: {d}\n", .{b});
    std.debug.print("saturating 255 +| 1: {d}\n", .{c});
    std.debug.print("angka_potong: {d}\n", .{angka_potong});
    std.debug.print("bitwise_and: {b}\n", .{bitwise_and});
}
```

---

## Rangkuman

1. Tipe integer: `i8` sampai `u128`, `isize`, `usize`.
2. Literal mendukung basis biner, oktal, desimal, heksadesimal, dan underscore.
3. Overflow bisa dihindari dengan wrapping (`+%`, `-%`, `*%`) atau saturating (`+|`, `-|`, `*|`).
4. Konversi aman dengan `@intCast`, paksa potong dengan `@truncate`.
5. Operasi aritmatika dan bitwise lengkap tersedia.
6. Perbandingan dan logika menggunakan operator standar.
7. Integer banyak dipakai untuk indeks, loop, dan panjang data.

---

## Glosarium

- **Signed** – Tipe integer yang dapat menyimpan nilai negatif, nol, dan positif.
- **Unsigned** – Tipe integer yang hanya dapat menyimpan nilai non‑negatif (nol dan positif).
- **Overflow** – Kondisi ketika hasil operasi melebihi jangkauan yang dapat ditampung tipe integer.
- **Wrapping** – Perilaku overflow yang memutar balik nilai ke batas lainnya.
- **Saturating** – Perilaku overflow yang membatasi nilai pada batas maksimum/minimum.
- **Bitwise** – Operasi yang bekerja pada representasi biner dari integer.
- **Casting** – Konversi tipe data secara eksplisit.
- **`comptime_int`** – Tipe integer khusus pada saat kompilasi yang tidak memiliki ukuran tetap.

---

Dokumentasi resmi: [Zig Language Reference](https://ziglang.org/documentation/master/), [Zig Standard Library](https://ziglang.org/documentation/master/std/), dan [Zig Integer Documentation](https://ziglang.org/documentation/master/#Integers).
