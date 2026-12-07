# Boolean Examples

Kumpulan contoh ini merangkum penggunaan `bool` dalam program kecil.

## 1. Validasi Umur

```zig
const std = @import("std");

fn isAdult(age: u8) bool {
    return age >= 18;
}

pub fn main() void {
    const age: u8 = 19;
    std.debug.print("Adult: {}\n", .{isAdult(age)});
}
```

## 2. Validasi Akses

```zig
const std = @import("std");

fn canAccess(is_logged_in: bool, has_permission: bool, account_active: bool) bool {
    return is_logged_in and has_permission and account_active;
}

pub fn main() void {
    const allowed = canAccess(true, true, false);
    std.debug.print("Access: {}\n", .{allowed});
}
```

## 3. Pilihan Alternatif

```zig
const has_card = false;
const has_cash = true;
const can_pay = has_card or has_cash;
```

## 4. Membalik Flag

```zig
var is_enabled = false;
is_enabled = !is_enabled;
```

## 5. Boolean ke Bit

```zig
const is_ready: bool = true;
const ready_bit: u1 = @intFromBool(is_ready);
```

## 6. Jumlah Flag Aktif

```zig
const std = @import("std");

pub fn main() void {
    const flags = [_]bool{ true, false, true, true, false };
    var count: u32 = 0;

    for (flags) |flag| {
        if (flag) count += 1;
    }

    std.debug.print("Active: {d}\n", .{count});
}
```

## 7. Hasil Perbandingan

```zig
const std = @import("std");

pub fn main() void {
    const temperature: i32 = 28;
    const is_hot = temperature >= 30;
    const is_comfortable = temperature >= 20 and temperature < 30;

    std.debug.print("Hot: {}\n", .{is_hot});
    std.debug.print("Comfortable: {}\n", .{is_comfortable});
}
```

## 8. Boolean pada `if` Expression

```zig
const has_discount = true;
const price: u32 = if (has_discount) 80_000 else 100_000;
```

## 9. Fungsi Menghasilkan Boolean

```zig
fn isEven(value: u32) bool {
    return value % 2 == 0;
}
```

## 10. Menguji Semua Kombinasi AND

```zig
const std = @import("std");

fn both(a: bool, b: bool) bool {
    return a and b;
}

test "and truth table" {
    try std.testing.expect(!both(false, false));
    try std.testing.expect(!both(false, true));
    try std.testing.expect(!both(true, false));
    try std.testing.expect(both(true, true));
}
```
