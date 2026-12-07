# Boolean (`bool`)

> Language: Zig Master  
> Category: Primitive Types  
> Topic: Boolean Values and Logic  
> Level: Beginner to Intermediate

Boolean adalah tipe data untuk merepresentasikan dua keadaan logis: `true` dan `false`. Di Zig, tipe ini ditulis sebagai `bool`.

Boolean biasanya digunakan untuk menyatakan hasil pemeriksaan, status, kondisi, pilihan, dan keputusan alur program.

```zig
const std = @import("std");

pub fn main() void {
    const is_ready: bool = true;
    const has_error: bool = false;

    std.debug.print("is_ready: {}\n", .{is_ready});
    std.debug.print("has_error: {}\n", .{has_error});
}
```

Output:

```text
is_ready: true
has_error: false
```

## Mental Model

Boolean bukan angka yang kebetulan bernilai nol atau satu. `bool` adalah tipe tersendiri yang hanya memiliki dua nilai logis.

```text
bool
├── true
└── false
```

Kondisi seperti `age >= 18`, `count == 0`, atau `is_ready and has_permission` menghasilkan nilai `bool`.

## Peta Materi

- [Fundamentals](fundamentals/index.md): tipe `bool`, nilai literal, inferensi tipe, compile-time, dan representasi.
- [Operators](operators/index.md): NOT, AND, OR, short-circuit, dan perbandingan.
- [Control Flow](control-flow/index.md): penggunaan boolean di `if` dan `while`.
- [Conversions](conversions/index.md): konversi boolean ke integer dan integer ke boolean.
- [Collections](collections/index.md): boolean di array, slice, vector, dan `bitpack struct`.
- [Functions](functions/index.md): boolean sebagai parameter dan return type.
- [Practices](practices/index.md): testing, praktik baik, dan kesalahan umum.
- [Examples](examples.md): contoh program lengkap.
- [Exercises](exercises.md): latihan bertingkat.
- [References](references.md): referensi resmi.

## Tujuan Pembelajaran

Setelah mempelajari bagian ini, kamu diharapkan mampu:

1. Menjelaskan apa itu `bool` dan membedakannya dari integer `u1`.
2. Menggunakan `true` dan `false`.
3. Membuat ekspresi boolean menggunakan `!`, `and`, dan `or`.
4. Memahami evaluasi short-circuit.
5. Menggunakan boolean sebagai kondisi `if` dan `while`.
6. Mengubah boolean menjadi `u1` dengan `@intFromBool`.
7. Menggunakan boolean di array, vector, dan `bitpack struct`.
8. Menguji perilaku boolean dengan Zig test.

## Catatan Versi

Dokumentasi ini ditulis dengan acuan **Zig Language Reference Master**. Cabang `master` bersifat rolling: isi dokumentasi dan standard library dapat berubah. Periksa versi compiler yang digunakan dengan `zig version` dan cocokkan contoh dengan dokumentasi yang menyertai compiler tersebut.
