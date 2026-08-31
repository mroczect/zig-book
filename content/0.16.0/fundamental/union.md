---
title: Union di Zig
desc: Memahami union di Zig: bare union, tagged union, extern union, packed union, dan anonymous union literals
zig-version: 0.16.0
---

# Union di Zig

Union adalah tipe data yang dapat menampung **salah satu** dari beberapa tipe field yang didefinisikan, tetapi hanya satu field yang aktif pada satu waktu. Berbeda dengan struct yang semua field-nya tersimpan bersamaan, union hanya menyimpan satu nilai dari field yang sedang aktif.

Zig menyediakan beberapa varian union:

- **Bare union** — union tanpa tag; representasi memori tidak dijamin.
- **Tagged union** — union dengan enum tag; memungkinkan `switch`.
- **extern union** — layout memori kompatibel dengan C ABI.
- **packed union** — layout bit presisi; dapat dimasukkan ke packed struct.

**Ringkasan Cepat:**

- **Bare union**: kumpulan tipe; hanya satu field aktif, representasi memori tidak dijamin.
- **Tagged union**: union dengan enum tag; dapat digunakan pada `switch`.
- **extern union**: layout memori sesuai C ABI.
- **packed union**: layout bit presisi, dapat berada dalam packed struct.
- Anonymous union literals: inisialisasi union tanpa menyebut tipe.
- Gunakan `@unionInit` untuk inisialisasi union dengan tag comptime-known.
- Akses field non-aktif adalah Illegal Behavior (safety-checked).

---

## Prinsip Dasar Union

Union adalah tipe data yang dapat menampung salah satu dari beberapa tipe field, tetapi hanya satu field yang aktif pada satu waktu. Berbeda dengan struct yang menyimpan semua field secara bersamaan, union hanya menyimpan satu nilai dari field yang sedang aktif.

Zig menyediakan beberapa varian union: bare union, tagged union, extern union, dan packed union.

---

## Bare Union

Bare union mendefinisikan sekumpulan tipe yang mungkin menjadi nilai. Hanya satu field yang dapat aktif pada satu waktu. Representasi memori bare union **tidak dijamin**. Untuk reinterpretasi memori, gunakan `@ptrCast`, `extern union`, atau `packed union`.

Mengakses field non-aktif merupakan **Illegal Behavior** yang dilindungi oleh pemeriksaan keamanan (safety check) dan akan menyebabkan panic.

Contoh akses yang salah:

```zig
const Payload = union {
    int: i64,
    float: f64,
    boolean: bool,
};

test "simple union" {
    var payload = Payload{ .int = 1234 };
    payload.float = 12.34; // PANIC: field 'int' masih aktif
}
```

Anda dapat mengaktifkan field lain dengan menetapkan ulang seluruh union:

```zig
const Payload = union {
    int: i64,
    float: f64,
    boolean: bool,
};

test "simple union" {
    var payload = Payload{ .int = 1234 };
    try expectEqual(1234, payload.int);
    payload = Payload{ .float = 12.34 };
    try expectEqual(12.34, payload.float);
}
```

> **Catatan:** Untuk menginisialisasi union ketika tag merupakan nama yang diketahui saat kompilasi, gunakan `@unionInit`.

---

## Tagged Union

Union dapat dideklarasikan dengan **enum tag type**. Ini mengubah union menjadi **tagged union**, yang memungkinkan penggunaan dalam ekspresi `switch`. Saat melakukan switch pada tagged union, nilai tag dapat diperoleh dengan tangkapan tambahan. Tagged union dapat di-coerce ke tag type-nya.

```zig
const ComplexTypeTag = enum {
    ok,
    not_ok,
};
const ComplexType = union(ComplexTypeTag) {
    ok: u8,
    not_ok: void,
};

test "switch on tagged union" {
    const c = ComplexType{ .ok = 42 };
    try expectEqual(ComplexTypeTag.ok, @as(ComplexTypeTag, c));

    switch (c) {
        .ok => |value| try expectEqual(42, value),
        .not_ok => unreachable,
    }

    switch (c) {
        .ok => |_, tag| {
            comptime std.debug.assert(tag == .ok);
        },
        .not_ok => unreachable,
    }
}

test "get tag type" {
    try expectEqual(ComplexTypeTag, std.meta.Tag(ComplexType));
}
```

Untuk memodifikasi payload tagged union di dalam switch, gunakan `*` pada nama variabel tangkapan sehingga menjadi pointer:

```zig
const ComplexType = union(ComplexTypeTag) {
    ok: u8,
    not_ok: void,
};

test "modify tagged union in switch" {
    var c = ComplexType{ .ok = 42 };

    switch (c) {
        .ok => |*value| value.* += 1,
        .not_ok => unreachable,
    }

    try expectEqual(43, c.ok);
}
```

### Tag Type yang Dapat Disimpulkan

Union dapat dibuat dengan tag type enum yang **disimpulkan** secara otomatis. Selain itu, union juga dapat memiliki method seperti struct dan enum.

```zig
const Variant = union(enum) {
    int: i32,
    boolean: bool,

    // void dapat dihilangkan ketika enum tag inferred.
    none,

    fn truthy(self: Variant) bool {
        return switch (self) {
            Variant.int => |x_int| x_int != 0,
            Variant.boolean => |x_bool| x_bool,
            Variant.none => false,
        };
    }
};

test "union method" {
    var v1: Variant = .{ .int = 1 };
    var v2: Variant = .{ .boolean = false };
    var v3: Variant = .none;

    try expect(v1.truthy());
    try expect(!v2.truthy());
    try expect(!v3.truthy());
}
```

### Tag Values (Nilai Ordinal pada Tag)

Union dengan enum tag inferred juga dapat memberikan **nilai ordinal** pada tag-nya. Ini memerlukan tag dengan tipe integer eksplisit. Gunakan `@intFromEnum` untuk mengakses nilai ordinal yang sesuai dengan field aktif.

```zig
const Tagged = union(enum(u32)) {
    int: i64 = 123,
    boolean: bool = 67,
};

test "tag values" {
    const int: Tagged = .{ .int = -40 };
    try expectEqual(123, @intFromEnum(int));

    const boolean: Tagged = .{ .boolean = false };
    try expectEqual(67, @intFromEnum(boolean));
}
```

### @tagName

Gunakan `@tagName` untuk mendapatkan representasi `[:0]const u8` dari nama field.

```zig
const Small2 = union(enum) {
    a: i32,
    b: bool,
    c: u8,
};

test "@tagName" {
    try expectEqualSlices(u8, "a", @tagName(Small2.a));
}
```

---

## extern union

`extern union` memiliki layout memori yang dijamin kompatibel dengan C ABI untuk target yang digunakan. Ini berguna untuk interoperabilitas dengan C.

```zig
const MyUnion = extern union {
    int: i32,
    float: f32,
};
```

> **Lihat juga:** Lihat juga bagian _extern struct_ untuk pola yang sama.

---

## packed union

`packed union` memiliki layout memori yang terdefinisi dengan baik dan dapat berada di dalam `packed struct`. Semua field dalam packed union harus memiliki `@bitSizeOf` yang sama.

Equating packed union membandingkan _backing integer_, dan hanya mendukung operator `==` dan `!=`.

```zig
test "packed union equality" {
    const U = packed union {
        a: u4,
        b: i4,
    };
    const x: U = .{ .a = 3 };
    const y: U = .{ .b = 3 };
    try expectEqual(x, y);
}
```

> **Catatan:** Untuk informasi tentang packed struct, lihat bagian _packed struct_. Untuk reinterpretasi memori, gunakan `@bitCast`.

---

## Anonymous Union Literals

Sintaks anonymous struct literal juga dapat digunakan untuk menginisialisasi union tanpa menyebut tipe unionnya.

```zig
const Number = union {
    int: i32,
    float: f64,
};

test "anonymous union literal syntax" {
    const i: Number = .{ .int = 42 };
    const f = makeNumber();
    try expectEqual(42, i.int);
    try expectEqual(12.34, f.float);
}

fn makeNumber() Number {
    return .{ .float = 12.34 };
}
```

> **Catatan:** Anonymous literal pada union akan mengisi field yang sesuai berdasarkan nama field yang disebutkan.

---

## Konversi dan Akses

Beberapa fungsi bawaan yang berguna:

- `@unionInit(UnionType, comptime field_name, value)` — menginisialisasi union dengan field tertentu saat tag comptime-known.
- `@intFromEnum(union_value)` — mendapatkan nilai ordinal tag dari union tagged.
- `@tagName(union_field)` — mendapatkan nama field (comptime).
- `std.meta.Tag(UnionType)` — mendapatkan tipe enum tag dari tagged union.

Contoh penggunaan `@unionInit`:

```zig
const Payload = union {
    int: i64,
    float: f64,
};

pub fn main() void {
    const p = @unionInit(Payload, "int", 42);
    // p.int aktif
}
```

---

## Rangkuman

- Bare union hanya mengizinkan satu field aktif; akses field non-aktif berbahaya.
- Tagged union menambahkan enum tag untuk `switch` dan koersi.
- `extern union` untuk C ABI.
- `packed union` untuk layout bit presisi.
- Anonymous union literals mempermudah inialisasi.
- Gunakan `@unionInit`, `@intFromEnum`, `@tagName`, `std.meta.Tag`.

---

## Glosarium

- **Union** – Tipe data yang dapat menampung salah satu dari beberapa tipe field.
- **Bare union** – Union tanpa tag; representasi memori tidak dijamin.
- **Tagged union** – Union dengan enum tag; memungkinkan switch dan koersi ke tag type.
- **Extern union** – Union dengan layout memori sesuai C ABI.
- **Packed union** – Union dengan layout bit presisi; dapat berada dalam packed struct.
- **Payload** – Nilai yang disimpan dalam union.
- **Tag** – Penanda yang menunjukkan field aktif dalam tagged union.

---

Dokumentasi resmi: [Zig Language Reference](https://ziglang.org/documentation/master/) dan [Zig Standard Library](https://ziglang.org/documentation/master/std/).
