---
title: Array di Zig
desc: Memahami array sebagai deretan elemen berukuran tetap, operasi, slicing, iterasi, dan interop dengan C
zig-version: 0.16.0
---

# Array di Zig

Array adalah kumpulan **N** elemen bertipe **T** yang tersimpan secara berdampingan di memori. Ukurannya **tetap** dan **diketahui saat kompilasi**. Setiap elemen dapat diakses menggunakan indeks (dimulai dari 0).

**Ringkasan Cepat:**

- Array adalah deretan elemen **berukuran tetap**.
- Tipe: `[N]T` dengan N panjang dan T tipe elemen.
- Ukuran diketahui saat kompilasi.
- Indeks dimulai dari 0.
- Elemen disimpan **berdampingan** di memori.
- Slicing menghasilkan **slice** (pointer + panjang).
- Gunakan `for` untuk iterasi elemen.

---

## Prinsip Dasar Array

Array adalah kumpulan **N** elemen bertipe **T** yang tersimpan secara berdampingan di memori. Ukurannya **tetap** dan **diketahui saat kompilasi**. Setiap elemen dapat diakses menggunakan indeks (dimulai dari 0).

> **Catatan:** Di Zig, array bukanlah tipe data yang "tumbuh" secara dinamis. Untuk koleksi dinamis, gunakan `std.ArrayList` atau slice yang dialokasikan di heap.

Array sangat efisien karena data disimpan kontigu, memungkinkan akses cepat dan prediktabilitas tinggi. Namun, karena ukurannya tetap, array kurang fleksibel untuk menampung jumlah data yang berubah-ubah.

---

## Deklarasi Array

Sintaks umum:

```zig
const nama_variabel: [N]T = .{ ... }; // N = jumlah elemen, T = tipe elemen
```

Contoh deklarasi dan inisialisasi:

```zig
const std = @import("std");

pub fn main() void {
    // Array 5 elemen u8
    const arr1: [5]u8 = .{ 'H', 'e', 'l', 'l', 'o' };
    // Array 3 elemen i32
    const arr2: [3]i32 = .{ 10, 20, 30 };
    // Array 4 elemen bool
    const arr3: [4]bool = .{ true, false, true, true };

    std.debug.print("{d}\n", .{arr1.len}); // 5
}
```

> **Tips:** Gunakan `const` untuk array yang tidak berubah, `var` untuk array yang elemennya dapat diubah setelah inisialisasi.

### Inisialisasi dengan Nilai yang Sama

Gunakan sintaks `.{value} ** N` untuk mengisi semua elemen dengan nilai sama.

```zig
const std = @import("std");

pub fn main() void {
    const zeros: [5]u8 = .{0} ** 5; // semua elemen 0
    const dots: [3]u8 = .{'.'} ** 3; // semua elemen '.'

    std.debug.print("{any}\n", .{zeros}); // { 0, 0, 0, 0, 0 }
    std.debug.print("{any}\n", .{dots});  // { '.', '.', '.' }
}
```

### Inisialisasi dengan Ekspresi atau Fungsi

Elemen array dapat diinisialisasi dengan ekspresi yang dievaluasi pada saat kompilasi atau runtime.

```zig
const std = @import("std");

fn square(x: i32) i32 {
    return x * x;
}

pub fn main() void {
    // Menggunakan fungsi untuk mengisi array
    const squares = [_]i32{ square(1), square(2), square(3) };
    std.debug.print("{any}\n", .{squares}); // { 1, 4, 9 }
}
```

Untuk array yang lebih besar, Anda dapat memanfaatkan blok `init` atau perulangan comptime.

---

## Akses Elemen

Akses elemen menggunakan indeks:

```zig
const arr = [3]i32{ 11, 22, 33 };
const pertama = arr[0]; // 11
const kedua   = arr[1]; // 22
const ketiga  = arr[2]; // 33
```

Indeks dihitung dari **0**. Mengakses di luar batas (misal `arr[3]`) akan menyebabkan panic saat mode Debug/ReleaseSafe.

```zig
const arr = [3]i32{ 1, 2, 3 };
// var x = arr[3]; // PANIC: index out of bounds
```

### Mutabilitas Elemen

Gunakan `var` untuk array yang bisa diubah elemennya.

```zig
var arr: [3]i32 = .{ 1, 2, 3 };
arr[0] = 99;
std.debug.print("{any}\n", .{arr}); // { 99, 2, 3 }
```

---

## Iterasi Array

Gunakan `for` untuk mengiterasi elemen array.

```zig
const arr = [4]u8{ 10, 20, 30, 40 };
for (arr) |nilai| {
    std.debug.print("{d} ", .{nilai});
}
std.debug.print("\n", .{});
// Output: 10 20 30 40
```

Untuk mendapatkan indeks sekaligus nilai:

```zig
const arr = [4]u8{ 10, 20, 30, 40 };
for (arr, 0..) |nilai, indeks| {
    std.debug.print("[{}] = {d}\n", .{ indeks, nilai });
}
// [0] = 10
// [1] = 20
// [2] = 30
// [3] = 40
```

Iterasi dengan pointer untuk memodifikasi elemen:

```zig
var arr = [4]i32{ 1, 2, 3, 4 };
for (&arr) |*x| {
    x.* += 1;
}
std.debug.print("{any}\n", .{arr}); // { 2, 3, 4, 5 }
```

---

## Slicing Array

Array dapat di-_slice_ untuk menghasilkan **slice** (`[]T`), yaitu view sebagian dari array tanpa menyalin data.

```zig
const arr = [5]u8{ 'H', 'e', 'l', 'l', 'o' };
const slice: []const u8 = arr[0..3]; // "Hel"
std.debug.print("{s}\n", .{slice}); // Hel
```

> **Catatan:** Slice menyimpan **pointer** ke elemen pertama dan **panjang**. Slice tidak memiliki data sendiri; ia hanya "melihat" ke array asli.

Untuk memperoleh slice penuh dari array, gunakan `arr[0..]` atau `arr[0..arr.len]`.

Array dapat diubah menjadi slice karena ukuran diketahui saat kompilasi.

Perbedaan antara slice dan array penting dipahami: slice memiliki panjang runtime, sedangkan array panjangnya tetap dan merupakan bagian dari tipe.

---

## Array Multidimensi

Array dapat memiliki lebih dari satu dimensi.

```zig
const matriks: [2][3]i32 = .{
    .{ 1, 2, 3 },
    .{ 4, 5, 6 },
};

const nilai = matriks[1][0]; // 4

// Iterasi elemen
for (matriks) |baris| {
    for (baris) |kolom| {
        std.debug.print("{d} ", .{kolom});
    }
    std.debug.print("\n", .{});
}
```

Inisialisasi array multidimensi dengan nilai yang sama:

```zig
const all_zero: [4][5]f32 = .{.{0} ** 5} ** 4;
std.debug.print("{any}\n", .{all_zero[0][0]}); // 0
```

Akses elemen dapat menggunakan indeks bertingkat: `matriks[baris][kolom]`.

---

## Sentinel-Terminated Array

Zig mendukung array dengan **sentinel**, yaitu nilai khusus yang ditempatkan setelah elemen terakhir, biasanya untuk kompatibilitas dengan C (misalnya null-terminated string).

Sintaks: `[N:x]T`, di mana `x` adalah nilai sentinel.

```zig
const std = @import("std");

test "0-terminated sentinel array" {
    const array: [4:0]u8 = .{ 1, 2, 3, 4 };

    try std.testing.expect(@TypeOf(array) == [4:0]u8);
    try std.testing.expect(array.len == 4);
    try std.testing.expect(array[4] == 0); // akses sentinel
}
```

Kelebihan sentinel array adalah kita dapat langsung menggunakannya sebagai pointer C yang mengharapkan sentinel (misalnya `[*:0]const u8`). Namun, perlu diingat bahwa sentinel tidak termasuk dalam `len` array.

---

## Destructuring Array

Array dapat di-**destructuring**, artinya memecah array menjadi variabel individu.

```zig
const pos = [_]i32{ 1, 2 };
const x, const y = pos;
std.debug.print("x={}, y={}\n", .{ x, y }); // x=1, y=2
```

Destructuring sangat berguna ketika berurusan dengan koordinat, warna, atau tuple-like data.

---

## Array di Compile-Time

Karena ukuran array diketahui saat kompilasi, Zig memungkinkan penggunaan array di blok `comptime` untuk menghasilkan data secara statis.

```zig
const std = @import("std");

const Point = struct {
    x: i32,
    y: i32,
};

var fancy_array = init: {
    var initial_value: [10]Point = undefined;
    for (&initial_value, 0..) |*pt, i| {
        pt.* = Point{ .x = @intCast(i), .y = @intCast(i * 2) };
    }
    break :init initial_value;
};

pub fn main() void {
    std.debug.print("{any}\n", .{fancy_array[4]});
}
```

Blok `init` memungkinkan kita mengisi array secara imperatif pada saat kompilasi, yang sangat bermanfaat untuk lookup table atau konfigurasi.

---

## Array dalam Tipe Data Lain

Array dapat menjadi field dalam struct atau union.

```zig
const Point = struct {
    coords: [2]f32,
};

pub fn main() void {
    const p = Point{ .coords = .{ 1.5, -2.5 } };
    std.debug.print("{any}\n", .{p.coords});
}
```

Hal yang sama berlaku untuk union, tetapi perlu diingat bahwa union hanya menyimpan satu field pada satu waktu.

---

## Array vs Slice

| Fitur              | Array `[N]T`                         | Slice `[]T`                            |
| ------------------ | ------------------------------------ | -------------------------------------- |
| Ukuran             | Tetap, diketahui saat kompilasi      | Dinamis, diketahui saat runtime        |
| Penyimpanan        | Data dimiliki langsung               | Hanya pointer + panjang                |
| Mutabilitas elemen | Tergantung deklarasi (`const`/`var`) | Tergantung tipe elemen (`const`/`var`) |
| Alokasi            | Biasanya di stack (atau statis)      | Bisa menunjuk ke mana pun              |
| Fungsi parameter   | Harus tahu N (generik)               | Fleksibel dengan panjang bebas         |

> **Peringatan:** Parameter fungsi yang menerima slice lebih disukai karena tidak terikat pada panjang tetap.

---

## Array sebagai Parameter Fungsi

Karena ukuran array bagian dari tipe, parameter fungsi harus menyebutkan N atau menggunakan slice.

Menggunakan slice sebagai parameter:

```zig
const std = @import("std");

fn sum(data: []const i32) i32 {
    var total: i32 = 0;
    for (data) |x| total += x;
    return total;
}

pub fn main() void {
    const arr = [4]i32{ 1, 2, 3, 4 };
    const hasil = sum(arr[0..]);
    std.debug.print("{d}\n", .{hasil}); // 10
}
```

Untuk mempertahankan informasi panjang, gunakan parameter array dengan `comptime`:

```zig
const std = @import("std");

fn printArray(comptime N: usize, arr: [N]i32) void {
    std.debug.print("[", .{});
    for (arr, 0..) |x, i| {
        if (i > 0) std.debug.print(", ", .{});
        std.debug.print("{d}", .{x});
    }
    std.debug.print("]\n", .{});
}

pub fn main() void {
    const arr1 = [3]i32{ 1, 2, 3 };
    const arr2 = [5]i32{ 10, 20, 30, 40, 50 };
    printArray(arr1.len, arr1);
    printArray(arr2.len, arr2);
}
```

---

## Alokasi Array di Heap

Array berukuran besar atau yang ukurannya ditentukan saat runtime perlu dialokasikan di heap menggunakan allocator.

```zig
const std = @import("std");

pub fn main() !void {
    var gpa = std.heap.GeneralPurposeAllocator(.{}){};
    defer _ = gpa.deinit();
    const allocator = gpa.allocator();

    // Alokasi array 10 i32 di heap
    const arr = try allocator.alloc(i32, 10);
    defer allocator.free(arr);

    // Inisialisasi
    for (arr, 0..) |*x, i| {
        x.* = @intCast(i * i);
    }

    std.debug.print("{any}\n", .{arr});
    // { 0, 1, 4, 9, 16, 25, 36, 49, 64, 81 }
}
```

> **Catatan:** Hasil `allocator.alloc` adalah slice `[]i32`, bukan array `[N]i32`. Untuk mendapatkan array berukuran tetap, gunakan `std.array.ArrayList` atau salin ke variabel array.

---

## Array dan Interop dengan C

Array Zig dapat digunakan untuk berkomunikasi dengan fungsi C. Sentinel array dan pointer sering dipakai.

```zig
const std = @import("std");

pub extern "c" fn printf(format: [*:0]const u8, ...) c_int;

pub fn main() void {
    const msg = "Hello, world!\n"; // string literal adalah array sentinel
    _ = printf(msg);
}
```

Perhatikan bahwa string literal di Zig adalah array sentinel dengan tipe `*const [N:0]u8`, yang dapat langsung digunakan sebagai parameter C.

---

## Kesimpulan

1. Array = deretan tetap elemen dengan tipe sama.
2. Tipe ditulis `[N]T`, ukuran diketahui saat kompilasi.
3. Indeks mulai 0, akses di luar batas panic.
4. Gunakan `for` untuk iterasi.
5. Slicing menghasilkan slice (pointer + panjang) tanpa menyalin.
6. Untuk koleksi dinamis gunakan alokasi heap atau `ArrayList`.
7. Parameter fungsi sebaiknya slice agar fleksibel.
8. Array sentinel berguna untuk interop C.

---

## Glosarium

- **Array** – Kumpulan elemen berukuran tetap yang disimpan secara berurutan di memori.
- **Slice** – Tipe data yang berisi pointer ke elemen pertama dan panjang; digunakan untuk merepresentasikan sebagian dari array atau data teralokasi.
- **Sentinel** – Nilai khusus yang ditempatkan setelah elemen terakhir array/pointer untuk menandai akhir data, sering dipakai dalam interop C.
- **Destructuring** – Memecah struktur data (seperti array) menjadi variabel individu.
- **Comptime** – Eksekusi kode pada saat kompilasi; memungkinkan inisialisasi array secara statis.
- **Multidimensi** – Array yang memiliki lebih dari satu dimensi (array di dalam array).
- **Allocator** – Komponen yang bertanggung jawab mengelola alokasi dan dealokasi memori.

---

Dokumentasi resmi: [Zig Language Reference](https://ziglang.org/documentation/master/), [Zig Standard Library](https://ziglang.org/documentation/master/std/), dan [Zig Arrays Documentation](https://ziglang.org/documentation/master/#Arrays).
