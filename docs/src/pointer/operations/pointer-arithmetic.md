# Pointer Arithmetic

[← Kembali ke Operations](index.md)

Pointer arithmetic adalah operasi yang menggeser pointer berdasarkan jumlah elemen bertipe child-nya. Pada Zig, bentuk yang lazim digunakan untuk offset adalah many-item pointer `[*]T`.

## Menambahkan offset

```c
const values = [_]u32{ 10, 20, 30, 40 };
var pointer: [*]const u32 = values[0..].ptr;

pointer += 2;
const value = pointer[0]; // 30
```

`pointer += 2` menggeser dua elemen `u32`, bukan dua byte. Secara konseptual jarak byte bergantung pada `@sizeOf(u32)`.

## Mengurangi offset

```c
const values = [_]u8{ 10, 20, 30, 40 };
var pointer: [*]const u8 = values[0..].ptr;

pointer += 3;
pointer -= 1;
const value = pointer[0]; // 30
```

Operasi harus tetap berada dalam wilayah alamat yang valid menurut kontrak objek yang mendasarinya.

## Single-item pointer

`*T` tidak mendukung penambahan offset integer seperti `[*]T`. Untuk pointer ke satu item, akses langsung melalui `.*` atau ubah rentang dengan slicing yang valid.

```c
var value: i32 = 5;
const pointer: *i32 = &value;
const one_item = pointer[0..1];
```

## Selisih dua pointer

Language Reference mendukung pengurangan pointer yang sesuai. Hasilnya menyatakan jarak dalam satuan elemen, bukan jumlah byte.

```c
const values = [_]i32{ 10, 20, 30, 40 };
const first = &values[0];
const fourth = &values[3];

const distance = fourth - first;
// distance bernilai 3 elemen.
```

Gunakan operasi ini hanya ketika kedua pointer berada dalam rentang objek yang sama dan kontrak rentangnya valid.

## Jangan menggeser pointer slice secara langsung

Slice berisi pointer dan panjang. Mengubah field `.ptr` saja tidak mengubah `.len`.

```c
var values = [_]u8{ 1, 2, 3, 4 };
var slice = values[0..];

// Hindari: slice.ptr += 1;
const tail = slice[1..];
```

Gunakan slicing agar pointer dan panjang hasil tetap selaras.

## Pointer arithmetic vs indeks slice

| Bentuk | Menyimpan panjang | Batas akses                      |
| ------ | ----------------: | -------------------------------- |
| `[*]T` |             Tidak | Tanggung jawab pemanggil         |
| `[]T`  |                Ya | Safety checks pada operasi slice |

Utamakan slice ketika panjang buffer tersedia. Pointer arithmetic cocok untuk implementasi low-level dan API yang memang mendefinisikan kontrak pointer mentah.
