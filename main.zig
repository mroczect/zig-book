const std = @import("std");

pub fn main() void {
    const x :u8 = 1;
    const y = x;
    std.debug.print("{d}\n", .{x});
    std.debug.print("{d}\n", .{y});
}