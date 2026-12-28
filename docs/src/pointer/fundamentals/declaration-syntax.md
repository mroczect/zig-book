# Syntax Deklarasi Pointer

[← Kembali ke Fundamentals](index.md)

Tanda `*` di depan tipe child menyatakan pointer ke satu item. Bentuk `[*]` menyatakan many-item pointer. Prefix `?` menyatakan bahwa nilai pointer tersebut optional.

## Bentuk umum

```text
*T                 single-item pointer
*const T           single-item pointer dengan child read-only
*[N]T              pointer ke array berisi N item
[*]T               many-item pointer
[*:0]T             sentinel-terminated many-item pointer
?*T                optional single-item pointer
?[*]T              optional many-item pointer
[*c]T              C pointer
[]T                slice
[:0]T              sentinel-terminated slice
```

## Deklarasi dasar

```c
var count: i32 = 3;
const mutable_pointer: *i32 = &count;

const fixed: i32 = 8;
const read_only_pointer: *const i32 = &fixed;
```

`mutable_pointer` adalah binding konstan yang menyimpan pointer ke child mutable. `read_only_pointer` menunjuk child yang tidak dapat dimutasi melalui pointer tersebut.

## Pointer ke array dan many-item pointer

```c
var values = [_]u16{ 10, 20, 30 };

const whole_array: *[3]u16 = &values;
const first_item: *u16 = &values[0];
const many_items: [*]u16 = values[0..].ptr;
```

Ketiganya berawal dari data yang sama, tetapi tipe dan kontraknya berbeda.

## Pointer dalam parameter fungsi

```c
fn reset(value: *i32) void {
    value.* = 0;
}

fn inspect(value: *const i32) i32 {
    return value.*;
}
```

Gunakan `*T` jika fungsi memang perlu memutasi child. Gunakan `*const T` jika fungsi hanya memerlukan akses baca ke satu objek. Untuk rentang data, pertimbangkan slice.

## Pointer ke struct

```c
const Point = struct {
    x: i32,
    y: i32,
};

var point = Point{ .x = 2, .y = 4 };
const pointer: *Point = &point;
pointer.x = 10;
```

Akses field struct melalui pointer dapat menggunakan dot (`pointer.x`). Zig tidak memakai operator `->` untuk akses field pointer seperti C.

## Pointer ke pointer

```c
var value: i32 = 5;
var pointer: *i32 = &value;
const pointer_to_pointer: *const *i32 = &pointer;
```

Tipe pointer bertingkat dibahas pada [Multi-level pointer](../advanced/multi-level-pointers.md).

## `anyopaque`

`*anyopaque` adalah pointer type-erased untuk membawa alamat tanpa menyatakan tipe child secara spesifik. Karena child `anyopaque` tidak memiliki ukuran yang diketahui, pointer ini bukan pengganti `[*]T` untuk indexing atau pointer arithmetic.

```c
var value: u32 = 42;
const raw: *anyopaque = @ptrCast(&value);
```

## Ringkasan

Tentukan tipe berdasarkan kontrak objek yang ditunjuk. Jangan memilih `[*]T` hanya karena terlihat lebih umum; jika panjang tersedia, slice biasanya menyampaikan informasi yang lebih lengkap.
