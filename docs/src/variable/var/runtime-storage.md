# `var` dan Runtime Storage

`var` menyatakan binding mutable. Pada local variable, nilai dapat berubah saat program berjalan.

## Contoh runtime mutation

```c
const std = @import("std");

pub fn main() void {
    var value: u32 = 10;
    value += 1;

    std.debug.print("{d}\n", .{value});
}
```

## `var` tidak berarti heap allocation

Jangan menyimpulkan bahwa setiap `var` berada di heap. Memory location bergantung pada konteks dan implementasi:

- local `var` secara konseptual menjadi bagian dari stack frame function;
- namespace-level `var` berada pada global data storage;
- memori hasil allocator ditentukan oleh implementasi allocator;
- optimizer dapat menghilangkan storage fisik jika tidak dibutuhkan oleh hasil program.

Jadi, keyword `var` mengatur mutability, bukan memilih stack atau heap.

## Mutasi dan alamat

Jika alamat local variable diambil, pointer harus digunakan hanya selama objek target masih hidup. Jangan mengembalikan pointer ke local variable yang lifetime-nya berakhir ketika function return.

Baca [Lifetime](../scope/lifetime.md) dan [Pointer qualification](../const/pointer-qualification.md).
