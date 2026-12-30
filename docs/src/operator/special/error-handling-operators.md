# Error Handling Expressions

[← Kembali ke Special](index.md)

Zig menggunakan error union untuk menyatakan hasil yang dapat berupa nilai sukses atau error. Bentuk `try` dan `catch` membantu meneruskan atau menangani error.

## Error union

Tipe `!T` berarti fungsi dapat mengembalikan error atau nilai bertipe `T`.

```c
fn parse_value(text: []const u8) !u32 {
    return try std.fmt.parseInt(u32, text, 10);
}
```

Contoh tersebut membutuhkan `const std = @import("std");` pada file yang memuatnya.

## `try` — meneruskan error

`try expression` setara dengan menangani error menggunakan `catch |err| return err`.

```c
fn load() ![]const u8 {
    const data = try read_data();
    return data;
}
```

Jika `read_data` menghasilkan error, error tersebut langsung diteruskan kepada pemanggil.

## `catch` — menangani error

`catch` mengambil jalur ketika operand error union menghasilkan error.

```c
const data = read_data() catch |err| {
    std.debug.print("gagal: {}\n", .{err});
    return err;
};
```

Tipe return context harus memungkinkan error yang dikembalikan.

## `catch` dengan nilai pengganti

```c
const parsed = parse_value("invalid") catch 0;
```

Nilai di sisi kanan harus sesuai dengan tipe payload error union.

## `catch unreachable`

```c
const value = parse_value("42") catch unreachable;
```

Bentuk ini menyatakan bahwa error dianggap mustahil. Jika error benar-benar terjadi, program mencapai `unreachable` dan mengalami Illegal Behavior. Gunakan hanya ketika kontrak program benar-benar menjamin keberhasilan.

## `orelse` berbeda dari `catch`

- `orelse` menangani optional (`?T`) ketika nilainya `null`.
- `catch` menangani error union (`!T`) ketika hasilnya error.

```c
const maybe: ?u32 = null;
const optional_value = maybe orelse 0;

const result: error{Failed}!u32 = error.Failed;
const error_value = result catch 0;
```

## `||` — menggabungkan error set

Pada Zig, `||` juga digunakan untuk menggabungkan dua error set. Ini bukan logical OR.

```c
const ReadError = error{ Missing };
const ParseError = error{ Invalid };
const CombinedError = ReadError || ParseError;
```

## Ringkasan

| Bentuk                     | Digunakan untuk | Tujuan                    |
| -------------------------- | --------------- | ------------------------- |
| `try expr`                 | Error union     | Meneruskan error          |
| `expr catch fallback`      | Error union     | Memberi nilai pengganti   |
| `expr catch                | err             | ...`                      | Error union | Menangani error secara eksplisit |
| `catch unreachable`        | Error union     | Menyatakan error mustahil |
| `optional orelse fallback` | Optional        | Mengatasi `null`          |
| `ErrorA                    |                 | ErrorB`                   | Error set   | Menggabungkan error set          |
