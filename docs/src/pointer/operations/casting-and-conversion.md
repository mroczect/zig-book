# Casting dan Konversi Pointer

[← Kembali ke Operations](index.md)

Zig menyediakan beberapa builtin untuk konversi pointer. Setiap konversi mengubah atau mempersempit informasi tipe; bukan semuanya operasi yang aman secara otomatis.

## `@ptrCast`

`@ptrCast` mengubah tipe child pointer tanpa mengubah alamat yang direpresentasikan.

```c
var value: u32 = 42;
const typed: *u32 = &value;
const raw: *anyopaque = @ptrCast(typed);
```

Mengembalikan pointer typed memerlukan pengetahuan tentang tipe objek dan alignment:

```c
const restored: *u32 = @ptrCast(@alignCast(raw));
```

`@ptrCast` dapat membuat akses berikutnya menjadi Illegal Behavior jika tipe, ukuran, alignment, atau representasi objek tidak sesuai.

## `@alignCast`

`@alignCast` menyatakan bahwa pointer memenuhi alignment yang diminta tipe tujuan. Ia tidak menggeser alamat dan tidak memperbaiki alignment.

```c
const aligned: *u32 = @ptrCast(@alignCast(raw));
```

Gunakan hanya jika sumber data menjamin alignment yang diperlukan.

## `@constCast`

`@constCast` menghapus qualifier const. Ia tidak membuat storage immutable menjadi mutable.

```c
var value: u32 = 1;
const read_only: *const u32 = &value;
const writable: *u32 = @constCast(read_only);
writable.* = 2;
```

Contoh tersebut valid karena objek aslinya mutable. Menulis ke objek yang benar-benar immutable tidak valid.

## `@intFromPtr`

```c
var value: u32 = 42;
const pointer: *u32 = &value;
const address: usize = @intFromPtr(pointer);
```

Hasilnya bertipe `usize`. Integer tersebut adalah representasi alamat, bukan objek yang dapat dibaca atau ditulis.

## `@ptrFromInt`

```c
const address: usize = 0x1000;
const pointer: *u8 = @ptrFromInt(address);
```

Membentuk pointer dari integer tidak membuktikan bahwa alamat tersebut dipetakan, dapat diakses, memiliki lifetime yang benar, atau memenuhi alignment. Jangan gunakan alamat contoh sembarang untuk dereference.

## Pointer dengan alignment rendah

Jika data memang didefinisikan sebagai byte-aligned, tipe pointer dapat menyatakan alignment lebih rendah, misalnya `*align(1) T`. Ini harus sesuai dengan bentuk akses dan layout data yang dimaksud.

## Lebih baik gunakan konversi yang lebih sempit

Sebelum memakai `@ptrCast`, periksa apakah coercion tipe, slice, pointer array, atau `@bitCast` lebih sesuai. `@bitCast` mengubah representasi bit sebuah nilai; `@ptrCast` mengubah interpretasi tipe pointer terhadap alamat.

## Ringkasan builtin

| Builtin       | Tujuan                           | Risiko utama                          |
| ------------- | -------------------------------- | ------------------------------------- |
| `@ptrCast`    | Mengubah tipe child pointer      | Salah interpretasi tipe/layout        |
| `@alignCast`  | Menegaskan alignment lebih ketat | Alignment aktual tidak terpenuhi      |
| `@constCast`  | Menghapus qualifier const        | Menulis ke storage immutable          |
| `@intFromPtr` | Pointer menjadi `usize`          | Menyalahgunakan alamat numerik        |
| `@ptrFromInt` | Integer menjadi pointer          | Alamat tidak valid atau tidak aligned |
