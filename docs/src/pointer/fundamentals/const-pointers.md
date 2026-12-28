# Const pada Pointer

[← Kembali ke Fundamentals](index.md)

Dalam Zig, `const` dapat membatasi binding variabel atau child yang ditunjuk pointer. Keduanya tidak sama.

## `const pointer: *T`

```c
var value: i32 = 10;
const pointer: *i32 = &value;

pointer.* = 20; // valid: child mutable
```

Binding `pointer` tidak dapat diarahkan ulang, tetapi child bertipe mutable sehingga dapat diubah melalui pointer.

## `pointer: *const T`

```c
var value: i32 = 10;
const pointer: *const i32 = &value;

const copy = pointer.*; // valid
// pointer.* = 20;      // tidak valid: child read-only melalui pointer ini
```

`*const T` membatasi mutasi melalui pointer itu. Hal tersebut tidak otomatis membuat objek asli immutable jika objek aslinya memang mutable.

## Kombinasi keduanya

```c
var value: i32 = 10;
const pointer: *const i32 = &value;
```

Binding `pointer` konstan dan child hanya dapat dibaca melalui pointer tersebut.

## Coercion mutable ke const

Pointer mutable dapat dikoersi menjadi pointer read-only:

```c
var value: i32 = 5;
const read_only: *const i32 = &value;
```

Arah sebaliknya tidak dapat dilakukan secara implisit, karena hal itu akan menghilangkan batasan mutabilitas.

## `@constCast`

`@constCast` menghapus qualifier const dari pointer atau slice. Builtin ini tidak dengan sendirinya mengubah storage menjadi writable.

```c
var value: u32 = 1;
const view: *const u32 = &value;
const mutable_view: *u32 = @constCast(view);
mutable_view.* = 2; // valid karena objek asal memang mutable
```

Sebaliknya, menggunakan `@constCast` untuk menulis ke objek yang sejak awal benar-benar immutable dapat menyebabkan Illegal Behavior. Jangan memakai cast ini untuk mengakali desain tipe.

## Parameter fungsi

```c
const Point = struct { x: i32, y: i32 };

fn sum(point: *const Point) i32 {
    return point.x + point.y;
}

fn moveRight(point: *Point) void {
    point.x += 1;
}
```

Tipe parameter menjelaskan kemampuan fungsi: `*const Point` hanya membutuhkan akses baca, sedangkan `*Point` memberi kemampuan mutasi.

## String

String literal tidak dapat dimutasi. Tipe slice yang umum untuk teks read-only adalah `[]const u8`:

```c
const greeting: []const u8 = "hello";
```

## Ringkasan

- `const p: *T`: binding pointer konstan, child tetap mutable.
- `const p: *const T`: binding pointer konstan dan child read-only melalui pointer.
- `var p: *const T`: binding dapat diarahkan ulang, child tetap read-only melalui pointer.
- `@constCast` menghapus qualifier, bukan mengubah sifat asli storage.
