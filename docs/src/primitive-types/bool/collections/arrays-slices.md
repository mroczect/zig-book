# Boolean Arrays and Slices

Array dan slice dapat menggunakan `bool` sebagai tipe elemen.

## Array Boolean

```zig
const std = @import("std");

pub fn main() void {
    const flags = [_]bool{ true, false, true, false };

    for (flags, 0..) |flag, index| {
        std.debug.print("flags[{d}] = {}\n", .{ index, flag });
    }
}
```

Array memiliki panjang tetap yang diketahui dari tipe atau initializer.

## Mutable Array

```zig
var flags = [_]bool{ false, false, false };
flags[1] = true;
```

Elemen kedua sekarang bernilai `true`.

## Slice Boolean

```zig
var flags = [_]bool{ true, false, true };
const active_flags: []bool = flags[0..];

active_flags[1] = true;
```

Slice memberikan akses ke data yang sama, bukan membuat salinan elemen secara otomatis.

## Menghitung Jumlah Flag Aktif

```zig
const std = @import("std");

pub fn main() void {
    const flags = [_]bool{ true, false, true, true };
    var active_count: u32 = 0;

    for (flags) |flag| {
        if (flag) {
            active_count += 1;
        }
    }

    std.debug.print("Active flags: {d}\n", .{active_count});
}
```

## Tips

- Gunakan array jika jumlah elemen tetap.
- Gunakan slice ketika panjang data perlu direpresentasikan saat runtime.
- Jangan berasumsi array `bool` otomatis dipadatkan menjadi satu bit per elemen.
- Untuk bit-level layout yang eksplisit, pelajari `bitpack struct`.
