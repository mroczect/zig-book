# `comptime_float`

[← Kembali ke Fundamentals](index.md)

`comptime_float` adalah tipe khusus yang digunakan untuk float literal dan hanya boleh digunakan untuk nilai yang diketahui saat compile time.

Zig Language Reference menyatakan bahwa `comptime_float` memiliki precision dan operasi yang sama dengan tipe floating-point terbesar, yaitu `f128`.

## Contoh literal

```zig
const a = 1.25;
const b = 3.141592653589793;
```

Keduanya merupakan nilai compile-time dengan tipe `comptime_float` selama belum diberi konteks tipe runtime yang berbeda.

## Memberi tipe runtime

```zig
const a: f32 = 1.25;
const b: f64 = 3.141592653589793;
```

Anotasi tipe membuat nilai disimpan sebagai tipe float runtime yang ditentukan.

## Memeriksa tipe

```zig
const std = @import("std");

pub fn main() void {
    const literal = 1.25;
    const runtime_value: f64 = 1.25;

    std.debug.print("literal: {s}\n", .{@typeName(@TypeOf(literal))});
    std.debug.print("runtime: {s}\n", .{@typeName(@TypeOf(runtime_value))});
}
```

Output nama tipe pertama adalah `comptime_float`, sedangkan yang kedua adalah `f64`.

## Bukan tipe runtime

Kamu tidak dapat menggunakan `comptime_float` sebagai tipe penyimpanan runtime biasa:

```zig
// Tidak valid sebagai runtime variable:
var value: comptime_float = 1.25;
```

Gunakan `f16`, `f32`, `f64`, `f80`, `f128`, atau tipe float target yang relevan.

## Kenapa konsep ini penting?

`comptime_float` membantu compiler mengevaluasi literal dan ekspresi compile-time dengan precision tinggi sebelum nilai diarahkan ke tipe runtime.

Namun, ketika nilai diubah menjadi `f32` atau `f64`, precision tipe tujuan tetap berlaku.

## Tips

- Literal seperti `1.5` tidak otomatis berarti `f64`.
- Beri anotasi tipe ketika nilai harus menjadi runtime float.
- Jangan menyamakan `comptime_float` dengan arbitrary-precision floating-point runtime.
