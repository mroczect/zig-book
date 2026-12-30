# Logical OR (`or`)

Operator `or` menghasilkan `true` jika setidaknya salah satu operand bernilai `true`.

## Truth Table

| A     | B     | `A or B` |
| ----- | ----- | -------- |
| false | false | false    |
| false | true  | true     |
| true  | false | true     |
| true  | true  | true     |

## Contoh Dasar

```c
const is_admin = false;
const is_moderator = true;

const can_manage_users = is_admin or is_moderator;
```

Hasilnya `true`, karena salah satu kondisi terpenuhi.

## Contoh Program

```c
const std = @import("std");

pub fn main() void {
    const is_weekend = false;
    const is_public_holiday = true;

    const is_day_off = is_weekend or is_public_holiday;

    std.debug.print("Day off: {}\n", .{is_day_off});
}
```

## Lebih dari Dua Kondisi

```c
const has_card = false;
const has_cash = true;
const has_digital_wallet = false;

const can_pay = has_card or has_cash or has_digital_wallet;
```

Hasilnya `true` karena setidaknya satu metode pembayaran tersedia.

## Catatan

Gunakan `or` ketika salah satu dari beberapa kondisi sudah cukup untuk membuat hasil benar. Operator ini juga melakukan short-circuit.
