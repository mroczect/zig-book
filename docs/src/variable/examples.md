# Variable Examples

Kumpulan contoh ini menggabungkan beberapa konsep variable. Setiap contoh sebaiknya disimpan dan dijalankan sebagai file `.zig` terpisah.

## 1. Const local

```c
const std = @import("std");

pub fn main() void {
    const application_name: []const u8 = "Zig Book";
    std.debug.print("{s}\n", .{application_name});
}
```

## 2. Mutable counter

```c
const std = @import("std");

pub fn main() void {
    var counter: u32 = 0;
    counter += 1;
    counter += 1;

    std.debug.print("Counter: {d}\n", .{counter});
}
```

## 3. Type inference

```c
const std = @import("std");

pub fn main() void {
    const enabled = true;
    const name = "Zig";

    std.debug.print("enabled={any}, name={s}\n", .{ enabled, name });
}
```

## 4. Runtime value in const binding

```c
const std = @import("std");

fn currentValue() u32 {
    return 42;
}

pub fn main() void {
    const value: u32 = currentValue();
    std.debug.print("{d}\n", .{value});
}
```

## 5. Namespace-level state

```c
const std = @import("std");

var visits: u32 = 0;

fn recordVisit() void {
    visits += 1;
}

pub fn main() void {
    recordVisit();
    recordVisit();

    std.debug.print("Visits: {d}\n", .{visits});
}
```

## 6. Struct field versus namespace variable

```c
const std = @import("std");

const Session = struct {
    var created_count: u32 = 0;

    id: u32,
};

pub fn main() void {
    var first = Session{ .id = 1 };
    var second = Session{ .id = 2 };

    Session.created_count += 2;

    first.id = 10;
    second.id = 20;

    std.debug.print("{d}, {d}, created={d}\n", .{
        first.id,
        second.id,
        Session.created_count,
    });
}
```

## 7. Comptime variable

```c
const std = @import("std");

pub fn main() void {
    comptime var value: u32 = 5;
    value *= 2;

    std.debug.print("Value: {d}\n", .{value});
}
```

## 8. Destructuring

```c
const std = @import("std");

pub fn main() void {
    var x: u32 = 0;
    var y: u32 = 0;

    const pair = .{ 10, 20 };
    x, y = pair;

    std.debug.print("x={d}, y={d}\n", .{ x, y });
}
```

## 9. Testing a stateful function

```c
const std = @import("std");

fn nextCounter(current: *u32) void {
    current.* += 1;
}

test "counter increments" {
    var counter: u32 = 0;
    nextCounter(&counter);
    try std.testing.expectEqual(1, counter);
}
```

Contoh terakhir menggunakan pointer untuk memodifikasi state milik pemanggil. Ini hanya satu pola yang mungkin; tidak semua variable mutable membutuhkan pointer.
