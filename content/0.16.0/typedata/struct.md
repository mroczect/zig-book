---
title: Struct di Zig
desc: Memahami struct sebagai tipe data komposit, method, default values, packed struct, tuple, dan destructuring
zig-version: 0.16.0
---

# Struct di Zig

Struct adalah tipe data komposit yang mengelompokkan beberapa nilai (field) di bawah satu nama. Setiap field memiliki tipe dan nama sendiri. Struct merupakan cara utama untuk membuat tipe data baru di Zig.

**Ringkasan Cepat:**

- Struct adalah tipe data komposit yang mengelompokkan beberapa **field** bernama.
- Tidak ada jaminan urutan field atau ukuran struct, tetapi field dijamin **ABI-aligned**.
- Method (fungsi dalam struct) dapat dipanggil dengan _dot syntax_.
- Field dapat memiliki **nilai default**.
- `extern struct` mengikuti C ABI; `packed struct` memiliki layout bit yang presisi.
- Struct anonim dan tuple mempermudah penulisan kode.
- Destructuring tuple memungkinkan pengembalian banyak nilai.

---

## Prinsip Dasar Struct

Struct adalah tipe data komposit yang mengelompokkan beberapa nilai (field) di bawah satu nama. Zig memberikan beberapa jaminan tentang struct:

- Field-field dijamin **ABI-aligned** (sesuai aturan alignment ABI target).
- Urutan field dalam memori **tidak dijamin** oleh bahasa; compiler bebas mengatur ulang untuk optimasi.
- Ukuran struct juga tidak dijamin; compiler dapat menambah _padding_.

Jika Anda membutuhkan layout memori yang persis mengikuti C ABI, gunakan `extern struct`. Jika ingin mengontrol bit layout secara presisi, gunakan `packed struct`.

---

## Deklarasi Struct

Sintaks dasar:

```zig
const NamaStruct = struct {
    field1: Tipe1,
    field2: Tipe2,
    // ...
};
```

Contoh deklarasi dan inisialisasi:

```zig
const Point = struct {
    x: f32,
    y: f32,
};

// Inisialisasi dengan named field
const p: Point = .{
    .x = 0.12,
    .y = 0.34,
};
```

> **Catatan:** Inisialisasi struct menggunakan sintaks `.{ .field = nilai, ... }`. Semua field wajib diisi, kecuali jika memiliki default value.

---

## Method (Fungsi) dalam Struct

Fungsi dapat dideklarasikan di dalam struct. Fungsi tersebut berada di namespace struct dan dapat dipanggil dengan _dot syntax_ pada instance struct.

```zig
const Vec3 = struct {
    x: f32,
    y: f32,
    z: f32,

    // Constructor
    pub fn init(x: f32, y: f32, z: f32) Vec3 {
        return Vec3{
            .x = x,
            .y = y,
            .z = z,
        };
    }

    // Method biasa
    pub fn dot(self: Vec3, other: Vec3) f32 {
        return self.x * other.x + self.y * other.y + self.z * other.z;
    }
};

pub fn main() void {
    const v1 = Vec3.init(1.0, 0.0, 0.0);
    const v2 = Vec3.init(0.0, 1.0, 0.0);
    const result = v1.dot(v2); // 0.0
}
```

> **Catatan:** Method dapat dipanggil dengan dua cara: `instance.method(args)` atau `Struct.method(instance, args)`. Keduanya setara.

### Struct dengan Deklarasi Lain

Struct dapat memiliki deklarasi lain seperti konstanta, tipe, atau bahkan struct bersarang.

```zig
const Empty = struct {
    pub const PI = 3.14;
};

pub fn main() void {
    std.debug.print("{}\n", .{Empty.PI});
    // Empty memiliki 0 field, sehingga @sizeOf(Empty) == 0
    // Instansiasi tetap bisa dilakukan:
    const e: Empty = .{};
    _ = e;
}
```

---

## Default Field Values

Setiap field struct dapat memiliki ekspresi default. Ekspresi ini dievaluasi pada saat kompilasi (_comptime_), dan field yang memiliki default dapat dihilangkan saat inisialisasi.

```zig
const Foo = struct {
    a: i32 = 1234,
    b: i32,
};

pub fn main() void {
    const x: Foo = .{
        .b = 5,
    };
    // x.a otomatis 1234
}
```

> **Peringatan:** Default field values hanya cocok jika **tidak ada invarian data** yang dilanggar ketika field dihilangkan.

### Faulty Default Field Values

Penggunaan default field yang salah dapat menyebabkan pelanggaran invarian.

Contoh buruk:

```zig
const Threshold = struct {
    minimum: f32 = 0.25,
    maximum: f32 = 0.75,

    fn categorize(t: Threshold, value: f32) Category {
        assert(t.maximum >= t.minimum);
        // ...
    }
};

// Jika threshold dibuat dengan hanya mengatur maximum,
// minimum default 0.25 dan maximum 0.20, invarian dilanggar.
```

Solusi: gunakan **named default value** sebagai konstanta struct.

```zig
const Threshold = struct {
    minimum: f32,
    maximum: f32,

    const default: Threshold = .{
        .minimum = 0.25,
        .maximum = 0.75,
    };
};

// Inisialisasi dengan default:
const t = Threshold.default;
```

---

## extern struct

`extern struct` memiliki layout memori yang **sama persis dengan C ABI** untuk target yang digunakan. Ini berguna untuk interoperabilitas dengan C.

```zig
const MyStruct = extern struct {
    field1: u8,
    field2: u32,
};
```

> **Catatan:** Jika layout memori yang presisi tidak diperlukan, gunakan `struct` biasa karena memberikan lebih banyak kebebasan kepada kompiler untuk optimasi.

---

## packed struct

`packed struct`, seperti halnya `enum`, didasarkan pada interpretasi integer sebagai kumpulan bit. Semua `packed struct` memiliki **backing integer** yang ditentukan secara implisit dari total bit field, atau dinyatakan secara eksplisit. Packed struct memiliki layout memori yang **terdefinisi dengan baik** — sama persis dengan ABI dari backing integer.

Setiap field dianggap sebagai urutan bit logis yang disusun dari **least significant** ke **most significant**.

Tipe field yang diizinkan:

- Integer: menggunakan bit sebanyak lebar tipe (mis. `u5` menggunakan 5 bit).
- `bool`: menggunakan tepat 1 bit.
- `enum`: menggunakan bit sesuai lebar tag integer-nya.
- `packed union`: menggunakan bit dari union field terbesar.
- `packed struct`: menggunakan bit dari backing integer-nya.

Karena itu, packed struct dapat digunakan dalam `@bitCast` atau `@ptrCast` untuk reinterpretasi memori, bahkan pada saat kompilasi.

Contoh:

```zig
const std = @import("std");
const native_endian = @import("builtin").target.cpu.arch.endian();
const expectEqual = std.testing.expectEqual;

const Full = packed struct {
    number: u16,
};
const Divided = packed struct {
    half1: u8,
    quarter3: u4,
    quarter4: u4,
};

test "@bitCast between packed structs" {
    try doTheTest();
    try comptime doTheTest();
}

fn doTheTest() !void {
    try expectEqual(2, @sizeOf(Full));
    try expectEqual(2, @sizeOf(Divided));
    const full = Full{ .number = 0x1234 };
    const divided: Divided = @bitCast(full);
    try expectEqual(0x34, divided.half1);
    try expectEqual(0x2, divided.quarter3);
    try expectEqual(0x1, divided.quarter4);

    const ordered: [2]u8 = @bitCast(full);
    switch (native_endian) {
        .big => {
            try expectEqual(0x12, ordered[0]);
            try expectEqual(0x34, ordered[1]);
        },
        .little => {
            try expectEqual(0x34, ordered[0]);
            try expectEqual(0x12, ordered[1]);
        },
    }
}
```

### Backing Integer yang Eksplisit

Backing integer dapat diberikan secara eksplisit. Jika diberikan, lebar bit harus **tepat sama** dengan total bit dari semua field, jika tidak akan error.

```zig
test "missized packed struct" {
    const S = packed struct(u32) { a: u16, b: u8 };
    _ = S{ .a = 4, .b = 2 };
}

// Error: backing integer 'u32' has bit width '32',
// but struct fields have total bit width '24'.
```

### Pointer ke Field Non-Byte-Aligned

Zig mengizinkan pengambilan alamat field yang tidak ter-align byte.

```zig
const BitField = packed struct {
    a: u3,
    b: u3,
    c: u2,
};

var foo = BitField{ .a = 1, .b = 2, .c = 3 };

test "pointer to non-byte-aligned field" {
    const ptr = &foo.b;
    try expectEqual(2, ptr.*);
}
```

Namun, pointer tersebut memiliki properti khusus dan tidak dapat dilewatkan ke fungsi yang mengharapkan pointer normal (ABI-aligned).

```zig
fn bar(x: *const u3) u3 {
    return x.*;
}

test "call with misaligned pointer" {
    // Error: expected *const u3, found *align(1:3:1) u3
    // try expectEqual(2, bar(&bit_field.b));
}
```

### Alamat Field yang Berbagi

Pointer ke field non-ABI-aligned memiliki alamat yang sama dengan field lain di dalam host integer yang sama.

```zig
test "pointers of sub-byte-aligned fields share addresses" {
    try expectEqual(@intFromPtr(&bit_field.a), @intFromPtr(&bit_field.b));
    try expectEqual(@intFromPtr(&bit_field.a), @intFromPtr(&bit_field.c));
}
```

### @bitOffsetOf dan @offsetOf

Gunakan `@bitOffsetOf` untuk mendapatkan offset dalam bit, dan `@offsetOf` untuk offset dalam byte.

```zig
const BitField = packed struct {
    a: u3,
    b: u3,
    c: u2,
};

test "offsets of non-byte-aligned fields" {
    comptime {
        try expectEqual(0, @bitOffsetOf(BitField, "a"));
        try expectEqual(3, @bitOffsetOf(BitField, "b"));
        try expectEqual(6, @bitOffsetOf(BitField, "c"));

        try expectEqual(0, @offsetOf(BitField, "a"));
        try expectEqual(0, @offsetOf(BitField, "b"));
        try expectEqual(0, @offsetOf(BitField, "c"));
    }
}
```

### Alignment pada Packed Struct

Packed struct memiliki alignment yang sama dengan backing integer-nya. Namun, pointer dengan alignment lebih besar dapat meng-override ini.

```zig
const S = packed struct {
    a: u32,
    b: u32,
};

test "overaligned pointer to packed struct" {
    var foo: S align(4) = .{ .a = 1, .b = 2 };
    const ptr: *align(4) S = &foo;
    const ptr_to_b = &ptr.b;
    try expectEqual(2, ptr_to_b.*);
}
```

### Alignment pada Field Struct

Alignment dapat diatur per field.

```zig
test "aligned struct fields" {
    const S = struct {
        a: u32 align(2),
        b: u32 align(64),
    };
    var foo = S{ .a = 1, .b = 2 };

    try expectEqual(64, @alignOf(S));
    try expectEqual(*align(2) u32, @TypeOf(&foo.a));
    try expectEqual(*align(64) u32, @TypeOf(&foo.b));
}
```

### Equality pada Packed Struct

Perbandingan `==` dan `!=` pada packed struct membandingkan backing integer-nya, bukan field per field.

```zig
test "packed struct equality" {
    const S = packed struct {
        a: u4,
        b: u4,
    };
    const x: S = .{ .a = 1, .b = 2 };
    const y: S = .{ .b = 2, .a = 1 };
    try expectEqual(x, y); // true, karena backing integer sama
}
```

### MMIO dan Volatile

Field access dan assignment pada packed struct sebenarnya adalah sintaksis untuk bit shift pada backing integer. Operasi ini **tidak atomik**. Untuk memory-mapped I/O, jangan gunakan field access langsung pada pointer volatile. Bangun nilai baru secara utuh, lalu tulis ke pointer volatile.

```zig
pub const GpioRegister = packed struct(u8) {
    GPIO0: bool,
    GPIO1: bool,
    GPIO2: bool,
    GPIO3: bool,
    reserved: u4 = 0,
};

const gpio: *volatile GpioRegister = @ptrFromInt(0x0123);

pub fn writeToGpio(new_states: GpioRegister) void {
    // BAD! gpio.GPIO0 = true; // tidak boleh
    // GOOD:
    gpio.* = new_states;
}
```

---

## Struct Naming

Karena semua struct bersifat anonim, Zig menyimpulkan nama tipe berdasarkan beberapa aturan:

- Jika struct berada di ekspresi inisialisasi variabel, namanya mengikuti nama variabel.
- Jika struct berada di ekspresi return, namanya berdasarkan nama fungsi dan parameter yang diserialisasi.
- Selain itu, struct mendapat nama seperti `(filename.funcname__struct_ID)`.
- Jika struct dideklarasikan di dalam struct lain, namanya merupakan gabungan nama parent dan nama yang disimpulkan, dipisahkan titik.

```zig
const std = @import("std");

pub fn main() void {
    const Foo = struct {};
    std.debug.print("variable: {s}\n", .{@typeName(Foo)});
    std.debug.print("anonymous: {s}\n", .{@typeName(struct {})});
    std.debug.print("function: {s}\n", .{@typeName(List(i32))});
}

fn List(comptime T: type) type {
    return struct {
        x: T,
    };
}
```

---

## Anonymous Struct Literals

Zig mengizinkan penghilangan tipe struct pada literal. Saat hasilnya di-coerce, literal struct akan langsung menginstansiasi _result location_ tanpa salinan.

```zig
const Point = struct { x: i32, y: i32 };

test "anonymous struct literal" {
    const pt: Point = .{
        .x = 13,
        .y = 67,
    };
    try expectEqual(13, pt.x);
    try expectEqual(67, pt.y);
}
```

Tipe dapat disimpulkan sepenuhnya:

```zig
test "fully anonymous struct" {
    try check(.{
        .int = @as(u32, 1234),
        .float = @as(f64, 12.34),
        .b = true,
        .s = "hi",
    });
}

fn check(args: anytype) !void {
    try expectEqual(1234, args.int);
    try expectEqual(12.34, args.float);
    try expect(args.b);
    try expectEqual('h', args.s[0]);
}
```

---

## Tuples

Anonymous struct dapat dibuat **tanpa** nama field, yang disebut **tuple**. Tuple kosong ditulis `.{}`.

Field dalam tuple secara implisit diberi nama angka mulai dari 0. Untuk mengakses field dengan nama angka, gunakan sintaks `@"0"`, `@"1"`, dst. Nama dalam `@""` selalu dikenali sebagai identifier.

Tuple memiliki field `.len`, dapat diindeks (asalkan indeks comptime-known), dan mendukung operator `++` dan `**`. Tuple juga dapat diiterasi dengan `inline for`.

```zig
test "tuple" {
    const values = .{
        @as(u32, 1234),
        @as(f64, 12.34),
        true,
        "hi",
    } ++ .{false} ** 2;
    try expectEqual(1234, values[0]);
    try expectEqual(false, values[4]);
    inline for (values, 0..) |v, i| {
        if (i != 2) continue;
        try expect(v);
    }
    try expectEqual(6, values.len);
    try expectEqual('h', values.@"3"[0]);
}
```

---

## Destructuring Tuples

Tuple dapat di-destructure untuk mengambil beberapa nilai sekaligus.

Contoh pengembalian beberapa nilai dari blok:

```zig
pub fn main() void {
    const digits = [_]i8{ 3, 8, 9, 0, 7, 4, 1 };

    const min, const max = blk: {
        var min: i8 = 127;
        var max: i8 = -128;

        for (digits) |digit| {
            if (digit < min) min = digit;
            if (digit > max) max = digit;
        }

        break :blk .{ min, max };
    };

    std.debug.print("min = {}\n", .{min});
    std.debug.print("max = {}\n", .{max});
}
```

Contoh fungsi yang mengembalikan tuple:

```zig
fn divmod(numerator: u32, denominator: u32) struct { u32, u32 } {
    return .{ numerator / denominator, numerator % denominator };
}

pub fn main() void {
    const div, const mod = divmod(10, 3);

    std.debug.print("10 / 3 = {}\n", .{div});
    std.debug.print("10 % 3 = {}\n", .{mod});
}
```

---

## Kesimpulan

Struct di Zig sangat fleksibel: mendukung method, default values, packed layout, tuple, dan destructuring. Pemilihan antara `struct`, `extern struct`, dan `packed struct` bergantung pada kebutuhan layout memori dan interoperabilitas.

---

## Glosarium

- **Struct** – Tipe data komposit berisi field bernama.
- **Field** – Variabel di dalam struct.
- **Method** – Fungsi yang berada dalam namespace struct.
- **Default value** – Nilai awal field jika tidak diberikan saat inisialisasi.
- **Extern struct** – Struct dengan layout C ABI.
- **Packed struct** – Struct dengan layout bit yang presisi, berbasis integer.
- **Backing integer** – Integer yang mendasari packed struct.
- **Alignment** – Batasan alamat memori agar suatu tipe dapat diakses.
- **Tuple** – Anonymous struct tanpa nama field; field diindeks angka.
- **Destructuring** – Memecah tuple atau struct menjadi variabel terpisah.

---

Dokumentasi resmi: [Zig Language Reference](https://ziglang.org/documentation/master/) dan [Zig Standard Library](https://ziglang.org/documentation/master/std/).
