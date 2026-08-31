---
title: Opaque di Zig
desc: Memahami tipe opaque untuk menyembunyikan detail implementasi, type safety, dan interoperabilitas dengan C
zig-version: 0.16.0
---

# Opaque di Zig

`opaque {}` mendeklarasikan tipe baru dengan **ukuran tidak diketahui** (tetapi bukan nol) dan **alignment tidak diketahui**. Tipe ini digunakan ketika Anda ingin merepresentasikan suatu objek yang detail internalnya tidak diketahui atau disembunyikan, misalnya saat berinteraksi dengan _foreign code_ (biasanya C) yang tidak mengekspos struktur data secara publik.

**Ringkasan Cepat:**

- `opaque {}` mendeklarasikan tipe baru dengan ukuran dan alignment tidak diketahui.
- Dapat berisi deklarasi seperti struct, union, dan enum.
- Biasanya digunakan untuk **type safety** saat berinteraksi dengan kode C yang tidak mengekspos detail struct.
- Ukuran tipe opaque tidak diketahui saat kompilasi, tetapi pointer ke opaque dapat dibuat.
- Tidak dapat diinstansiasi secara langsung; hanya pointer yang digunakan.

---

## Prinsip Dasar Opaque

`opaque {}` adalah deklarasi tipe baru yang memiliki **ukuran dan alignment yang tidak diketahui** (namun bukan nol). Karena ukurannya tidak diketahui, Anda **tidak dapat** membuat variabel langsung dari tipe opaque. Namun, Anda dapat membuat pointer ke tipe opaque (`*Opaque`) dan menggunakannya untuk keperluan type safety.

> **Catatan:** Opaque type berbeda dengan `anyopaque`. `anyopaque` adalah pointer opaque untuk tipe apa pun, sedangkan `opaque {}` mendefinisikan tipe baru yang dapat diberi nama.

---

## Deklarasi Opaque Type

Sintaks dasar:

```zig
const NamaTipe = opaque {};
```

Contoh:

```zig
const Derp = opaque {};
const Wat = opaque {};
```

Kedua tipe di atas adalah tipe yang **berbeda** meskipun sama-sama opaque. Ini memungkinkan compiler untuk mencegah tertukarnya pointer ke tipe yang berbeda, memberikan _type safety_.

---

## Penggunaan untuk Type Safety dengan C

Opaque sering digunakan saat berinteraksi dengan fungsi C yang tidak memberikan definisi struct.

```zig
const Derp = opaque {};
const Wat = opaque {};

extern fn bar(d: *Derp) void;

fn foo(w: *Wat) callconv(.c) void {
    bar(w); // ERROR: expected *Derp, found *Wat
}

test "call foo" {
    foo(undefined);
}
```

Error yang muncul:

```zigonsole
error: expected type '*test_opaque.Derp', found '*test_opaque.Wat'
note: pointer type child 'test_opaque.Wat' cannot cast into pointer type child 'test_opaque.Derp'
```

Ini menunjukkan bahwa pointer ke `Wat` tidak dapat dianggap sebagai pointer ke `Derp` meskipun keduanya opaque. Ini adalah bentuk perlindungan terhadap kesalahan tipe.

---

## Deklarasi di dalam Opaque

Sama seperti struct, union, dan enum, opaque dapat berisi deklarasi lain, seperti konstanta atau fungsi. Ini berguna untuk menyediakan API terkait dengan tipe opaque tanpa perlu mengetahui detail internalnya.

```zig
const Handle = opaque {
    pub const INVALID: usize = 0;

    pub fn create() *Handle {
        // implementasi nyata di C atau di tempat lain
        return @ptrFromInt(0x1234);
    }
};

pub fn main() void {
    const h = Handle.create();
    _ = h;
}
```

---

## Perbedaan dengan `anyopaque`

`anyopaque` adalah tipe pointer yang tidak memiliki informasi tipe; sering disebut _void pointer_ di C. `opaque {}` mendefinisikan tipe baru yang berbeda dari tipe opaque lainnya dan memiliki nama yang dapat digunakan untuk type checking.

| Aspek       | `opaque {}`                        | `anyopaque`                              |
| ----------- | ---------------------------------- | ---------------------------------------- |
| Tipe        | Tipe baru yang dideklarasikan      | Tipe pointer khusus                      |
| Instansiasi | Tidak dapat diinstansiasi langsung | Tidak dapat diinstansiasi; hanya pointer |
| Type safety | Berbeda untuk setiap deklarasi     | Tidak ada perbedaan tipe                 |
| Penggunaan  | Menyembunyikan detail C struct     | Untuk pointer generik                    |

---

## Alokasi dan Penggunaan Pointer

Karena opaque tidak memiliki ukuran, Anda tidak dapat mengalokasikan langsung menggunakan `allocator.create` dengan tipe opaque (karena ukuran tidak diketahui). Namun, Anda dapat menerima pointer dari fungsi eksternal atau melakukan konversi dari integer menggunakan `@ptrFromInt`.

```zig
const Window = opaque {};

extern fn create_window() *Window;
extern fn destroy_window(w: *Window) void;

pub fn main() void {
    const w = create_window();
    defer destroy_window(w);
    // Gunakan w...
}
```

> **Catatan:** Karena ukuran tidak diketahui, operasi seperti `@sizeOf(Window)` akan menghasilkan error kompilasi.

Fungsi bawaan yang terkait dengan opaque:

- `@ptrCast` dapat digunakan untuk mengubah pointer ke tipe opaque jika perlu.
- `@intFromPtr` dan `@ptrFromInt` untuk konversi alamat.

Contoh penggunaan `@ptrCast`:

```zig
const std = @import("std");

const Opaque = opaque {};
const Real = struct { x: i32 };

pub fn main() void {
    var real = Real{ .x = 42 };
    const opaque_ptr: *Opaque = @ptrCast(&real);
    const back: *Real = @ptrCast(opaque_ptr);
    std.debug.print("{d}\n", .{back.x});
}
```

Namun, penggunaan `@ptrCast` harus hati-hati karena dapat melanggar type safety.

---

## Kesimpulan

Opaque type memberikan mekanisme untuk menciptakan tipe yang tidak dikenal ukurannya, sangat berguna untuk interoperabilitas dengan kode C yang menyembunyikan detail implementasi. Dengan opaque, Anda tetap mendapatkan type safety antar tipe opaque yang berbeda, mencegah kesalahan penggunaan pointer.

---

## Glosarium

- **Opaque** – Tipe dengan ukuran dan alignment tidak diketahui, biasanya untuk menyembunyikan detail struct C.
- **Type safety** – Pencegahan kesalahan tipe oleh compiler.
- **Foreign code** – Kode yang berasal dari bahasa lain, biasanya C.
- **Pointer** – Alamat memori yang menunjuk ke data.
- **anyopaque** – Tipe pointer generic tanpa informasi tipe.

---

Dokumentasi resmi: [Zig Language Reference](https://ziglang.org/documentation/master/) dan [Zig Standard Library](https://ziglang.org/documentation/master/std/).
