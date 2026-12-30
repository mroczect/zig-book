# Logical NOT (`!`)

Operator `!` membalik nilai boolean.

| Input   | Hasil `!` |
| ------- | --------- |
| `true`  | `false`   |
| `false` | `true`    |

Contoh:

```c
const std = @import("std");

pub fn main() void {
    const is_logged_in = true;
    const is_logged_out = !is_logged_in;

    std.debug.print("Logged in: {}\n", .{is_logged_in});
    std.debug.print("Logged out: {}\n", .{is_logged_out});
}
```

Output:

```text
Logged in: true
Logged out: false
```

## Negasi pada Variabel Mutable

```c
var enabled = false;
enabled = !enabled;
```

Setelah assignment, `enabled` menjadi `true`.

## NOT Bukan Bitwise Complement

`!` adalah logical NOT untuk boolean. Operator `~` merupakan bitwise complement untuk integer. Jangan menukar kedua operator tersebut.

```c
const is_valid = !is_empty;
const inverted_bits = ~@as(u8, 0b0000_1111);
```

## Double Negation

```c
!!value
```

Secara logis mengembalikan nilai boolean awal, tetapi biasanya tidak diperlukan. Jika variabel sudah bertipe `bool`, gunakan langsung.
