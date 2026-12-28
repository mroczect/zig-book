# Contoh Penerapan Operator

[← Kembali ke Operator](index.md)

Contoh berikut menggunakan sintaks Zig dan masing-masing menonjolkan satu kelompok operator.

## 1. Aritmetika dan overflow eksplisit

```c
const std = @import("std");

pub fn main() void {
    const a: u8 = 250;
    const b: u8 = 10;

    const wrapped = a +% b;
    const saturated = a +| b;

    std.debug.print("wrapped = {d}\n", .{wrapped});
    std.debug.print("saturated = {d}\n", .{saturated});
}
```

## 2. Pembagian negatif

```c
const std = @import("std");

pub fn main() void {
    const a: i32 = -10;
    const b: i32 = 3;

    std.debug.print("trunc = {d}\n", .{@divTrunc(a, b)});
    std.debug.print("floor = {d}\n", .{@divFloor(a, b)});
    std.debug.print("ceil = {d}\n", .{@divCeil(a, b)});
    std.debug.print("rem = {d}\n", .{@rem(a, b)});
    std.debug.print("mod = {d}\n", .{@mod(a, b)});
}
```

## 3. Bit flags

```c
const std = @import("std");

const FLAG_READ: u8 = 0b0000_0001;
const FLAG_WRITE: u8 = 0b0000_0010;
const FLAG_EXECUTE: u8 = 0b0000_0100;

pub fn main() void {
    var flags: u8 = 0;
    flags |= FLAG_READ;
    flags |= FLAG_EXECUTE;

    const can_read = (flags & FLAG_READ) != 0;
    const can_write = (flags & FLAG_WRITE) != 0;

    std.debug.print("read = {}\n", .{can_read});
    std.debug.print("write = {}\n", .{can_write});
}
```

## 4. Guard optional dengan short-circuit

```c
const std = @import("std");

fn positive_or_zero(value: ?i32) i32 {
    if (value != null and value.? > 0) {
        return value.?;
    }
    return 0;
}

pub fn main() void {
    std.debug.print("value = {d}\n", .{positive_or_zero(42)});
}
```

## 5. Optional dengan `orelse`

```c
const std = @import("std");

fn find(values: []const i32, target: i32) ?usize {
    for (values, 0..) |value, index| {
        if (value == target) return index;
    }
    return null;
}

pub fn main() void {
    const values = [_]i32{ 10, 20, 30, 40 };
    const index = find(&values, 30) orelse values.len;
    std.debug.print("index = {d}\n", .{index});
}
```

## 6. Error union

```c
const std = @import("std");

fn parse_positive(text: []const u8) !u32 {
    const value = try std.fmt.parseInt(u32, text, 10);
    if (value == 0) return error.NotPositive;
    return value;
}

pub fn main() void {
    const result = parse_positive("42") catch |err| {
        std.debug.print("error: {}\n", .{err});
        return;
    };

    std.debug.print("result = {d}\n", .{result});
}
```

## 7. Array concatenation

```c
const first = [_]u8{ 1, 2 };
const second = [_]u8{ 3, 4 };
const combined = first ++ second;
```

## 8. Shift dan mask

```c
const FLAG_A: u8 = 1 << 0;
const FLAG_B: u8 = 1 << 1;
const combined = FLAG_A | FLAG_B;
```

Gunakan tanda kurung ketika ekspresi bit menjadi lebih kompleks.
