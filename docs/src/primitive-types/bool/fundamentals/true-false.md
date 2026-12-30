# Boolean Literals: `true` dan `false`

Zig menyediakan dua nilai literal untuk tipe boolean:

| Literal | Makna                              |
| ------- | ---------------------------------- |
| `true`  | Kondisi benar atau terpenuhi       |
| `false` | Kondisi salah atau tidak terpenuhi |

Keduanya merupakan nilai primitif Zig.

## Deklarasi Eksplisit

```c
const is_open: bool = true;
const is_closed: bool = false;
```

## Deklarasi dengan Type Inference

```c
const is_open = true;
const is_closed = false;
```

Compiler menyimpulkan kedua variabel bertipe `bool`.

## Mengubah Nilai Mutable

```c
const std = @import("std");

pub fn main() void {
    var is_running: bool = false;

    is_running = true;
    std.debug.print("Running: {}\n", .{is_running});

    is_running = false;
    std.debug.print("Running: {}\n", .{is_running});
}
```

Output:

```text
Running: true
Running: false
```

Gunakan `var` hanya ketika binding memang akan diubah. Jika nilainya tidak berubah, gunakan `const`.

## Nilai Boolean dari Ekspresi

Boolean tidak harus ditulis langsung sebagai literal. Banyak operasi menghasilkan boolean:

```c
const has_items = items_count > 0;
const passwords_match = password == confirmation;
const is_valid = age >= 18;
```

Ekspresi di sebelah kanan masing-masing assignment menghasilkan `bool`.
