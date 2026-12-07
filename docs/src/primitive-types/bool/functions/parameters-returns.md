# Boolean Parameters and Return Values

Boolean dapat digunakan sebagai parameter maupun return type fungsi.

## Boolean sebagai Return Type

```zig
fn isAdult(age: u8) bool {
    return age >= 18;
}
```

Fungsi menerima umur dan mengembalikan hasil pemeriksaan.

## Menggunakan Return Value

```zig
const std = @import("std");

fn isEven(value: u32) bool {
    return value % 2 == 0;
}

pub fn main() void {
    const result = isEven(12);

    if (result) {
        std.debug.print("Even number\n", .{});
    }
}
```

## Boolean sebagai Parameter

```zig
fn setFeature(enabled: bool) void {
    if (enabled) {
        // Aktifkan perilaku fitur.
    } else {
        // Nonaktifkan perilaku fitur.
    }
}
```

Pemanggilan:

```zig
setFeature(true);
setFeature(false);
```

## Nama Fungsi Predikat

Fungsi yang mengembalikan boolean sering dinamai dengan bentuk pertanyaan atau kondisi:

- `isValid`
- `hasPermission`
- `canRetry`
- `shouldClose`

Nama tersebut membantu pembaca memahami bahwa hasil fungsi adalah jawaban boolean.

## Tips API

Jika fungsi hanya memeriksa keadaan, boolean return type cocok. Jika fungsi perlu menjelaskan banyak hasil berbeda, pertimbangkan `enum` atau error union daripada memaksakan semuanya ke satu boolean.
