# Address-of dan Dereference

[← Kembali ke Fundamentals](index.md)

Dua operasi paling dasar pada pointer adalah mengambil alamat objek dan mengakses objek melalui pointer.

## Address-of: `&value`

Operator `&` menghasilkan pointer ke operand yang memiliki lokasi memori.

```c
var value: i32 = 7;
const pointer: *i32 = &value;
```

Karena `value` adalah variabel mutable, hasil `&value` bertipe `*i32`. Jika objek yang diambil alamatnya bersifat const, hasilnya adalah pointer dengan child const.

```c
const fixed: i32 = 7;
const pointer: *const i32 = &fixed;
```

## Dereference: `pointer.*`

Untuk single-item pointer, `.*` membaca child yang ditunjuk.

```c
var value: i32 = 7;
const pointer: *i32 = &value;
const copy: i32 = pointer.*;
```

`pointer.*` menghasilkan nilai child, bukan alamatnya.

## Mutasi melalui pointer

```c
var value: i32 = 7;
const pointer: *i32 = &value;

pointer.* = 99;
// value sekarang 99.
```

Binding `pointer` dideklarasikan dengan `const`, tetapi child yang ditunjuk tetap mutable. `const` pada binding dan `const` pada tipe pointer adalah dua hal berbeda.

## Pointer ke struct

```c
const Point = struct { x: i32, y: i32 };

var point = Point{ .x = 1, .y = 2 };
const pointer: *Point = &point;

pointer.x = 10;
const total = pointer.x + pointer.y;
```

Akses field melalui pointer menggunakan dot. Tidak perlu menulis `pointer.*.x` untuk akses field biasa.

## Many-item pointer

Many-item pointer tidak menggunakan `.*` untuk mengakses elemen. Gunakan indexing:

```c
const values = [_]u8{ 10, 20, 30 };
const pointer: [*]const u8 = values[0..].ptr;

const first = pointer[0];
const second = pointer[1];
```

## Alamat harus memiliki storage yang valid

Tidak semua ekspresi sementara dapat diberi alamat. Jika alamat dibutuhkan, gunakan objek yang memiliki storage dan lifetime yang sesuai.

## Ringkasan

| Kebutuhan                              | Sintaks             |
| -------------------------------------- | ------------------- |
| Mengambil alamat                       | `&value`            |
| Membaca child single-item pointer      | `pointer.*`         |
| Menulis child single-item pointer      | `pointer.* = value` |
| Mengakses elemen many-item pointer     | `pointer[index]`    |
| Mengakses field struct melalui pointer | `pointer.field`     |
