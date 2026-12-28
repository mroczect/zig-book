# Namespace-Level Variables

Namespace-level variable dideklarasikan pada file scope atau di dalam namespace container, bukan di dalam function body.

Setiap file Zig secara implisit merupakan `struct`, sehingga deklarasi top-level berada di namespace file tersebut.

## Contoh top-level declarations

```c
const std = @import("std");

const default_port: u16 = 8080;
var request_count: u64 = 0;

pub fn main() void {
    request_count += 1;
    std.debug.print("port={d}, requests={d}\n", .{
        default_port,
        request_count,
    });
}
```

## Lifetime dan analysis

Menurut Language Reference, namespace-level variables:

- memiliki global lifetime;
- bersifat order-independent;
- dianalisis secara lazy;
- initializer-nya secara implisit dievaluasi pada compile time.

Jika namespace-level declaration menggunakan `const`, nilainya compile-time-known. Jika menggunakan `var`, nilainya runtime-known.

## Deklarasi tidak harus muncul sebelum penggunaan

Karena namespace-level declarations order-independent, deklarasi dapat dirujuk dari deklarasi lain dalam namespace yang sama tanpa bergantung pada urutan teks sederhana.

## `const` dan `var` tetap berbeda

```c
const application_name = "Zig Book";
var total_visits: u64 = 0;
```

`application_name` tidak berubah. `total_visits` menyimpan state mutable dengan lifetime global.

## Shared mutable state

Namespace-level `var` dapat diakses dari banyak bagian program. Jika ada akses bersamaan dari beberapa thread, diperlukan strategi sinkronisasi yang sesuai. `var` sendiri tidak membuat akses thread-safe.
