---
title: Enum di Zig
desc: Memahami enum sebagai tipe data nilai bernama, ordinal values, tag type, method, switch, dan non-exhaustive enum
zig-version: 0.16.0
---

# Enum di Zig

Enum adalah tipe data yang merepresentasikan sekumpulan **nilai bernama**. Setiap nilai (field) memiliki **ordinal value** berupa integer, yang secara default dimulai dari 0 dan bertambah satu untuk setiap field berikutnya. Namun, Anda dapat mengatur tag type dan nilai ordinal secara eksplisit.

Enum banyak digunakan untuk merepresentasikan pilihan, status, kategori, atau himpunan nilai yang tetap.

**Ringkasan Cepat:**

- Enum adalah tipe data yang terdiri dari sekumpulan **nilai bernama**.
- Setiap nilai memiliki **ordinal value** (bilangan bulat) mulai dari 0.
- Tag type dapat ditentukan secara eksplisit (`enum(u2)`, `enum(c_int)`).
- Nilai ordinal dapat di-override.
- Method dapat didefinisikan di dalam enum.
- Mendukung `switch` dan **enum literals** (`.auto`).
- Enum non-exhaustive dengan trailing `_`.
- Gunakan `@intFromEnum`, `@tagName`, `@typeInfo`.

---

## Prinsip Dasar Enum

Enum adalah tipe data yang merepresentasikan sekumpulan nilai bernama. Setiap nilai (field) memiliki ordinal value berupa integer, yang secara default dimulai dari 0 dan bertambah satu untuk setiap field berikutnya. Anda dapat mengatur tag type dan nilai ordinal secara eksplisit.

---

## Deklarasi Enum

Sintaks dasar:

```zig
const NamaEnum = enum {
    field1,
    field2,
    // ...
};
```

Contoh:

```zig
const Type = enum {
    ok,
    not_ok,
};

// Mengakses field tertentu:
const c = Type.ok;
```

> **Catatan:** Field enum dapat diakses dengan `NamaEnum.field` atau melalui **enum literal** (misal `.ok`) jika tipe dapat disimpulkan.

---

## Tag Type dan Nilai Ordinal

Untuk mengakses nilai ordinal dari enum, tentukan **tag type** secara eksplisit.

```zig
const Value = enum(u2) {
    zero,
    one,
    two,
};

// Sekarang kita dapat mengkonversi antara u2 dan Value.
// Nilai ordinal dimulai dari 0, bertambah 1 untuk field berikutnya.
test "enum ordinal value" {
    try expectEqual(0, @intFromEnum(Value.zero));
    try expectEqual(1, @intFromEnum(Value.one));
    try expectEqual(2, @intFromEnum(Value.two));
}
```

Menggunakan `@intFromEnum` untuk mengambil nilai ordinal integer.

### Mengoverride Nilai Ordinal

Anda dapat mengatur nilai ordinal secara eksplisit.

```zig
const Value2 = enum(u32) {
    hundred = 100,
    thousand = 1000,
    million = 1000000,
};

test "set enum ordinal value" {
    try expectEqual(100, @intFromEnum(Value2.hundred));
    try expectEqual(1000, @intFromEnum(Value2.thousand));
    try expectEqual(1000000, @intFromEnum(Value2.million));
}
```

Anda juga dapat meng-override hanya sebagian nilai; sisanya akan meneruskan dari nilai sebelumnya + 1.

```zig
const Value3 = enum(u4) {
    a,
    b = 8,
    c,
    d = 4,
    e,
};

test "enum implicit ordinal values and overridden values" {
    try expectEqual(0, @intFromEnum(Value3.a));
    try expectEqual(8, @intFromEnum(Value3.b));
    try expectEqual(9, @intFromEnum(Value3.c));
    try expectEqual(4, @intFromEnum(Value3.d));
    try expectEqual(5, @intFromEnum(Value3.e));
}
```

> **Catatan:** Jika sebuah field tidak memiliki nilai eksplisit, nilainya adalah nilai field sebelumnya ditambah 1 (dimulai dari 0 untuk field pertama).

---

## Method pada Enum

Enum dapat memiliki method, sama seperti struct dan union. Method hanyalah fungsi yang berada dalam namespace enum dan dapat dipanggil dengan dot syntax.

```zig
const Suit = enum {
    clubs,
    spades,
    diamonds,
    hearts,

    pub fn isClubs(self: Suit) bool {
        return self == Suit.clubs;
    }
};

test "enum method" {
    const p = Suit.spades;
    try expect(!p.isClubs());
}
```

> **Tips:** Method pada enum tidak istimewa; ia hanyalah fungsi biasa yang dapat dipanggil dengan `nilai.method()` atau `Enum.method(nilai)`.

---

## Switch pada Enum

Enum dapat digunakan dalam `switch` untuk memetakan nilai ke aksi atau nilai lain.

```zig
const Foo = enum {
    string,
    number,
    none,
};

test "enum switch" {
    const p = Foo.number;
    const what_is_it = switch (p) {
        Foo.string => "this is a string",
        Foo.number => "this is a number",
        Foo.none => "this is a none",
    };
    try expectEqualStrings(what_is_it, "this is a number");
}
```

> **Catatan:** Switch pada enum harus **exhaustive** (mencakup semua field) kecuali ada prong `else`.

---

## @typeInfo dan @tagName

Gunakan `@typeInfo` untuk mengakses informasi tentang enum, termasuk tag type dan daftar field.

```zig
const Small = enum {
    one,
    two,
    three,
    four,
};

test "std.meta.Tag" {
    try expectEqual(u2, @typeInfo(Small).@"enum".tag_type);
}

test "@typeInfo fields" {
    try expectEqual(4, @typeInfo(Small).@"enum".fields.len);
    try expectEqualStrings(@typeInfo(Small).@"enum".fields[1].name, "two");
}
```

Gunakan `@tagName` untuk mendapatkan representasi `[:0]const u8` dari nilai enum.

```zig
test "@tagName" {
    try expectEqualStrings(@tagName(Small.three), "three");
}
```

---

## extern enum

Secara default, enum tidak dijamin kompatibel dengan C ABI. Jika digunakan dalam fungsi dengan calling convention C, akan terjadi error.

```zig
const Foo = enum { a, b, c };
export fn entry(foo: Foo) void {
    _ = foo;
}
```

Untuk C-ABI-compatible enum, berikan tag type eksplisit, misalnya `c_int`.

```zig
const Foo = enum(c_int) { a, b, c };
export fn entry(foo: Foo) void {
    _ = foo;
}
```

---

## Enum Literals

Enum literals memungkinkan penyebutan nama field tanpa menyebut tipe enumnya. Gunakan titik di depan nama field, misal `.auto`.

```zig
const Color = enum {
    auto,
    off,
    on,
};

test "enum literals" {
    const color1: Color = .auto;
    const color2 = Color.auto;
    try expectEqual(color1, color2);
}

test "switch using enum literals" {
    const color = Color.on;
    const result = switch (color) {
        .auto => false,
        .on => true,
        .off => false,
    };
    try expect(result);
}
```

> **Tips:** Dalam konteks di mana tipe enum sudah diketahui (misal parameter fungsi atau result type), enum literal dapat digunakan secara langsung.

---

## Non-Exhaustive Enum

Non-exhaustive enum dapat dibuat dengan menambahkan trailing `_` (underscore) sebagai field terakhir. Enum harus memiliki tag type dan tidak boleh mengkonsumsi semua nilai enumerasi.

```zig
const Number = enum(u8) {
    one,
    two,
    three,
    _,
};

test "switch on non-exhaustive enum" {
    const number = Number.one;
    const result = switch (number) {
        .one => true,
        .two, .three => false,
        _ => false, // prong untuk nilai tak dikenal
    };
    try expect(result);
    const is_one = switch (number) {
        .one => true,
        else => false,
    };
    try expect(is_one);
}
```

> **Catatan:** Pada switch dengan non-exhaustive enum, prong `_` dapat digunakan sebagai alternatif dari prong `else`. Dengan `_`, compiler akan error jika semua tag name yang diketahui tidak ditangani.

> **Peringatan:** `@enumFromInt` pada non-exhaustive enum melibatkan semantik keamanan `@intCast` ke tag type integer, tetapi selain itu selalu menghasilkan nilai enum yang terdefinisi dengan baik.

---

## Konversi dan Fungsi Bawaan

- `@intFromEnum(enum_value)` — mengambil nilai ordinal integer dari enum.
- `@enumFromInt(int_value)` — mengubah integer menjadi enum (dengan pemeriksaan keamanan).
- `@tagName(enum_value)` — menghasilkan `[:0]const u8` berisi nama field.
- `@typeInfo(EnumType)` — menghasilkan struct yang berisi informasi enum, termasuk `tag_type`, `fields`, dan `decls`.

Contoh konversi integer ke enum:

```zig
test "@enumFromInt" {
    const value = @enumFromInt(Value.one);
    try expectEqual(Value.one, value);
}
```

---

## Contoh Penggunaan dalam Program

```zig
const std = @import("std");

const Status = enum {
    idle,
    running,
    stopped,
};

pub fn main() void {
    var status = Status.idle;
    std.debug.print("Status: {t}\n", .{status});

    status = Status.running;
    if (status == Status.running) {
        std.debug.print("Sedang berjalan\n", .{});
    }
}
```

---

## Rangkuman

- Enum adalah tipe data bernilai bernama dengan ordinal integer.
- Tag type dapat ditentukan untuk mengontrol representasi integer.
- Nilai ordinal dapat di-override.
- Method dapat didefinisikan dalam enum.
- Switch dan enum literals mempermudah penggunaan.
- Non-exhaustive enum memungkinkan nilai yang tidak dikenal.
- Gunakan `@intFromEnum`, `@enumFromInt`, `@tagName`, `@typeInfo`.
- Gunakan `extern enum` untuk C ABI.

---

## Glosarium

- **Enum** – Tipe data yang terdiri dari sekumpulan nilai bernama.
- **Tag type** – Tipe integer yang mendasari enum.
- **Ordinal value** – Nilai integer yang terkait dengan field enum.
- **Enum literal** – Penulisan field enum tanpa menyebut tipe, misal `.ok`.
- **Non-exhaustive enum** – Enum dengan trailing `_` yang memungkinkan nilai di luar daftar.
- **Exhaustive switch** – Switch yang menangani semua kemungkinan nilai enum.
- **C ABI** – Application Binary Interface; standar pemanggilan fungsi C.

---

Dokumentasi resmi: [Zig Language Reference](https://ziglang.org/documentation/master/) dan [Zig Standard Library](https://ziglang.org/documentation/master/std/).
