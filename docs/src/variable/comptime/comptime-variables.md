# `comptime var`

`comptime var` adalah variable mutable yang nilai dan seluruh operasi load/store-nya harus diketahui dan dievaluasi pada compile time.

## Syntax

```c
comptime var count: u32 = 0;
```

Tidak seperti `var` biasa, `comptime var` tidak menyimpan perubahan untuk dilakukan saat program berjalan. Perubahannya dilakukan selama semantic analysis.

## Contoh

```c
const std = @import("std");

pub fn main() void {
    comptime var value: u32 = 1;
    value += 1;

    std.debug.print("Value: {d}\n", .{value});
}
```

Nilai `value` dihitung saat compile time dan dapat digunakan sebagai nilai konstan pada kode yang dihasilkan.

## Bandingkan dengan `var`

```c
var runtime_value: u32 = 1;
runtime_value += 1;
```

`runtime_value` adalah mutable local variable biasa. Nilainya tidak dijamin diketahui compiler saat compile time.

## Kapan dibutuhkan?

- membangun nilai atau tabel saat compile time;
- melakukan iterasi compile-time;
- membuat data yang bergantung pada parameter compile-time;
- melakukan perhitungan yang harus selesai sebelum runtime.

Jangan gunakan `comptime var` hanya karena initializer-nya literal. Gunakan hanya ketika evaluasi compile-time memang dibutuhkan.
