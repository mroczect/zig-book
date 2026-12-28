# Contoh Penerapan Pointer

[← Kembali ke Pointer](index.md)

Contoh di bawah menggunakan sintaks Zig dan berfokus pada satu konsep pada setiap bagian.

## 1. Mengubah nilai melalui fungsi

```c
const std = @import("std");

fn increment(pointer: *i32) void {
    pointer.* += 1;
}

pub fn main() void {
    var value: i32 = 41;
    increment(&value);
    std.debug.print("value = {d}\n", .{value});
}
```

## 2. Membaca struct melalui pointer const

```c
const Point = struct { x: i32, y: i32 };

fn distance_squared(point: *const Point) i32 {
    return point.x * point.x + point.y * point.y;
}
```

## 3. Menjumlahkan slice

```c
fn sum(values: []const i32) i32 {
    var total: i32 = 0;
    for (values) |value| total += value;
    return total;
}

pub fn main() void {
    const values = [_]i32{ 1, 2, 3, 4, 5 };
    const result = sum(&values);
    _ = result;
}
```

## 4. Optional pointer

```c
fn find_first(values: []u8, target: u8) ?*u8 {
    for (values) |*item| {
        if (item.* == target) return item;
    }
    return null;
}

pub fn main() void {
    var values = [_]u8{ 4, 8, 12 };
    if (find_first(&values, 8)) |pointer| {
        pointer.* = 9;
    }
}
```

Pointer yang dikembalikan menunjuk elemen dalam slice yang diberikan. Karena itu, slice asal harus tetap hidup selama pointer digunakan.

## 5. Linked list sederhana

```c
const std = @import("std");

const Node = struct {
    value: i32,
    next: ?*Node,
};

pub fn main() void {
    var third = Node{ .value = 3, .next = null };
    var second = Node{ .value = 2, .next = &third };
    var first = Node{ .value = 1, .next = &second };

    var current: ?*Node = &first;
    while (current) |node| {
        std.debug.print("{d} ", .{node.value});
        current = node.next;
    }
    std.debug.print("\n", .{});
}
```

Semua node pada contoh berada dalam scope `main`, sehingga lifetime-nya mencakup traversal.

## 6. Sentinel string

```c
const std = @import("std");

pub fn main() void {
    const c_string: [*:0]const u8 = "zig";
    const text = std.mem.span(c_string);
    std.debug.print("length = {d}\n", .{text.len});
}
```

## 7. Pointer arithmetic

```c
const values = [_]u16{ 100, 200, 300, 400 };
var pointer: [*]const u16 = values[0..].ptr;

pointer += 2;
const current = pointer[0]; // 300
_ = current;
```

## 8. Mengubah pointer menjadi alamat integer

```c
var value: u32 = 10;
const pointer: *u32 = &value;
const address: usize = @intFromPtr(pointer);
_ = address;
```

Jangan dereference pointer yang dibentuk dari integer alamat kecuali alamat tersebut dijamin valid oleh sistem atau API.
