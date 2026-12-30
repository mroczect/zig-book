# Dereference dan Optional Unwrap

[← Kembali ke Special](index.md)

Zig memakai beberapa bentuk ekspresi untuk mengambil nilai dari pointer atau payload optional.

## `pointer.*` — dereference

Untuk single-item pointer, `.*` mengakses child.

```c
var value: i32 = 10;
const pointer: *i32 = &value;

const copy = pointer.*;
pointer.* = 20;
```

Dereference hanya valid jika pointer menunjuk objek yang hidup, aligned, dan dapat diakses sesuai tipe.

## `optional.?` — unwrap optional

`.?` mengambil payload optional. Jika nilai `null`, ekspresi tersebut setara dengan `orelse unreachable`.

```c
const maybe_value: ?i32 = 5;
const value = maybe_value.?;
```

Jika null, program mengalami safety failure ketika runtime safety aktif. Ini bukan mekanisme fallback.

## `orelse` — nilai default

```c
const maybe_value: ?i32 = null;
const value = maybe_value orelse 0;
```

Jika optional berisi nilai, payload digunakan. Jika null, ekspresi di sisi kanan `orelse` digunakan.

Sisi kanan juga dapat berupa ekspresi yang tidak kembali, misalnya `return`:

```c
const value = maybe_value orelse return;
```

## Optional pointer

```c
const maybe_pointer: ?*const i32 = null;

if (maybe_pointer) |pointer| {
    const value = pointer.*;
    _ = value;
}
```

Pola `if (optional) |payload|` sering menjadi bentuk yang paling jelas karena pemeriksaan dan unwrap berada dalam satu struktur.

## Ringkasan

| Bentuk                  | Tujuan                          | Jika optional null             |
| ----------------------- | ------------------------------- | ------------------------------ |
| `pointer.*`             | Dereference single-item pointer | Bukan optional unwrap          |
| `maybe.?`               | Ambil payload                   | `unreachable` / safety failure |
| `maybe orelse fallback` | Ambil payload atau fallback     | Gunakan fallback               |
| `if (maybe)             | value                           | `                              | Unwrap dalam cabang | Cabang payload dilewati |
