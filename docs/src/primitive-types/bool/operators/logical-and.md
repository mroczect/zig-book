# Logical AND (`and`)

Operator `and` menghasilkan `true` hanya ketika kedua operand bernilai `true`.

## Truth Table

| A     | B     | `A and B` |
| ----- | ----- | --------- |
| false | false | false     |
| false | true  | false     |
| true  | false | false     |
| true  | true  | true      |

## Contoh Dasar

```c
const is_logged_in = true;
const has_permission = true;

const can_open_dashboard = is_logged_in and has_permission;
```

`can_open_dashboard` bernilai `true` hanya jika pengguna login dan memiliki izin.

## Contoh Program

```c
const std = @import("std");

pub fn main() void {
    const age: u8 = 20;
    const has_id = true;

    const can_enter = age >= 18 and has_id;

    std.debug.print("Can enter: {}\n", .{can_enter});
}
```

## Lebih dari Dua Kondisi

```c
const is_logged_in = true;
const has_permission = true;
const account_is_active = false;

const can_access = is_logged_in and has_permission and account_is_active;
```

Karena satu operand bernilai `false`, hasil keseluruhan adalah `false`.

## Catatan

Gunakan `and` untuk menyatakan semua syarat harus terpenuhi. Operator ini juga melakukan short-circuit; lihat [Short-circuit Evaluation](short-circuit.md).
