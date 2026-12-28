# Alignment

[← Kembali ke Fundamentals](index.md)

Alignment adalah batas kelipatan alamat yang harus dipenuhi ketika sebuah nilai dibaca atau ditulis melalui tipe tertentu. Secara sederhana, alamat yang aligned terhadap 4 byte adalah alamat yang habis dibagi 4.

## Alignment berasal dari target

Alignment suatu tipe dipengaruhi target dan ABI. Jangan menganggap semua tipe selalu memiliki alignment yang sama pada setiap arsitektur.

Gunakan `@alignOf(T)` untuk mengetahui alignment tipe pada target kompilasi:

```c
const alignment = @alignOf(u32);
```

Nilainya adalah `comptime_int`, yaitu konstanta compile-time.

## Alignment pointer

Jika tidak ditulis secara eksplisit, alignment pointer mengikuti alignment child type.

```c
var value: u32 = 42;
const pointer: *u32 = &value;
```

Tipe `*u32` membawa jaminan alignment yang diperlukan `u32`.

## Alignment eksplisit

```c
const bytes: [4]u8 align(1) = .{ 1, 2, 3, 4 };
const byte_aligned: *align(1) const u32 = @ptrCast(&bytes);
```

Contoh tersebut menunjukkan pointer dengan alignment 1. Pembacaan nilai multi-byte dari urutan byte juga memiliki konsekuensi endianness dan representasi; jangan menganggapnya sebagai cara portabel untuk membaca integer dari format data.

## `@alignCast`

`@alignCast` menyatakan bahwa pointer memenuhi alignment yang lebih ketat. Ini adalah assertion, bukan operasi yang memindahkan data ke alamat aligned.

```c
var value: u32 = 123;
const raw: *anyopaque = @ptrCast(&value);
const typed: *u32 = @ptrCast(@alignCast(raw));
```

Jika alamat aktual tidak memenuhi alignment yang dituntut tipe hasil, safety check dapat mendeteksinya. Dengan runtime safety nonaktif, jangan mengandalkan pemeriksaan tersebut.

## Alignment dan packed struct

`packed struct` digunakan untuk layout bit yang ditentukan secara eksplisit. Layout dan alignment-nya berbeda dari `struct` biasa. Jangan memilih `packed struct` hanya untuk menghemat beberapa byte tanpa memahami representasi dan akses field-nya.

## Aturan praktis

- Gunakan `@alignOf(T)` jika perlu mengetahui persyaratan alignment.
- Jangan menaikkan alignment pointer tanpa jaminan alamat aktual.
- Untuk data byte-packed, gunakan tipe dan akses yang memang mendukung alignment rendah.
- Saat melakukan FFI atau membaca buffer mentah, periksa alignment, ukuran, endianness, dan lifetime secara terpisah.
