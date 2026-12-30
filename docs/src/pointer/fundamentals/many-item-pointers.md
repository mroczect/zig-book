# Many-Item Pointer

[← Kembali ke Fundamentals](index.md)

`[*]T` adalah pointer ke urutan item bertipe `T` dengan jumlah item yang tidak tercantum pada tipe. Many-item pointer membawa alamat awal, tetapi tidak membawa panjang.

## Bentuk dasar

```c
const values = [_]u8{ 10, 20, 30, 40 };
const pointer: [*]const u8 = values[0..].ptr;

const first = pointer[0];
const third = pointer[2];
```

Indeks memakai `usize`. Pastikan indeks berada dalam wilayah memori yang benar-benar valid.

## Mutasi melalui many-item pointer

```c
var values = [_]u8{ 1, 2, 3 };
const pointer: [*]u8 = values[0..].ptr;

pointer[1] = 99;
// values[1] sekarang 99.
```

Binding pointer boleh konstan sementara child tetap mutable.

## Perbedaan dengan `*T`

| Tipe    | Menunjuk                                   | Akses umum                      |
| ------- | ------------------------------------------ | ------------------------------- |
| `*T`    | Tepat satu item                            | `pointer.*`                     |
| `[*]T`  | Urutan item dengan panjang tidak diketahui | `pointer[index]`                |
| `*[N]T` | Satu array dengan N item                   | `pointer[index]`, `pointer.len` |
| `[]T`   | Urutan item dengan panjang runtime         | `slice[index]`, `slice.len`     |

## Pointer dan panjang

Karena `[*]T` tidak memiliki `.len`, panjang harus disediakan secara terpisah. Bentuk yang lebih aman ketika panjang tersedia adalah slice `[]T`.

```c
const values = [_]u8{ 2, 4, 6, 8 };
const pointer: [*]const u8 = values[0..].ptr;
const length: usize = values.len;

const slice: []const u8 = pointer[0..length];
```

Slice memiliki pointer dan panjang, sehingga batasnya dapat diperiksa oleh safety checks.

## Pointer arithmetic

Many-item pointer mendukung penambahan dan pengurangan offset elemen:

```c
const values = [_]u32{ 10, 20, 30, 40 };
var pointer: [*]const u32 = values[0..].ptr;

pointer += 2;
const current = pointer[0]; // 30
```

Offset dihitung dalam jumlah elemen bertipe `T`, bukan jumlah byte. Lihat [Pointer arithmetic](../operations/pointer-arithmetic.md).

## Jangan mengubah `.ptr` pada slice tanpa memperbarui panjang

Slice merupakan pasangan pointer dan panjang. Mengubah `slice.ptr` secara langsung tanpa mengubah `slice.len` membuat pasangan itu tidak lagi mendeskripsikan rentang yang dimaksud.

```c
var values = [_]u8{ 1, 2, 3, 4 };
var slice = values[0..];

slice.ptr += 1;
// Jangan lakukan ini: pointer bergeser, tetapi slice.len tidak berubah.
```

Gunakan slicing untuk membuat rentang baru:

```c
const tail = slice[1..];
```

## Kapan memakai `[*]T`?

Gunakan ketika API memang meminta pointer mentah dan panjang dikirim terpisah, atau ketika menulis kode low-level. Untuk API aplikasi dan pemrosesan koleksi, utamakan slice.
