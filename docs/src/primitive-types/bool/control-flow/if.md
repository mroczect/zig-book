# Boolean dalam `if`

`if` menjalankan cabang berdasarkan nilai boolean.

## `if` Dasar

```zig
const std = @import("std");

pub fn main() void {
    const is_logged_in = true;

    if (is_logged_in) {
        std.debug.print("Welcome\n", .{});
    }
}
```

Jika kondisi `true`, blok dijalankan. Jika `false`, blok dilewati.

## `if ... else`

```zig
const is_online = false;

if (is_online) {
    // User sedang online.
} else {
    // User sedang offline.
}
```

## `else if`

```zig
const score: u8 = 85;

if (score >= 90) {
    // Grade A.
} else if (score >= 80) {
    // Grade B.
} else if (score >= 70) {
    // Grade C.
} else {
    // Belum lulus.
}
```

Setiap kondisi perbandingan menghasilkan `bool`.

## `if` sebagai Expression

`if` dapat menghasilkan nilai jika semua cabang yang relevan menghasilkan tipe yang kompatibel.

```zig
const is_member = true;
const fee: u32 = if (is_member) 0 else 10;
```

`fee` bernilai `0`.

## Tidak Ada Implicit Truthiness

Tidak valid:

```zig
const count: u32 = 5;

if (count) {
    // Integer bukan kondisi bool.
}
```

Benar:

```zig
if (count != 0) {
    // Sekarang kondisi bertipe bool.
}
```
