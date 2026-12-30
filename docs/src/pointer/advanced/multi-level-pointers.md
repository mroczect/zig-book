# Multi-Level Pointer

[← Kembali ke Advanced](index.md)

Pointer dapat menunjuk ke objek yang juga merupakan pointer. Bentuk ini disebut multi-level pointer atau pointer bertingkat.

## Pointer ke pointer

```c
var value: i32 = 10;
var pointer: *i32 = &value;
const pointer_to_pointer: *const *i32 = &pointer;

const result = pointer_to_pointer.*.*;
```

`pointer_to_pointer.*` menghasilkan pointer tingkat pertama. Dereference kedua menghasilkan nilai `i32`.

## Mengubah child melalui pointer bertingkat

```c
var value: i32 = 10;
var pointer: *i32 = &value;
const pointer_to_pointer: *const *i32 = &pointer;

pointer_to_pointer.*.* = 25;
```

Pointer paling luar read-only sebagai binding child pointer (`*const *i32`), tetapi pointer child tetap menunjuk `i32` mutable.

## Pointer ke optional

`*?T` berarti pointer ke satu nilai optional. Ini berbeda dari `?*T`, yang merupakan optional berisi pointer.

```c
var maybe_number: ?i32 = 10;
const pointer_to_optional: *?i32 = &maybe_number;

pointer_to_optional.* = null;
```

Bandingkan:

| Tipe        | Makna                                             |
| ----------- | ------------------------------------------------- |
| `?*T`       | Mungkin tidak ada pointer ke `T`                  |
| `*?T`       | Pointer selalu menunjuk slot optional `T`         |
| `**T`       | Pointer ke pointer ke `T`                         |
| `*const *T` | Pointer read-only ke child berupa pointer mutable |

## Struktur linked list

```c
const Node = struct {
    value: i32,
    next: ?*Node,
};
```

Field `next` menghubungkan node ke node berikutnya atau `null` jika tidak ada.

## Kapan diperlukan?

- API perlu mengganti pointer yang dipegang pemanggil;
- struktur data memiliki hubungan antar-node;
- interoperabilitas dengan C API yang menerima pointer ke pointer, misalnya `T **`;
- sebuah fungsi perlu mengubah slot optional atau slot pointer.

## Hindari tingkat yang tidak perlu

Jika fungsi hanya perlu mengubah nilai objek, `*T` biasanya cukup. `**T` menambah lapisan aliasing dan membuat kontrak lifetime serta mutasi lebih rumit.
