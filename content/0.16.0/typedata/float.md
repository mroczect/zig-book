---
title: Float di Zig
desc: Memahami tipe float, literal, mode operasi, nilai khusus, konversi, dan perbandingan dengan epsilon
zig-version: 0.16.0
---

# Float di Zig

Float adalah tipe data untuk **bilangan desimal** (bilangan dengan koma). Di Zig, float memiliki beberapa ukuran, dan perilakunya bisa diatur secara eksplisit. Float digunakan untuk perhitungan yang memerlukan presisi desimal, seperti fisika, grafis, atau keuangan.

**Ringkasan Cepat:**

- Float = bilangan desimal (berkoma).
- Tipe: `f16`, `f32`, `f64`, `f128`.
- Literal mendukung eksponen desimal dan heksadesimal.
- Nilai khusus (NaN, inf) diambil dari `std.math`.
- Mode operasi: Strict (default) atau Optimized.
- Pembagian oleh nol: error saat kompilasi, panic saat runtime.
- Konversi: `@floatCast`, `@floatFromInt`, `@intFromFloat`.
- Gunakan epsilon untuk membandingkan dua float.

---

## Prinsip Dasar Float

Float adalah tipe data untuk bilangan desimal. Zig menyediakan beberapa ukuran float: `f16`, `f32`, `f64`, `f128`. Setiap tipe memiliki presisi dan rentang yang berbeda sesuai standar IEEE 754.

> **Peringatan:** Float memiliki presisi terbatas. Jangan membandingkan dua float secara langsung dengan `==` tanpa toleransi (epsilon).

---

## Tipe Float yang Tersedia

| Tipe   | Ukuran (bit) | Kegunaan Umum                                  |
| ------ | ------------ | ---------------------------------------------- |
| `f16`  | 16           | Grafis hemat memori, machine learning (jarang) |
| `f32`  | 32           | Grafis real-time, game, pemrosesan sinyal      |
| `f64`  | 64           | Komputasi ilmiah, simulasi, keuangan           |
| `f128` | 128          | Presisi sangat tinggi, perhitungan khusus      |

> **Catatan:** Tidak ada tipe float default seperti `int`. Setiap variabel float harus menyebutkan ukurannya, misal `f32` atau `f64`.

---

## Float Literals

Float literal memiliki tipe `comptime_float` yang presisinya setara dengan `f128`. Literal float dapat _coerce_ ke tipe float apa pun, dan juga ke tipe integer **jika tidak ada komponen pecahan**.

Contoh penulisan float literal:

```zig
const floating_point = 123.0E+77;
const another_float    = 123.0;
const yet_another      = 123.0e+77;

const hex_floating_point     = 0x103.70p-5;
const another_hex_float     = 0x103.70;
const yet_another_hex_float = 0x103.70P-5;

// Garis bawah sebagai pemisah visual
const lightspeed  = 299_792_458.000_000;
const nanosecond  = 0.000_000_001;
const more_hex    = 0x1234_5678.9ABC_CDEFp-10;
```

Aturan penulisan:

- Huruf `E` atau `e` untuk eksponen desimal.
- Huruf `P` atau `p` untuk eksponen heksadesimal (khusus bilangan heksadesimal).
- Underscore `_` diabaikan, hanya untuk memudahkan membaca.

---

## Nilai Khusus: NaN, Infinity, -Infinity

Zig **tidak menyediakan sintaks** untuk menulis langsung NaN, infinity, atau negatif infinity. Untuk nilai khusus ini, gunakan fungsi dari `std.math`.

```zig
const std = @import("std");

const inf          = std.math.inf(f32);
const negative_inf = -std.math.inf(f64);
const nan          = std.math.nan(f128);

std.debug.print("inf: {}\n", .{inf});
std.debug.print("-inf: {}\n", .{negative_inf});
std.debug.print("nan: {}\n", .{nan});
```

- `std.math.inf(T)` mengembalikan infinity untuk tipe `T`.
- `std.math.nan(T)` mengembalikan NaN (Not a Number).
- Tanda negatif dapat diberikan untuk infinity negatif.

---

## Operasi Floating Point

Secara bawaan, operasi float menggunakan **mode Strict** (patuh IEEE). Namun, Anda dapat beralih ke **mode Optimized** per-blok untuk kecepatan ekstra, dengan mengorbankan beberapa jaminan presisi.

Contoh perbedaan mode:

```zig
const std = @import("std");
const big = @as(f64, 1 << 40);

export fn foo_strict(x: f64) f64 {
    return x + big - big;
}

export fn foo_optimized(x: f64) f64 {
    @setFloatMode(.optimized);
    return x + big - big;
}
```

> **Catatan:** Pada mode **Optimized**, kompiler dapat:
>
> - Mengasumsikan tidak ada NaN/Infinity.
> - Mengabaikan sign nol.
> - Menggunakan resiprokal untuk pembagian.
> - Melakukan _floating-point contraction_ (mis. fused multiply-add).
> - Melakukan transformasi aljabar yang dapat mengubah hasil float.

Ini setara dengan flag `-ffast-math` di GCC.

---

## Apa Itu `@setFloatMode`?

`@setFloatMode(comptime mode: FloatMode) void` adalah built-in yang mengubah aturan operasi floating point di scope saat ini.

**Mode yang tersedia:**

- **Strict (default)** — Operasi float mengikuti kepatuhan IEEE yang ketat.
- **Optimized** — Operasi float diizinkan melakukan optimasi agresif.

Float mode diwariskan ke child scope dan dapat diubah di scope mana pun. Untuk mengubah di tingkat modul/struct, gunakan blok `comptime`.

```zig
comptime {
    @setFloatMode(.optimized);
}
```

Tipe `FloatMode` dapat diakses lewat `std.builtin.FloatMode`.

---

## Pembagian oleh Nol

Perilaku pembagian oleh nol berbeda saat kompilasi dan runtime.

**Saat kompilasi:**

Jika kompilator mendeteksi pembagian oleh nol saat kompilasi, ia memberikan error.

```zig
comptime {
    const a: i32 = 1;
    const b: i32 = 0;
    const c = a / b;
    _ = c;
}
```

Error yang muncul:

```text
error: division by zero here causes illegal behavior
```

**Saat runtime:**

Jika terjadi saat program berjalan, Zig akan panic.

```zig
const std = @import("std");

pub fn main() void {
    var a: u32 = 1;
    var b: u32 = 0;
    _ = .{ &a, &b };
    const c = a / b;
    std.debug.print("value: {}\n", .{c});
}
```

Output:

```text
thread 2902461 panic: division by zero
const c = a / b;
             ^
```

---

## Konversi Float

Untuk mengubah antar tipe float atau dari float ke integer, gunakan built-in berikut:

| Builtin         | Kegunaan                                             |
| --------------- | ---------------------------------------------------- |
| `@floatCast`    | Mengubah float ke float dengan ukuran lain.          |
| `@floatFromInt` | Mengubah integer ke float.                           |
| `@intFromFloat` | Mengubah float ke integer (memotong bagian desimal). |
| `@round`        | Membulatkan float sebelum dikonversi ke integer.     |

Contoh:

```zig
const x: f32 = 3.14;
const y: f64 = @floatCast(x);      // f32 -> f64

const i: i32 = 5;
const f: f32 = @floatFromInt(i);   // 5.0

const g: f32 = 3.99;
const h: i32 = @intFromFloat(g);   // 3 (truncate)
const r: i32 = @intFromFloat(@round(g)); // 4
```

> **Peringatan:** `@intFromFloat` memotong desimal, bukan membulatkan. Gunakan `@round` terlebih dahulu jika ingin pembulatan.

---

## Operasi Aritmatika pada Float

Operasi standar: `+`, `-`, `*`, `/`. Hasilnya tetap bertipe float.

```zig
const a: f32 = 7.0;
const b: f32 = 2.0;
const jumlah = a + b;  // 9.0
const selisih = a - b; // 5.0
const kali = a * b;    // 14.0
const bagi = a / b;    // 3.5
```

---

## Perbandingan Float dengan Epsilon

Karena representasi biner float tidak presisi untuk semua desimal, perbandingan langsung `==` bisa mengecoh.

```zig
const x: f32 = 0.1 + 0.2;
const y: f32 = 0.3;
// x == y mungkin false karena 0.1 + 0.2 = 0.30000000000000004
```

Solusi: gunakan toleransi (epsilon).

```zig
const std = @import("std");

pub fn main() void {
    const x: f32 = 0.1 + 0.2;
    const y: f32 = 0.3;
    const eps: f32 = 1e-6;
    if (@abs(x - y) < eps) {
        std.debug.print("Hampir sama\n", .{});
    }
}
```

---

## Contoh Program Lengkap

```zig
const std = @import("std");

pub fn main() void {
    // Deklarasi
    const pi: f32 = 3.14159;
    const euler: f64 = 2.71828;
    const gravitasi: f32 = 9.81;

    // Operasi
    const luas = pi * 2.0 * 2.0; // luas lingkaran r=2
    const energi = 0.5 * 2.0 * gravitasi * 3.0 * 3.0; // 1/2 m v^2

    // Nilai khusus
    const inf = std.math.inf(f32);
    const nan = std.math.nan(f32);

    std.debug.print("pi: {}\n", .{pi});
    std.debug.print("euler: {}\n", .{euler});
    std.debug.print("luas: {}\n", .{luas});
    std.debug.print("energi: {}\n", .{energi});
    std.debug.print("inf: {}\n", .{inf});
    std.debug.print("nan: {}\n", .{nan});
}
```

---

## Rangkuman

1. Zig memiliki tipe float: `f16`, `f32`, `f64`, `f128`.
2. Literal float mendukung eksponen desimal dan heksadesimal, serta underscore.
3. Nilai khusus seperti NaN dan infinity diambil dari `std.math`.
4. Operasi float default menggunakan mode Strict, bisa diubah ke Optimized dengan `@setFloatMode`.
5. Pembagian oleh nol di compile-time menghasilkan error, di runtime menyebabkan panic.
6. Konversi float memakai built-in `@floatCast`, `@floatFromInt`, `@intFromFloat`, dan `@round`.
7. Gunakan epsilon untuk membandingkan dua float.

---

## Glosarium

- **Float** – Tipe data bilangan desimal.
- **NaN** – Not a Number; nilai khusus yang merepresentasikan hasil tidak terdefinisi.
- **Infinity** – Nilai khusus yang merepresentasikan nilai tak hingga.
- **Epsilon** – Nilai toleransi kecil untuk membandingkan float.
- **Comptime** – Evaluasi pada saat kompilasi.
- **IEEE 754** – Standar representasi bilangan floating-point.
- **Strict Mode** – Mode operasi float yang patuh pada standar IEEE.
- **Optimized Mode** – Mode operasi float yang mengizinkan optimasi agresif.

---

Dokumentasi resmi: [Zig Language Reference](https://ziglang.org/documentation/master/) dan [Zig Standard Library](https://ziglang.org/documentation/master/std/).
