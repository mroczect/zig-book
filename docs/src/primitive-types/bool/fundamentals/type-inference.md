# Boolean Type Inference dan `@TypeOf`

Zig dapat menyimpulkan tipe boolean berdasarkan ekspresi yang digunakan.

## Inferensi dari Literal

```zig
const enabled = true;
const disabled = false;
```

Keduanya disimpulkan sebagai `bool`.

## Inferensi dari Perbandingan

```zig
const age: u8 = 21;
const is_adult = age >= 18;
```

`is_adult` bertipe `bool` karena operator `>=` menghasilkan boolean.

## Memeriksa Tipe dengan `@TypeOf`

```zig
const std = @import("std");

pub fn main() void {
    const is_ready = true;
    const has_permission = 5 > 2;

    std.debug.print("{s}\n", .{@typeName(@TypeOf(is_ready))});
    std.debug.print("{s}\n", .{@typeName(@TypeOf(has_permission))});
}
```

Keduanya mencetak `bool`.

## Kapan Menulis Tipe Eksplisit?

Gunakan anotasi eksplisit ketika memperjelas maksud atau ketika konteks tipe tidak cukup jelas:

```zig
const is_valid: bool = input_length > 0;
```

Type inference lebih ringkas ketika jenis ekspresi sudah jelas:

```zig
const is_valid = input_length > 0;
```

Keduanya valid.

## Tips

- Tidak perlu menulis `: bool` setiap kali jika ekspresi sudah jelas.
- Gunakan `@TypeOf` ketika sedang belajar, melakukan generic programming, atau memeriksa tipe hasil ekspresi.
- Jangan mengasumsikan bahwa setiap ekspresi yang tampak seperti kondisi otomatis bertipe `bool`; periksa signature API jika memakai fungsi dari library.
