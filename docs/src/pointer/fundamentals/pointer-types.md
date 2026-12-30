# Tipe Pointer di Zig

[← Kembali ke Fundamentals](index.md)

Zig membedakan tipe pointer berdasarkan jumlah item yang ditunjuk, kemungkinan nilai null, sentinel, dan atribut akses memori.

## Tipe utama

| Tipe       | Arti                                  | Catatan                                             |
| ---------- | ------------------------------------- | --------------------------------------------------- |
| `*T`       | Single-item pointer                   | Menunjuk tepat satu item; tidak null                |
| `*const T` | Single-item pointer read-only         | Tidak dapat memutasi child melalui pointer ini      |
| `*[N]T`    | Pointer ke array                      | Menunjuk satu objek array dengan panjang tetap `N`  |
| `[*]T`     | Many-item pointer                     | Menunjuk urutan item tanpa membawa panjang          |
| `[*:s]T`   | Sentinel-terminated many-item pointer | Menjamin sentinel `s` di akhir urutan               |
| `[]T`      | Slice                                 | Pointer many-item plus panjang runtime              |
| `[:s]T`    | Sentinel-terminated slice             | Slice dengan panjang dan sentinel                   |
| `?*T`      | Optional single-item pointer          | Dapat bernilai `null`                               |
| `?[*]T`    | Optional many-item pointer            | Dapat bernilai `null`; panjang tetap tidak disimpan |
| `[*c]T`    | C pointer                             | Tipe kompatibilitas hasil translasi header C        |

`[]T` dan `[:s]T` bukan pointer biasa. Keduanya adalah slice yang membawa informasi panjang.

## `*T`: single-item pointer

```c
var number: i32 = 12;
const pointer: *i32 = &number;
pointer.* += 1;
```

`*T` menunjuk tepat satu item `T`. Ia tidak boleh bernilai null. Jika ingin menunjuk objek yang dapat tidak tersedia, gunakan optional pointer.

## `*const T`: pointee read-only

```c
const fixed: i32 = 12;
const pointer: *const i32 = &fixed;
const copy = pointer.*;
```

Pointer ini dapat membaca child, tetapi tidak dapat mengubah child melalui pointer tersebut.

## `*[N]T`: pointer ke array

```c
var items = [_]u8{ 10, 20, 30 };
const array_pointer: *[3]u8 = &items;
array_pointer[1] = 99;
```

Tipe ini menunjuk satu objek array lengkap. Ukuran array diketahui melalui tipe dan properti `len`.

## `[*]T`: many-item pointer

```c
const items = [_]u8{ 10, 20, 30 };
const pointer: [*]const u8 = &items;
const first = pointer[0];
```

Many-item pointer dapat di-index dan menjalani pointer arithmetic. Ia tidak menyimpan panjang, sehingga batas akses harus diketahui dari kontrak lain.

## Sentinel pointer

```c
const message: [*:0]const u8 = "hello";
```

Tipe `[*:0]const u8` menyatakan bahwa urutan byte memiliki sentinel `0` di akhir. Tipe tersebut tidak menyimpan panjang.

## Optional pointer

```c
var maybe_number: ?*i32 = null;
```

`?*i32` dapat berisi pointer valid atau `null`. Periksa dan unwrap sebelum mengakses child.

## C pointer

```c
extern "c" fn consume(data: [*c]const u8) void;
```

`[*c]T` disediakan untuk kode C yang ditranslasikan. Ia lebih longgar daripada pointer Zig biasa dan sebaiknya tidak dijadikan tipe default untuk kode Zig murni.

## Memilih tipe yang tepat

- Satu objek: `*T` atau `*const T`.
- Satu array dengan panjang tetap: `*[N]T`.
- Buffer yang panjangnya diketahui: `[]T` atau `[]const T`.
- Pointer mentah dengan panjang disediakan terpisah: `[*]T`.
- String C yang dijamin null-terminated: `[*:0]const u8`.
- Referensi yang mungkin tidak tersedia: `?*T`.
- API hasil translasi C: `[*c]T`.

## Lihat juga

- [Many-item pointer](many-item-pointers.md)
- [Sentinel-terminated pointer](sentinel-terminated.md)
- [C pointer](../advanced/c-pointers.md)
