---
title: Slice di Zig
desc: Memahami slice sebagai pasangan pointer dan panjang, pembuatan, akses, sentinel, dan keamanan bounds checking
zig-version: 0.16.0
---

# Slice di Zig

Slice adalah tipe data yang terdiri dari **pointer** dan **panjang** (length). Berbeda dengan array, panjang slice disimpan sebagai nilai runtime, bukan bagian dari tipe. Slice digunakan secara luas karena memberikan fleksibilitas dan keamanan: panjang selalu diketahui, sehingga akses di luar batas dapat dicegah.

**Ringkasan Cepat:**

- Slice = **pointer** + **panjang**.
- Panjang diketahui saat _runtime_, bukan kompilasi.
- Dibuat dari array, pointer, atau slice lain.
- Memiliki _bounds checking_ untuk keamanan.
- Direkomendasikan daripada pointer untuk sebagian besar kasus.
- Mendukung _slicing_ dan _slicing dengan sentinel_.
- Tipe: `[]T`, `[:x]T` (sentinel-terminated).
- Akses elemen dengan `slice[i]`, panjang dengan `slice.len`.
- Slice kosong dapat dibuat dengan `&.{}` atau `&[0]T{}`.

---

## Prinsip Dasar Slice

Slice adalah tipe data yang terdiri dari pointer dan panjang. Ini berbeda dengan array: panjang array merupakan bagian dari tipe dan diketahui saat kompilasi, sedangkan panjang slice disimpan sebagai nilai runtime. Keduanya dapat diakses melalui field `.len`.

Slice sering disebut _fat pointer_ karena membawa dua informasi: alamat elemen pertama (`ptr`) dan jumlah elemen (`len`).

Struktur internal slice dapat dibayangkan sebagai:

```zig
struct {
    ptr: [*]T,   // many-item pointer
    len: usize,  // panjang
}
```

### Perbedaan Array dan Slice

| Aspek            | Array `[N]T`                               | Slice `[]T`                                        |
| ---------------- | ------------------------------------------ | -------------------------------------------------- |
| Panjang          | Bagian dari tipe; diketahui saat kompilasi | Disimpan dalam field `len`; diketahui saat runtime |
| Penyimpanan      | Data dimiliki langsung                     | Hanya pointer dan panjang                          |
| Inisialisasi     | `[N]T{...}`                                | Dari array/pointer dengan slicing                  |
| Mutabilitas      | Tergantung deklarasi                       | Tergantung tipe elemen                             |
| Parameter fungsi | Butuh generik/comptime                     | Fleksibel, menerima panjang berapa pun             |
| Bounds checking  | Ada (via indeks)                           | Ada (via indeks)                                   |

---

## Membuat Slice

Slice dapat dibuat dari array, pointer, atau slice lain menggunakan sintaks _slicing_: `data[start..end]`. Jika `start` dan `end` diketahui saat kompilasi, hasilnya adalah pointer ke array (`*[N]T`), bukan slice. Untuk mendapatkan slice sejati, salah satu indeks harus _runtime-known_ (variabel).

Contoh dasar:

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;
const expectEqualSlices = std.testing.expectEqualSlices;

test "basic slices" {
    var array = [_]i32{ 1, 2, 3, 4 };
    var known_at_runtime_zero: usize = 0;
    _ = &known_at_runtime_zero;
    const slice = array[known_at_runtime_zero..array.len];

    // Inisialisasi alternatif menggunakan result location
    const alt_slice: []const i32 = &.{ 1, 2, 3, 4 };

    try expectEqualSlices(i32, slice, alt_slice);
    try expectEqual([]i32, @TypeOf(slice));
    try expectEqual(&array[0], &slice[0]);
    try expectEqual(array.len, slice.len);

    // Slicing dengan indeks comptime menghasilkan pointer ke array
    const array_ptr = array[0..array.len];
    try expectEqual(*[array.len]i32, @TypeOf(array_ptr));

    // Slice-by-length dengan slicing dua kali
    var runtime_start: usize = 1;
    _ = &runtime_start;
    const length = 2;
    const array_ptr_len = array[runtime_start..][0..length];
    try expectEqual(*[length]i32, @TypeOf(array_ptr_len));
}
```

> **Catatan:** `array[runtime_start..]` menghasilkan slice karena `runtime_start` tidak diketahui saat kompilasi. Kemudian `[0..length]` diterapkan pada slice tersebut untuk mendapatkan pointer ke array berukuran tetap.

---

## Akses Elemen dan Panjang

Slice mendukung akses elemen dengan `slice[i]` dan panjang dengan `slice.len`. Indeks dimulai dari 0.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "slice access" {
    var array = [_]i32{ 10, 20, 30, 40 };
    var start: usize = 0;
    _ = &start;
    const slice = array[start..];
    try expectEqual(4, slice.len);
    try expectEqual(10, slice[0]);
    try expectEqual(20, slice[1]);
}
```

---

## Slice Pointer

Pointer ke array (`*[N]T`) dapat di-slice seperti array. Hasilnya adalah slice atau pointer ke array tergantung pada indeks.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "slice pointer" {
    var array: [10]u8 = undefined;
    const ptr = &array;
    try expectEqual(*[10]u8, @TypeOf(ptr));

    var start: usize = 0;
    var end: usize = 5;
    _ = .{ &start, &end };
    const slice = ptr[start..end];
    try expectEqual([]u8, @TypeOf(slice));
    slice[2] = 3;
    try expectEqual(3, array[2]);

    // Slicing dengan indeks comptime menghasilkan pointer ke array
    const ptr2 = slice[2..3];
    try expectEqual(1, ptr2.len);
    try expectEqual(3, ptr2[0]);
    try expectEqual(*[1]u8, @TypeOf(ptr2));
}
```

---

## Slice untuk String

Zig tidak memiliki tipe string bawaan; string direpresentasikan sebagai slice `[]const u8` atau `[]u8`. Literal string dapat di-coerce menjadi slice.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;
const expectEqualStrings = std.testing.expectEqualStrings;
const fmt = std.fmt;

test "using slices for strings" {
    const hello: []const u8 = "hello";
    const world: []const u8 = "世界";

    var all_together: [100]u8 = undefined;
    var start: usize = 0;
    _ = &start;
    const all_together_slice = all_together[start..];
    const hello_world = try fmt.bufPrint(all_together_slice, "{s} {s}", .{ hello, world });

    try expectEqualStrings("hello 世界", hello_world);
}
```

> **Catatan:** String literal bertipe `*const [N:0]u8`, tetapi dapat di-coerce menjadi `[]const u8`. String di Zig biasanya diasumsikan UTF-8.

---

## Bounds Checking

Slice memiliki pemeriksaan batas (_bounds checking_). Akses di luar batas akan menyebabkan panic pada mode aman. Inilah salah satu alasan slice lebih disukai daripada pointer.

```zig
test "slice bounds" {
    var array = [_]i32{ 1, 2, 3, 4 };
    var start: usize = 0;
    _ = &start;
    const slice = array[start..];
    // slice[10] akan menyebabkan panic: index out of bounds
    // _ = slice[10];
}
```

> **Penting:** `slice.ptr` tidak memicu pemeriksaan keamanan, sedangkan `&slice[0]` akan memeriksa bahwa slice memiliki panjang > 0. Gunakan indeks pada slice untuk keamanan.

---

## Slice Kosong

Slice kosong dapat dibuat dengan beberapa cara:

- `&[0]u8{}` — pointer ke array kosong.
- `&.{}` — jika tipe diketahui, shorthand untuk slice kosong.
- `@as([]u8, &.{})` — dengan anotasi tipe eksplisit.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "empty slices" {
    const empty1 = &[0]u8{};
    const empty2: []u8 = &.{};
    try expectEqual(0, empty1.len);
    try expectEqual(0, empty2.len);
}
```

---

## Sentinel-Terminated Slices

Sintaks `[:x]T` adalah slice yang memiliki panjang runtime dan menjamin adanya nilai sentinel `x` pada indeks `len`. Tidak ada jaminan bahwa tidak ada sentinel sebelum posisi tersebut. Sentinel-terminated slice memungkinkan akses elemen pada indeks `len` (yaitu sentinel itu sendiri).

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "0-terminated slice" {
    const slice: [:0]const u8 = "hello";

    try expectEqual(5, slice.len);
    try expectEqual(0, slice[5]); // akses sentinel
}
```

### Membuat Sentinel-Terminated Slice

Gunakan sintaks slicing dengan penanda sentinel: `data[start..end :sentinel]`, di mana `data` dapat berupa many-item pointer, array, atau slice.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "0-terminated slicing" {
    var array = [_]u8{ 3, 2, 1, 0, 3, 2, 1, 0 };
    var runtime_length: usize = 3;
    _ = &runtime_length;
    const slice = array[0..runtime_length :0];

    try expectEqual([:0]u8, @TypeOf(slice));
    try expectEqual(3, slice.len);
}
```

### Sentinel Mismatch

Slicing dengan sentinel akan memeriksa bahwa elemen pada posisi sentinel benar-benar sama dengan nilai sentinel. Jika tidak, terjadi panic.

```zig
test "sentinel mismatch" {
    var array = [_]u8{ 3, 2, 1, 0 };
    var runtime_length: usize = 2;
    _ = &runtime_length;
    // Posisi indeks 2 berisi 1, bukan 0, sehingga panic
    // const slice = array[0..runtime_length :0];
}
```

> **Peringatan:** Pastikan elemen pada posisi sentinel sesuai dengan nilai yang dijanjikan. Jika tidak, program akan panic saat slicing (mode aman).

---

## Slice dan Pointer

Slice dan pointer many-item sangat erat. Slice dapat dianggap sebagai pasangan pointer many-item dan panjang. `slice.ptr` memberikan akses ke pointer many-item (`[*]T`), sementara `&slice[0]` memberikan pointer single-item ke elemen pertama.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "slice ptr" {
    var array = [_]i32{ 1, 2, 3, 4 };
    var start: usize = 0;
    _ = &start;
    const slice = array[start..];

    try expectEqual([*]i32, @TypeOf(slice.ptr));
    try expectEqual(*i32, @TypeOf(&slice[0]));
    try expectEqual(@intFromPtr(slice.ptr), @intFromPtr(&slice[0]));
}
```

---

## Slice-by-Length dengan Indeks Runtime

Untuk mendapatkan array pointer dengan panjang yang diketahui saat kompilasi dari awal yang hanya diketahui saat runtime, gunakan slicing dua kali: `data[runtime_start..][0..comptime_length]`.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "slice by length" {
    var array = [_]i32{ 1, 2, 3, 4, 5 };
    var runtime_start: usize = 1;
    _ = &runtime_start;
    const length = 2;
    const array_ptr_len = array[runtime_start..][0..length];
    try expectEqual(*[length]i32, @TypeOf(array_ptr_len));
    try expectEqual(2, array_ptr_len[0]);
    try expectEqual(3, array_ptr_len[1]);
}
```

---

## Rangkuman

- Slice adalah **pointer** + **panjang**.
- Panjang slice diketahui saat runtime, tidak seperti array.
- Slice dibuat dengan sintaks slicing.
- Slice memiliki _bounds checking_.
- Slice lebih disukai daripada pointer untuk keamanan.
- Mendukung sentinel-terminated slices (`[:x]T`).
- Pointer ke array dapat di-slice menjadi slice atau pointer array.
- Slice kosong dapat dibuat dengan beberapa cara.

---

## Glosarium

- **Slice** – Tipe data yang menyimpan pointer many-item dan panjang.
- **Fat pointer** – Istilah lain untuk slice karena menyimpan dua nilai.
- **Bounds checking** – Pemeriksaan batas indeks untuk mencegah akses di luar alokasi.
- **Sentinel** – Nilai khusus yang menandai akhir data.
- **Comptime** – Nilai atau ekspresi yang dievaluasi saat kompilasi.
- **Runtime-known** – Nilai yang baru diketahui saat program berjalan.

---

Dokumentasi resmi: [Zig Language Reference](https://ziglang.org/documentation/master/) dan [Zig Standard Library](https://ziglang.org/documentation/master/std/).
