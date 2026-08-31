---
title: String di Zig
desc: Memahami string sebagai slice byte, operasi, dan alokasi
zig-version: 0.16.0
---

# String di Zig

Zig **tidak memiliki tipe string bawaan**. String hanyalah konvensi: deretan byte (`u8`) yang merepresentasikan teks. Tidak ada alokasi otomatis, garbage collector, atau biaya tersembunyi. Kamu memegang kendali penuh atas alokasi, masa hidup, dan mutabilitas.

**Ringkasan Cepat:**

- String = deretan byte `[]const u8`.
- Literal bertipe `*const [N:0]u8`.
- Gunakan `std.mem`, `std.fmt`, `std.ascii`, `std.unicode`.
- Indeks string bekerja per **byte**, bukan per karakter Unicode.

---

## Empat Pilar Representasi

| Tipe    | Deskripsi                              |
| ------- | -------------------------------------- |
| `u8`    | Integer 8-bit tak bertanda; satu byte. |
| `[N]u8` | Array tetap berisi N byte.             |
| `*T`    | Pointer ke alamat memori.              |
| `[]T`   | Slice (fat pointer) berisi ptr + len.  |

---

## String Literal

Menulis `"Hello"` membuat kompiler:

1. Menyimpan byte `[H][e][l][l][o][\0]` di memori read-only.
2. Menghasilkan nilai bertipe **`*const [5:0]u8`**.

Arti `*const [5:0]u8`:

- `[5:0]u8` → array 5 byte dengan sentinel `\0` tepat setelah elemen terakhir (tidak dihitung dalam `len`).
- `*const` → pointer konstan ke array tersebut.

### Representasi Memori

```
Alamat:  0x1000   0x1001   0x1002   0x1003   0x1004   0x1005
Isi:     'H'      'e'      'l'      'l'      'o'      null(0)
Indeks:   0        1        2        3        4        (sentinel)
```

### Contoh Pembuktian Tipe

```zig
const std = @import("std");

pub fn main() void {
    const msg = "Hello";
    std.debug.print("{s}\n", .{@typeName(@TypeOf(msg))}); // *const [5:0]u8
    std.debug.print("{d}\n", .{msg.len});                 // 5
    std.debug.print("{c}\n", .{msg[0]});                  // 'H'
}
```

---

## Slice `[]const u8`

Representasi string yang **paling disarankan** karena:

- Panjang selalu diketahui → aman dari buffer overflow.
- Bisa menunjuk ke potongan string tanpa menyalin data.
- Diterima oleh semua fungsi di `std.mem`, `std.fmt`, `std.io`.

> **Tips:** Gunakan `[]const u8` untuk parameter fungsi dan penyimpanan string umum.

### Membuat Slice dari String Literal

**Dengan anotasi tipe eksplisit:**

```zig
const s1: []const u8 = "Hello";
```

**Dengan slicing eksplisit:**

```zig
const lit = "Hello";
const s2 = lit[0..lit.len];   // []const u8
```

### Struktur Internal Slice

Slice dapat dibayangkan sebagai struct kecil ini:

```zig
struct {
    ptr: [*]const u8,  // pointer ke byte pertama
    len: usize,        // jumlah byte
}
```

### Perbandingan Pointer vs Slice

| Fitur              | `*const [N:0]u8`             | `[]const u8`                   |
| ------------------ | ---------------------------- | ------------------------------ |
| Data yang disimpan | Alamat array                 | Alamat + panjang               |
| Panjang            | Diketahui saat kompilasi (N) | Diketahui saat runtime (`len`) |
| Sentinel null      | Dijamin ada                  | Tidak dijamin; diabaikan       |
| Akses panjang      | `msg.len` (auto-deref)       | `slice.len` langsung           |
| Fleksibilitas      | Hanya array utuh             | Bisa potongan mana pun         |
| Tujuan utama       | Interop C / FFI              | Pemrosesan string umum         |

---

## Mutabilitas

String literal bersifat **read-only**, tidak dapat diubah.

```zig
const s = "Hello";
s[0] = 'h'; // ERROR: cannot assign to constant
```

Slice `[]const u8` juga immutable terhadap data yang ditunjuk, tetapi variabel slice bisa diubah untuk menunjuk string lain jika dideklarasikan dengan `var`:

```zig
var text: []const u8 = "Hello";
text = "World";        // OK
// text[0] = 'w';     // ERROR: elemen slice const
```

Untuk string yang **bisa diubah isinya**, gunakan buffer `[]u8` dengan alokasi eksplisit.

### Buffer dan Modifikasi

Salin string literal ke buffer mutable lalu modifikasi:

```zig
const std = @import("std");

pub fn main() void {
    var buf: [4]u8 = undefined;
    @memcpy(&buf, "Halo");
    buf[0] = 'h';
    std.debug.print("{s}\n", .{buf[0..]}); // halo
}
```

> **Catatan:** Perbedaan karakter dan string:
>
> - `'h'` → character literal, tipe `u8`, nilai 104.
> - `"h"` → string literal, tipe `*const [1:0]u8` (pointer).

---

## Operasi String Penting

Semua operasi string menggunakan modul `std.mem` (manipulasi memori), `std.fmt` (format string), dan `std.ascii` (utilitas ASCII).

### Perbandingan & Pencarian

| Fungsi                    | Kegunaan                     | Contoh                                               |
| ------------------------- | ---------------------------- | ---------------------------------------------------- |
| `std.mem.eql`             | Membandingkan dua slice byte | `std.mem.eql(u8, "abc", "abc")` → true               |
| `std.mem.indexOfScalar`   | Mencari posisi byte tertentu | `std.mem.indexOfScalar(u8, "hello", 'e')` → 1        |
| `std.mem.startsWith`      | Memeriksa awalan             | `std.mem.startsWith(u8, "zig", "zi")` → true         |
| `std.mem.endsWith`        | Memeriksa akhiran            | `std.mem.endsWith(u8, "zig", "ig")` → true           |
| `std.mem.count`           | Menghitung byte yang cocok   | `std.mem.count(u8, "banana", 'a')` → 3               |
| `std.mem.indexOf`         | Mencari sub-slice            | `std.mem.indexOf(u8, "hello zig", "zig")` → 6        |
| `std.mem.lastIndexOf`     | Mencari dari belakang        | `std.mem.lastIndexOfScalar(u8, "banana", 'a')` → 5   |
| `std.mem.containsAtLeast` | Memeriksa jumlah minimal     | `std.mem.containsAtLeast(u8, "aaaa", 'a', 3)` → true |

**Contoh memotong kata pertama:**

```zig
const std = @import("std");

pub fn main() void {
    const quote: []const u8 = "Hello Zig!";
    if (std.mem.indexOfScalar(u8, quote, ' ')) |space_pos| {
        const first_word = quote[0..space_pos];
        std.debug.print("Kata pertama: {s}\n", .{first_word}); // "Hello"
    }
}
```

### Transformasi & Pemrosesan

| Fungsi              | Kegunaan                             | Contoh                                              |
| ------------------- | ------------------------------------ | --------------------------------------------------- |
| `std.mem.trim`      | Menghapus karakter di awal/akhir     | `std.mem.trim(u8, "  hi ", " ")` → "hi"             |
| `std.mem.split`     | Memecah string berdasarkan delimiter | `var it = std.mem.split(u8, "a,b,c", ",");`         |
| `std.mem.join`      | Menggabungkan slice dengan separator | `std.mem.join(alloc, ",", &[_][]const u8{"a","b"})` |
| `std.mem.replace`   | Mengganti semua kemunculan           | `std.mem.replace(u8, "aba", "a", "c", alloc)`       |
| `std.ascii.toUpper` | Mengubah ke huruf besar (ASCII)      | `std.ascii.toUpper('a')` → 'A'                      |
| `std.ascii.toLower` | Mengubah ke huruf kecil (ASCII)      | `std.ascii.toLower('A')` → 'a'                      |

**Contoh split dan join:**

```zig
const std = @import("std");

pub fn main() !void {
    var gpa = std.heap.GeneralPurposeAllocator(.{}){};
    defer _ = gpa.deinit();
    const allocator = gpa.allocator();

    var parts = std.mem.split(u8, "zig,lang,rocks", ",");
    while (parts.next()) |part| {
        std.debug.print("{s}\n", .{part});
    }
    // zig
    // lang
    // rocks

    const joined = try std.mem.join(allocator, " | ", &[_][]const u8{ "a", "b", "c" });
    defer allocator.free(joined);
    std.debug.print("{s}\n", .{joined}); // a | b | c
}
```

---

## Format String

Untuk membuat string dengan format dinamis:

- `std.fmt.allocPrint` — alokasi di heap, hasil `[]u8`.
- `std.fmt.bufPrint` — tulis ke buffer statis, tanpa alokasi.

**Contoh `allocPrint`:**

```zig
const std = @import("std");

pub fn main() !void {
    var gpa = std.heap.GeneralPurposeAllocator(.{}){};
    defer _ = gpa.deinit();
    const allocator = gpa.allocator();

    const name = "Zig";
    const version = 0.13;
    const msg = try std.fmt.allocPrint(allocator, "Hello {s} v{d}", .{ name, version });
    defer allocator.free(msg);
    std.debug.print("{s}\n", .{msg}); // Hello Zig v0.13
}
```

**Contoh `bufPrint`:**

```zig
const std = @import("std");

pub fn main() !void {
    var buf: [64]u8 = undefined;
    const msg = try std.fmt.bufPrint(&buf, "Hello {s}!", .{"World"});
    std.debug.print("{s}\n", .{msg}); // Hello World!
}
```

---

## Unicode dan UTF-8

Kode sumber Zig diasumsikan **UTF-8**. String literal dapat berisi karakter non‑ASCII (emoji, aksara lain).

> **Peringatan:** Indeks slice mengakses per **byte**, bukan per karakter Unicode. UTF‑8 menggunakan 1–4 byte per karakter.

```zig
const s = "💯";
std.debug.print("{d}\n", .{s.len}); // 4 (F0 9F 92 AF)
std.debug.print("{d}\n", .{s[0]});  // 240 (byte pertama)
```

Untuk manipulasi Unicode yang benar, gunakan modul `std.unicode` atau fungsi di `std.mem` yang mendukung UTF‑8.

### Escape Sequences

| Escape       | Arti                                                            |
| ------------ | --------------------------------------------------------------- |
| `\n`         | Baris baru                                                      |
| `\t`         | Tab                                                             |
| `\\`         | Backslash                                                       |
| `\"`         | Tanda kutip ganda                                               |
| `\xNN`       | Nilai byte heksadesimal 8‑bit (misal `\x41` = 'A')              |
| `\u{NNNNNN}` | Unicode code point (misal `\u{1F4A9}` = emoji tumpukan kotoran) |

### String Multibaris

Gunakan `\\` di awal setiap baris. Baris yang tidak diawali `\\` akan digabung tanpa newline.

```zig
const help_text =
    \\Usage: myprogram [options]
    \\
    \\Options:
    \\  -h, --help    Tampilkan bantuan ini
    \\  -v, --version Tampilkan versi
;
```

Hasil `help_text`:

```
Usage: myprogram [options]

Options:
  -h, --help    Tampilkan bantuan ini
  -v, --version Tampilkan versi
```

---

## Alokasi Memori untuk String Dinamis

> **Penting:** Selalu kelola alokasi secara eksplisit dengan allocator, dan jangan lupa `defer` untuk membersihkan.

### Menggunakan `std.ArrayList(u8)`

```zig
const std = @import("std");

pub fn main() !void {
    var gpa = std.heap.GeneralPurposeAllocator(.{}){};
    defer _ = gpa.deinit();
    const allocator = gpa.allocator();

    var list = std.ArrayList(u8).init(allocator);
    defer list.deinit();

    try list.appendSlice("Hello, ");
    try list.appendSlice("world!");
    const final: []const u8 = list.items;
    std.debug.print("{s}\n", .{final}); // Hello, world!
}
```

### Alokasi Manual

```zig
const std = @import("std");

pub fn main() !void {
    var gpa = std.heap.GeneralPurposeAllocator(.{}){};
    defer _ = gpa.deinit();
    const allocator = gpa.allocator();

    const buf = try allocator.alloc(u8, 10);
    defer allocator.free(buf);
    @memcpy(buf[0..5], "Hello");
    buf[0] = 'h';
    std.debug.print("{s}\n", .{buf[0..5]}); // hello
}
```

---

## Konversi Antar Tipe

| Dari                       | Ke                          | Cara                                                            |
| -------------------------- | --------------------------- | --------------------------------------------------------------- |
| `*const [N:0]u8` (literal) | `[]const u8`                | Otomatis, atau `s[0..]`                                         |
| `[]const u8`               | `[*:0]const u8` (C pointer) | `slice.ptr` jika yakin null‑terminated; atau `std.cstr.addNull` |
| `[]u8`                     | `[]const u8`                | Otomatis (coercion)                                             |
| `[]const u8`               | `[]u8`                      | Tidak bisa langsung; harus menyalin ke buffer mutable           |

> **Catatan:** Konversi `[]const u8` ke `[]u8` tidak diizinkan untuk menjaga keamanan memori; selalu salin ke buffer mutable.

---

## Glosarium

- **Byte** – Satuan memori 8‑bit, tipe dasarnya `u8`.
- **Slice** – Tipe data yang menyimpan pointer dan panjang; sering disebut fat pointer.
- **Sentinel** – Nilai null (`0`) yang menandai akhir string C‑style.
- **Fat pointer** – Pointer yang menyimpan lebih dari sekadar alamat, misalnya slice.
- **UTF‑8** – Skema pengodean karakter variabel 1–4 byte per karakter.
- **Mutable** – Dapat diubah isinya setelah dibuat.
- **Immutable** – Tidak dapat diubah isinya.

---

## Contoh Lengkap: Pencari Kata

```zig
const std = @import("std");

pub fn main() !void {
    var gpa = std.heap.GeneralPurposeAllocator(.{}){};
    defer _ = gpa.deinit();
    const allocator = gpa.allocator();

    const stdin = std.io.getStdIn().reader();

    std.debug.print("Masukkan kalimat: ", .{});
    const input = try stdin.readUntilDelimiterAlloc(allocator, '\n', 1024);
    defer allocator.free(input);

    std.debug.print("Masukkan kata yang dicari: ", .{});
    const keyword = try stdin.readUntilDelimiterAlloc(allocator, '\n', 256);
    defer allocator.free(keyword);

    if (std.mem.indexOf(u8, input, keyword)) |pos| {
        std.debug.print("Ditemukan di posisi {}!\n", .{pos});
        const start = if (pos > 10) pos - 10 else 0;
        const end = @min(input.len, pos + keyword.len + 10);
        std.debug.print("Konteks: ...{s}...\n", .{input[start..end]});
    } else {
        std.debug.print("Tidak ditemukan.\n", .{});
    }
}
```

---

## Rangkuman

1. Zig **tidak punya tipe `string`**; string = slice byte.
2. String literal bertipe `*const [N:0]u8` dengan sentinel null.
3. Gunakan **`[]const u8`** untuk pemrosesan string umum.
4. Literal bersifat read‑only; untuk modifikasi gunakan `[]u8` + alokasi.
5. Operasi string melalui `std.mem`, `std.fmt`, `std.ascii`, `std.unicode`.
6. Format dinamis dengan `allocPrint` (heap) atau `bufPrint` (stack).
7. Unicode didukung, tetapi indeks bekerja per byte.
8. Kendali penuh: alokasi, masa hidup, dan mutabilitas ada di tangan Anda.

---

Dokumentasi resmi: [Zig Language Reference](https://ziglang.org/documentation/master/) dan [Zig Standard Library](https://ziglang.org/documentation/master/std/).
