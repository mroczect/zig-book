# `comptime_int`

[← Kembali ke Integer](../index.md)

`comptime_int` adalah tipe khusus untuk integer literal dan nilai integer yang diketahui pada compile time.

Tipe ini berbeda dari `u8`, `i32`, atau `u64` yang memiliki lebar bit tertentu.

## Integer literal menggunakan `comptime_int`

```zig
const value = 123;
```

Tanpa tipe target lain, tipe literal integer ini adalah `comptime_int`.

Periksa menggunakan:

```zig
const std = @import("std");

pub fn main() void {
    const value = 123;
    std.debug.print("type: {s}\n", .{@typeName(@TypeOf(value))});
}
```

## Coercion ke tipe integer nyata

Ketika konteks menentukan tipe tujuan, literal dapat dikonversi ke tipe tersebut selama nilainya dapat direpresentasikan.

```zig
const byte: u8 = 123;
const signed: i32 = -123;
```

Tipe hasil masing-masing adalah `u8` dan `i32`.

## Mengapa `var value = 1` bermasalah?

Contoh berikut tidak valid untuk variabel runtime:

```zig
pub fn main() void {
    var value = 1;
    value += 1;
}
```

Karena inferensi literal tersebut menghasilkan `comptime_int`, sedangkan `comptime_int` hanya digunakan untuk nilai yang diketahui saat compile time. Variabel runtime yang dapat berubah harus mempunyai tipe runtime dengan lebar tertentu.

Tulis tipe eksplisit:

```zig
pub fn main() void {
    var value: u32 = 1;
    value += 1;
}
```

## `const` dan `var`

```zig
const compile_time_value = 42;
var runtime_value: u32 = 42;
```

`const compile_time_value` dapat tetap diketahui saat compile time. `runtime_value` adalah variabel bertipe `u32` yang dapat dimutasi.

Jangan membuat kesimpulan bahwa semua `const` selalu compile-time dalam semua konteks. Keyword `comptime` dapat digunakan ketika nilai atau evaluasi memang wajib terjadi saat kompilasi.

## `comptime_int` bukan BigInt runtime

`comptime_int` tidak membuat program memiliki integer arbitrer tanpa batas saat runtime. Ia adalah tipe compile-time-only. Ketika nilai perlu disimpan atau diproses saat runtime, pilih tipe integer dengan lebar yang jelas.

## Contoh operasi saat compile time

```zig
const result = 1_000 * 2 + 50;
const number: u16 = result;
```

Kompiler menghitung ekspresi literal dan kemudian memeriksa apakah nilai akhir muat ke `u16`.

## Kesalahan umum

- Menganggap `comptime_int` sama dengan `i64`.
- Menganggap angka literal selalu langsung mempunyai tipe runtime.
- Membuat mutable local variable tanpa menentukan tipe, lalu berharap `comptime_int` menjadi integer runtime.
- Mengira `@intCast` diperlukan untuk semua literal. Sering kali contextual coercion sudah cukup.
