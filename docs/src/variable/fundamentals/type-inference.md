# Variable Type Inference

Type inference adalah kemampuan compiler menyimpulkan tipe variabel dari initializer atau konteks ekspresi.

## Inferensi dari literal

```c
const enabled = true;
const name = "Zig";
const count: u32 = 10;
```

Compiler dapat menyimpulkan `bool` untuk `enabled` dan tipe slice konstan untuk string literal `name`. Pada `count`, tipe diberikan secara eksplisit.

## `const value = 1` dan `var value = 1`

Contoh ini sangat penting di Zig:

```c
const x = 1;
```

Literal integer `1` memiliki tipe `comptime_int` ketika belum dicoerce ke tipe integer runtime tertentu. Karena `x` adalah `const`, nilai compile-time tersebut dapat dipertahankan.

Sebaliknya:

```c
// Tidak valid: var x = 1;
```

Mutable local variable tidak dapat dibiarkan dengan tipe `comptime_int`, karena variabel runtime membutuhkan tipe runtime yang konkret.

Tentukan tipe eksplisit:

```c
var x: u8 = 1;
```

Atau beri konteks tipe melalui `@as`:

```c
var x = @as(u8, 1);
```

## Boolean dan string

```c
const is_ready = true;
const greeting = "Hello";
```

Tipe ditentukan oleh bentuk literal. `is_ready` adalah `bool`; `greeting` adalah string literal yang dapat dicoerce ke tipe slice yang sesuai.

## `@TypeOf`

Gunakan builtin `@TypeOf` untuk memeriksa tipe ekspresi:

```c
const std = @import("std");

pub fn main() void {
    const count: u16 = 42;
    std.debug.print("{s}\n", .{@typeName(@TypeOf(count))});
}
```

`@TypeOf` menghasilkan type value pada compile time. `@typeName` mengubah informasi tipe menjadi string compile-time.

## Kapan menulis tipe eksplisit?

Tulis tipe secara eksplisit ketika:

- lebar integer penting (`u8`, `u32`, `usize`);
- tipe variabel tidak jelas dari initializer;
- API atau struktur data mengharuskan tipe tertentu;
- tipe hasil inference dapat mengejutkan pembaca;
- kamu sedang belajar dan ingin memperjelas konsep.

Type inference mengurangi pengulangan, tetapi bukan alasan untuk membuat tipe menjadi misterius.
