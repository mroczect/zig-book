---
title: Pointer di Zig
desc: Memahami pointer di Zig: jenis pointer, operasi, alignment, volatile, sentinel, dan konversi
zig-version: 0.16.0
---

# Pointer di Zig

Pointer adalah tipe data yang menyimpan **alamat memori**. Di Zig, pointer berperan penting dalam manajemen memori manual, interoperabilitas C, dan akses data berkinerja tinggi. Zig membedakan pointer berdasarkan jumlah elemen yang ditunjuk dan atribut seperti alignment, sentinel, dan volatilitas.

Pointer digunakan untuk:

- Mengakses data tanpa menyalin.
- Memodifikasi nilai melalui referensi.
- Melakukan aritmetika alamat.
- Berinteraksi dengan perangkat keras (MMIO).
- Mendukung struktur data dinamis.

**Ringkasan Cepat:**

- Zig memiliki dua jenis pointer: **single-item** dan **many-item**.
- Sintaks: `*T`, `[*]T`, `*[N]T`, `[]T`.
- Gunakan `&x` untuk mengambil alamat, `ptr.*` untuk dereferensi.
- Pointer many-item mendukung aritmetika pointer.
- Slice lebih disukai karena memiliki bounds checking.
- Pointer dapat bekerja saat kompilasi (comptime).
- Konversi integer ke pointer memakai `@ptrFromInt`, kebalikannya `@intFromPtr`.
- `@ptrCast` untuk mengubah tipe elemen pointer.
- Atribut `volatile` untuk MMIO.
- Atribut `align` untuk menentukan alignment.
- Atribut `allowzero` untuk pointer dengan alamat nol.
- Pointer sentinel `[*:x]T` melindungi dari overread.

---

## Prinsip Dasar Pointer

Pointer adalah tipe data yang menyimpan alamat memori. Zig memiliki dua jenis pointer utama: single-item pointer dan many-item pointer. Single-item pointer menunjuk tepat satu item, sedangkan many-item pointer menunjuk sejumlah item yang tidak diketahui.

Pointer digunakan untuk mengakses data tanpa menyalin, memodifikasi nilai melalui referensi, melakukan aritmetika alamat, berinteraksi dengan perangkat keras, dan mendukung struktur data dinamis.

---

## Jenis Pointer

Zig memiliki beberapa sintaks pointer:

| Sintaks | Deskripsi                                      | Kemampuan                                                                            |
| ------- | ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| `*T`    | Single-item pointer ke tepat satu item         | Dereferensi `ptr.*`, slice `ptr[0..1]`, subtraction `ptr - ptr`                      |
| `[*]T`  | Many-item pointer ke jumlah item tak diketahui | Index `ptr[i]`, slice `ptr[start..end]`, pointer arithmetic `ptr + int`, subtraction |
| `*[N]T` | Pointer ke array N item                        | Index `array_ptr[i]`, slice `array_ptr[start..end]`, property `.len`, subtraction    |
| `[]T`   | Slice (fat pointer = `[*]T` + panjang)         | Index `slice[i]`, slice `slice[start..end]`, property `.len`                         |

> **Catatan:** `T` harus memiliki ukuran yang diketahui saat kompilasi. Tipe opaque seperti `anyopaque` tidak dapat digunakan langsung.

---

## Mengambil Alamat dan Dereferensi

Gunakan `&x` untuk mendapatkan **single-item pointer** ke variabel `x`. Untuk mengakses nilai yang ditunjuk, gunakan sintaks dereferensi `ptr.*`.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "address of syntax" {
    const x: i32 = 1234;
    const x_ptr = &x;

    try expectEqual(1234, x_ptr.*);
    try expectEqual(*const i32, @TypeOf(x_ptr));

    var y: i32 = 5678;
    const y_ptr = &y;
    try expectEqual(*i32, @TypeOf(y_ptr));
    y_ptr.* += 1;
    try expectEqual(5679, y_ptr.*);
}
```

> **Penting:** Alamat dari variabel `const` menghasilkan `*const T`, sedangkan variabel `var` menghasilkan `*T`.

---

## Pointer ke Elemen Array

Mengambil alamat elemen array memberikan single-item pointer yang tidak mendukung aritmetika pointer.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "pointer array access" {
    var array = [_]u8{ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 };
    const ptr = &array[2];
    try expectEqual(*u8, @TypeOf(ptr));

    try expectEqual(3, array[2]);
    ptr.* += 1;
    try expectEqual(4, array[2]);
}
```

---

## Slice Syntax pada Pointer

Pointer single-item dapat diubah menjadi pointer array atau many-item menggunakan sintaks slice.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "slice syntax" {
    var x: i32 = 1234;
    const x_ptr = &x;

    const x_array_ptr = x_ptr[0..1];
    try expectEqual(*[1]i32, @TypeOf(x_array_ptr));

    const x_many_ptr: [*]i32 = x_array_ptr;
    try expectEqual(1234, x_many_ptr[0]);
}
```

> **Catatan:** `ptr[0..1]` menghasilkan `*[1]T`, yang dapat di-coerce menjadi `[*]T`.

---

## Pointer Arithmetic

Zig mendukung aritmetika pointer pada **many-item pointer** (`[*]T`). Operasi dilakukan dalam satuan elemen, bukan byte.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "pointer arithmetic with many-item pointer" {
    const array = [_]i32{ 1, 2, 3, 4 };
    var ptr: [*]const i32 = &array;

    try expectEqual(1, ptr[0]);
    ptr += 1;
    try expectEqual(2, ptr[0]);

    try expectEqual(ptr[1..], ptr + 1);

    try expectEqual(1, &ptr[1] - &ptr[0]);
}
```

> **Peringatan:** Jangan langsung menaikkan `ptr` pada slice, karena panjang slice tidak ikut diperbarui dan dapat menyebabkan kondisi tidak valid.

```zig
test "pointer arithmetic with slices" {
    var array = [_]i32{ 1, 2, 3, 4 };
    var slice = array[0..array.len];

    slice.ptr += 1; // slice dalam kondisi tidak valid
    // slice.len masih 4, tetapi ptr menunjuk elemen kedua
}
```

> **Tips:** Untuk menggeser awal slice, gunakan slicing ulang: `slice = slice[1..]`.

---

## Mengapa Slice Lebih Disukai?

Slice memiliki **bounds checking** sehingga lebih aman daripada pointer. Dengan slice, Anda terhindar dari _buffer overflow_ dan kesalahan indeks.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "pointer slicing" {
    var array = [_]u8{ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 };
    var start: usize = 2;
    _ = &start;
    const slice = array[start..4];
    try expectEqual(2, slice.len);

    try expectEqual(4, array[3]);
    slice[1] += 1;
    try expectEqual(5, array[3]);
}
```

---

## Pointer di Compile-Time

Pointer dapat digunakan saat kompilasi selama tidak bergantung pada layout memori yang tidak terdefinisi.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "comptime pointers" {
    comptime {
        var x: i32 = 1;
        const ptr = &x;
        ptr.* += 1;
        x += 1;
        try expectEqual(3, ptr.*);
    }
}
```

---

## Konversi Integer ke Pointer dan Sebaliknya

Gunakan `@ptrFromInt` untuk mengubah alamat integer menjadi pointer, dan `@intFromPtr` untuk mengubah pointer menjadi integer.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "@intFromPtr and @ptrFromInt" {
    const ptr: *i32 = @ptrFromInt(0xdeadbee0);
    const addr = @intFromPtr(ptr);
    try expectEqual(usize, @TypeOf(addr));
    try expectEqual(0xdeadbee0, addr);
}
```

> **Catatan:** Konversi ini juga dapat dilakukan di comptime selama pointer tidak pernah di-dereferensi.

---

## Pointer Casting

`@ptrCast` mengubah tipe elemen pointer. Ini dapat menyebabkan _Illegal Behavior_ jika tidak hati-hati. Gunakan alternatif yang lebih aman jika ada.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "pointer casting" {
    const bytes align(@alignOf(u32)) = [_]u8{ 0x12, 0x12, 0x12, 0x12 };
    const u32_ptr: *const u32 = @ptrCast(&bytes);
    try expectEqual(0x12121212, u32_ptr.*);

    // Alternatif yang lebih baik: gunakan std.mem.bytesAsSlice
    const u32_value = std.mem.bytesAsSlice(u32, bytes[0..])[0];
    try expectEqual(0x12121212, u32_value);

    // Atau gunakan @bitCast
    try expectEqual(0x12121212, @as(u32, @bitCast(bytes)));
}
```

> **Tips:** Gunakan `std.mem.bytesAsSlice` atau `@bitCast` jika memungkinkan, karena lebih aman daripada `@ptrCast`.

Pointer memiliki field `child` yang menunjukkan tipe elemen yang ditunjuk.

```zig
test "pointer child type" {
    try expectEqual(u32, @typeInfo(*u32).pointer.child);
}
```

---

## Volatile

Beban dan simpan diasumsikan tidak memiliki efek samping. Untuk akses **Memory Mapped Input/Output (MMIO)**, gunakan `volatile`.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "volatile" {
    const mmio_ptr: *volatile u8 = @ptrFromInt(0x12345678);
    try expectEqual(*volatile u8, @TypeOf(mmio_ptr));
}
```

> **Peringatan:** `volatile` tidak berkaitan dengan konkurensi atau atomics. Gunakan atomics untuk sinkronisasi antar thread.

---

## Alignment

Setiap tipe memiliki **alignment** — jumlah byte sehingga alamat memori harus habis dibagi angka tersebut. Gunakan `@alignOf` untuk mengetahuinya.

```zig
const std = @import("std");
const expect = std.testing.expect;
const expectEqual = std.testing.expectEqual;

test "variable alignment" {
    var x: i32 = 1234;
    try expectEqual(*i32, @TypeOf(&x));
    try expect(@intFromPtr(&x) % @alignOf(i32) == 0);

    const ptr: *align(@alignOf(i32)) i32 = &x;
    try expectEqual(1234, ptr.*);
}
```

Pointer dengan alignment lebih besar dapat di-coerce ke alignment lebih kecil, tetapi tidak sebaliknya.

Anda dapat menentukan alignment pada variabel dan fungsi:

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

var foo: u8 align(4) = 100;

test "global variable alignment" {
    try expectEqual(4, @typeInfo(@TypeOf(&foo)).pointer.alignment);
    try expectEqual(*align(4) u8, @TypeOf(&foo));
    const as_pointer_to_array: *align(4) [1]u8 = &foo;
    const as_slice: []align(4) u8 = as_pointer_to_array;
    const as_unaligned_slice: []u8 = as_slice;
    try expectEqual(100, as_unaligned_slice[0]);
}

fn derp() align(@sizeOf(usize) * 2) i32 { return 1234; }
fn noop1() align(1) void {}
fn noop4() align(4) void {}

test "function alignment" {
    try expectEqual(1234, derp());
    try expectEqual(fn () i32, @TypeOf(derp));
    try expectEqual(*align(@sizeOf(usize) * 2) const fn () i32, @TypeOf(&derp));

    noop1();
    try expectEqual(fn () void, @TypeOf(noop1));
    try expectEqual(*align(1) const fn () void, @TypeOf(&noop1));

    noop4();
    try expectEqual(fn () void, @TypeOf(noop4));
    try expectEqual(*align(4) const fn () void, @TypeOf(&noop4));
}
```

---

## @alignCast

Untuk mengubah pointer atau slice dengan alignment kecil menjadi alignment lebih besar, gunakan `@alignCast`. Ini tidak melakukan operasi runtime, tetapi menyisipkan pemeriksaan keamanan.

```zig
const std = @import("std");

test "pointer alignment safety" {
    var array align(4) = [_]u32{ 0x11111111, 0x11111111 };
    const bytes = std.mem.sliceAsBytes(array[0..]);
    try std.testing.expectEqual(0x11111111, foo(bytes));
}

fn foo(bytes: []u8) u32 {
    const slice4 = bytes[1..5];
    const int_slice = std.mem.bytesAsSlice(u32, @as([]align(4) u8, @alignCast(slice4)));
    return int_slice[0];
}
```

> **Peringatan:** Menggunakan `@alignCast` pada pointer yang sebenarnya tidak memenuhi alignment akan menyebabkan panic.

---

## allowzero

Atribut `allowzero` memungkinkan pointer memiliki alamat nol. Hanya diperlukan pada target OS _freestanding_ di mana alamat nol dapat dipetakan. Untuk null pointer biasa, gunakan **Optional Pointers**.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "allowzero" {
    var zero: usize = 0;
    _ = &zero;
    const ptr: *allowzero i32 = @ptrFromInt(zero);
    try expectEqual(0, @intFromPtr(ptr));
}
```

> **Catatan:** Jika pointer tidak memiliki atribut `allowzero`, `@ptrFromInt(0)` akan menyebabkan panic _Pointer Cast Invalid Null_.

---

## Sentinel-Terminated Pointers

Sintaks `[*:x]T` menggambarkan pointer yang panjangnya ditentukan oleh nilai sentinel. Ini memberikan perlindungan terhadap _buffer overflow_ dan _overreads_.

Contoh penggunaan dengan `printf`:

```zig
const std = @import("std");

pub extern "c" fn printf(format: [*:0]const u8, ...) c_int;

pub fn main() anyerror!void {
    _ = printf("Hello, world!\n"); // OK

    const msg = "Hello, world!\n";
    const non_null_terminated_msg: [msg.len]u8 = msg.*;
    // _ = printf(&non_null_terminated_msg); // ERROR: expected [*:0]const u8
}
```

> **Peringatan:** Pointer sentinel menuntut adanya nilai sentinel pada posisi akhir. Jika tidak, akan terjadi error kompilasi.

---

## Optional Pointers

Pointer dapat bersifat opsional menggunakan `?*T`. Ini memungkinkan pointer bernilai `null` tanpa memerlukan `allowzero`.

```zig
const std = @import("std");

pub fn main() void {
    var x: i32 = 10;
    var p: ?*i32 = &x;
    if (p) |ptr| {
        ptr.* += 5;
    }
    std.debug.print("{d}\n", .{x}); // 15
}
```

---

## Rangkuman

- Zig memiliki single-item pointer `*T` dan many-item pointer `[*]T`.
- Gunakan `&` untuk mengambil alamat, `.*` untuk dereferensi.
- Pointer many-item mendukung aritmetika pointer.
- Slice lebih aman karena memiliki bounds checking.
- Pointer dapat digunakan di comptime.
- Konversi integer↔pointer memakai `@ptrFromInt` dan `@intFromPtr`.
- `@ptrCast` untuk mengubah tipe elemen; gunakan alternatif jika ada.
- `volatile` untuk MMIO.
- Alignment dapat diatur dengan `align` dan `@alignCast`.
- `allowzero` hanya untuk alamat nol di target khusus.
- Pointer sentinel melindungi dari overread.
- Optional pointer untuk representasi null.

---

## Glosarium

- **Pointer** – Variabel yang menyimpan alamat memori.
- **Dereference** – Mengakses nilai yang ditunjuk pointer dengan `.*`.
- **Many-item pointer** – Pointer ke banyak item, mendukung aritmetika.
- **Single-item pointer** – Pointer ke satu item.
- **Slice** – Fat pointer yang berisi pointer many-item dan panjang.
- **Alignment** – Batasan alamat memori agar suatu tipe dapat diakses.
- **Volatile** – Atribut pointer yang mencegah optimasi agresif untuk MMIO.
- **Sentinel** – Nilai khusus yang menandai akhir data.
- **Optional pointer** – Pointer yang dapat bernilai null.
- **Comptime** – Evaluasi pada saat kompilasi.

---

Dokumentasi resmi: [Zig Language Reference](https://ziglang.org/documentation/master/) dan [Zig Standard Library](https://ziglang.org/documentation/master/std/).
