---
title: Variables di Zig
desc: Memahami variabel, const, var, dan cakupannya di Zig
zig-version: 0.16.0
---

# Variables di Zig

Variabel adalah unit penyimpanan memori yang memiliki nama, tipe, nilai, dan cakupan (scope). Dalam Zig, ada dua kata kunci utama untuk mendeklarasikan variabel: `const` dan `var`.

**Ringkasan Cepat:**

- Gunakan `const` untuk nilai yang tidak berubah, `var` untuk nilai yang dapat diubah.
- Variabel **tidak boleh** men-_shadow_ identifier dari scope luar.
- `extern`/`@extern` dan `export`/`@export` untuk linkage antar objek.
- Variabel tingkat kontainer berumur statis, urutannya bebas, dan nilainya dianalisis _lazy_.
- `threadlocal` membuat setiap thread memiliki salinan variabel sendiri.
- Variabel `comptime` nilainya diketahui saat kompilasi, operasinya dievaluasi saat analisis semantik.

---

## Prinsip Dasar

**Variabel** adalah cara kita menyimpan data sementara selama program berjalan. Di Zig, setiap variabel memiliki tipe, nilai, dan cakupan. Dua deklarasi utama adalah:

- `const` – variabel **immutable**, nilainya tidak bisa diubah setelah diinisialisasi.
- `var` – variabel **mutable**, nilainya bisa diubah.

Zig sangat menyarankan penggunaan `const` daripada `var` ketika memungkinkan, karena:

- Kode lebih mudah dibaca karena kita tahu nilainya tidak akan berubah.
- Kompiler dapat melakukan lebih banyak optimasi.
- Mencegah perubahan tak disengaja.

Selain itu, Zig memiliki aturan ketat: **variabel tidak boleh men-_shadow_** (menutupi) identifier dari scope luar. Ini berbeda dengan banyak bahasa lain, dan bertujuan untuk menghindari kebingungan.

---

## Deklarasi `const` vs `var`

Berikut sintaks dasar:

```zig
const std = @import("std");

pub fn main() void {
    const imut: u8 = 42;   // immutable, tipe eksplisit
    var mut: u8 = 0;       // mutable, tipe eksplisit
    const infer = "halo";  // tipe diinfer dari nilai

    mut += 1;              // OK
    // imut = 43;          // ERROR: cannot assign to constant

    std.debug.print("imut={d}, mut={d}, infer={s}\n", .{ imut, mut, infer });
}
```

- `const imut` tidak bisa diubah setelah diberi nilai 42.
- `var mut` bisa diubah, misalnya dengan `mut += 1`.
- `const infer` tidak menyebut tipe; kompiler akan menginfer bahwa `"halo"` adalah string.

> **Tips:** Jika nilai tidak perlu diubah, gunakan `const`. Tipe bisa diinfer oleh kompiler.

---

## Container Level Variables

Variabel tingkat kontainer dideklarasikan di dalam struktur kontainer seperti `struct`, `union`, `enum`, atau `opaque`. Karakteristiknya:

- Memiliki **static lifetime** — hidup selama program berjalan.
- **Order-independent** — deklarasi tidak harus berurutan; kompiler menganalisis secara _lazy_.
- Nilai inisialisasi **secara implisit `comptime`**.
- Jika `const`, nilainya _comptime-known_; jika `var`, nilainya _runtime-known_.

Contoh sederhana:

```zig
var y: i32 = add(10, x);   // x belum dideklarasikan? tidak masalah karena order-independent
const x: i32 = add(12, 34);

test "container level variables" {
    try std.testing.expectEqual(46, x);
    try std.testing.expectEqual(56, y);
}

fn add(a: i32, b: i32) i32 {
    return a + b;
}
```

Jalankan dengan `zig test file.zig`, maka hasilnya akan menunjukkan semua test lulus.

Variabel tingkat kontainer juga bisa berada di dalam `struct`:

```zig
const std = @import("std");

test "namespaced container level variable" {
    try std.testing.expectEqual(1235, foo());
    try std.testing.expectEqual(1236, foo());
}

const S = struct {
    var x: i32 = 1234;
};

fn foo() i32 {
    S.x += 1;
    return S.x;
}
```

Di sini `S.x` adalah variabel statis yang nilainya bertambah setiap `foo()` dipanggil.

---

## Static Local Variables

Zig tidak memiliki kata kunci `static` untuk variabel lokal, tetapi kita bisa menirunya dengan mendefinisikan kontainer di dalam fungsi. Variabel di dalam kontainer tersebut akan memiliki _static lifetime_.

```zig
const std = @import("std");

test "static local variable" {
    try std.testing.expectEqual(1235, foo());
    try std.testing.expectEqual(1236, foo());
}

fn foo() i32 {
    const S = struct {
        var x: i32 = 1234;
    };
    S.x += 1;
    return S.x;
}
```

Meskipun `S` adalah struct lokal, `S.x` tetap hidup antar pemanggilan fungsi.

---

## Thread Local Variables

Dengan kata kunci `threadlocal`, setiap thread mendapatkan salinan variabelnya sendiri. Ini berguna untuk data yang tidak boleh dibagi antar thread.

```zig
const std = @import("std");
const assert = std.debug.assert;

threadlocal var x: i32 = 1234;

test "thread local storage" {
    const thread1 = try std.Thread.spawn(.{}, testTls, .{});
    const thread2 = try std.Thread.spawn(.{}, testTls, .{});
    testTls();
    thread1.join();
    thread2.join();
}

fn testTls() void {
    assert(x == 1234);
    x += 1;
    assert(x == 1235);
}
```

> **Peringatan:**
>
> - Pada _single-threaded builds_, semua variabel thread-local diperlakukan sebagai variabel tingkat kontainer biasa.
> - Variabel thread-local **tidak boleh** dideklarasikan dengan `const`.

---

## Local Variables

Variabel lokal muncul di dalam fungsi, blok `comptime`, atau blok `@cImport`. Aturan penting:

- Jika dideklarasikan `const`, nilainya tidak akan berubah setelah inisialisasi.
- Jika nilai inisialisasi suatu `const` adalah _comptime-known_, maka variabel tersebut juga _comptime-known_.

Contoh:

```zig
const std = @import("std");

pub fn main() void {
    const x: i32 = 10;
    var y: i32 = 20;
    y += x;
    std.debug.print("y = {d}\n", .{y}); // 30
}
```

---

## Comptime Variables

Variabel lokal dapat ditandai `comptime`. Konsekuensinya:

- Nilai variabel selalu _comptime-known_.
- Semua pembacaan dan penulisan terjadi **saat analisis semantik**, bukan saat runtime.
- Semua variabel yang dideklarasikan di dalam ekspresi `comptime` otomatis menjadi variabel `comptime`.

```zig
const std = @import("std");

test "comptime vars" {
    var x: i32 = 1;
    comptime var y: i32 = 1;

    x += 1;
    y += 1;

    try std.testing.expectEqual(2, x);
    try std.testing.expectEqual(2, y);

    if (y != 2) {
        // Tidak akan pernah dieksekusi karena y comptime-known,
        // kompiler akan menolak jika kondisi tidak terpenuhi.
        @compileError("wrong y value");
    }
}
```

> **Penting:** Variabel `comptime` sangat berguna untuk metaprogramming, evaluasi konstanta, dan optimasi.

---

## Extern dan Export (Linkage)

Untuk berinteraksi dengan kode eksternal (misalnya library C), Zig menyediakan:

- `extern` atau `@extern` — menautkan terhadap variabel yang diekspor dari objek lain.
- `export` atau `@export` — membuat variabel tersedia bagi objek lain saat waktu taut (link time).

Dalam kedua kasus, **tipe variabel harus kompatibel ABI C**.

Contoh:

```zig
const std = @import("std");

extern var errno: c_int;

pub fn main() void {
    std.debug.print("errno = {d}\n", .{errno});
}
```

Biasanya `extern` digunakan bersama `@cImport` untuk memanggil variabel dari header C.

---

## Rangkuman

1. Gunakan `const` untuk nilai immutable, `var` untuk mutable.
2. Variabel tidak boleh men-_shadow_ identifier dari scope luar.
3. Variabel tingkat kontainer berumur statis, urutannya bebas, dan nilai inisialisasi bersifat `comptime`.
4. Variabel lokal statis dapat dibuat dengan menempatkan kontainer di dalam fungsi.
5. `threadlocal` membuat variabel memiliki salinan terpisah per thread; tidak boleh `const`.
6. Variabel lokal `const` yang nilai inisialisasinya _comptime-known_ menjadi _comptime-known_.
7. Kualifikasi `comptime` memaksa variabel dievaluasi saat kompilasi.
8. `extern` dan `export` digunakan untuk linkage antar objek; tipe harus ABI C.

---

## Glosarium

- **Variabel** – Unit penyimpanan memori yang memiliki nama, tipe, dan nilai.
- **`const`** – Deklarasi variabel immutable; nilainya tidak dapat diubah setelah inisialisasi.
- **`var`** – Deklarasi variabel mutable; nilainya dapat diubah.
- **Scope** – Cakupan atau wilayah di mana sebuah identifier dapat diakses.
- **Shadowing** – Mendeklarasikan identifier dengan nama yang sama dengan identifier di scope luar, menutupinya.
- **Container Level Variable** – Variabel yang dideklarasikan di dalam kontainer dan memiliki static lifetime.
- **Static Lifetime** – Masa hidup variabel yang berlangsung selama program berjalan.
- **Thread-local** – Variabel yang memiliki salinan terpisah untuk setiap thread.
- **Comptime** – Waktu kompilasi; evaluasi dilakukan oleh kompiler, bukan saat runtime.
- **Linkage** – Proses menghubungkan simbol antar objek saat linking.
- **ABI C** – Antarmuka biner aplikasi yang kompatibel dengan C.
