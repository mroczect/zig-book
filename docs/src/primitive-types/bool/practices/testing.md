# Testing Boolean Logic

Boolean dapat diuji menggunakan test declaration Zig dan fungsi pada `std.testing`.

## `std.testing.expect`

`expect` menerima kondisi `bool` dan melaporkan kegagalan jika hasilnya `false`.

```zig
const std = @import("std");

test "logical and" {
    try std.testing.expect(true and true);
    try std.testing.expect(!(true and false));
}
```

## `std.testing.expectEqual`

Gunakan `expectEqual` ketika ingin membandingkan nilai aktual dan nilai yang diharapkan.

```zig
const std = @import("std");

test "boolean equality" {
    const actual = 10 > 5;
    try std.testing.expectEqual(true, actual);
}
```

## Menguji Fungsi Predikat

```zig
const std = @import("std");

fn isAdult(age: u8) bool {
    return age >= 18;
}

test "adult boundary" {
    try std.testing.expect(!isAdult(17));
    try std.testing.expect(isAdult(18));
    try std.testing.expect(isAdult(19));
}
```

## Uji Truth Table

Uji kombinasi semua input untuk fungsi logika kecil:

```zig
const std = @import("std");

fn canAccess(is_logged_in: bool, has_permission: bool) bool {
    return is_logged_in and has_permission;
}

test "can access requires both conditions" {
    try std.testing.expect(!canAccess(false, false));
    try std.testing.expect(!canAccess(false, true));
    try std.testing.expect(!canAccess(true, false));
    try std.testing.expect(canAccess(true, true));
}
```

## Jalankan Test

```bash
zig test bool_tests.zig
```

## Tips Pengujian

- Uji semua kombinasi input untuk fungsi boolean kecil.
- Uji batas kondisi, misalnya `17`, `18`, dan `19` untuk batas usia 18.
- Uji nilai `true` dan `false` secara eksplisit.
- Hindari hanya menguji kasus yang diperkirakan berhasil.
