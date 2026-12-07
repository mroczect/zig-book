# Boolean Vectors

Zig mendukung vector yang elemennya bertipe `bool`.

Syntax umum:

```zig
@Vector(N, bool)
```

Vector boolean berguna sebagai kumpulan mask atau hasil perbandingan yang diproses per elemen.

## Membuat Boolean Vector

```zig
const Mask4 = @Vector(4, bool);

const mask: Mask4 = .{ true, false, true, false };
```

## Boolean NOT pada Vector

Operator `!` dapat diterapkan pada vector boolean secara element-wise.

```zig
const Mask4 = @Vector(4, bool);

const mask: Mask4 = .{ true, false, true, false };
const inverted = !mask;
```

Hasil konseptual:

```text
mask:     { true, false, true, false }
inverted: { false, true, false, true }
```

## Bitwise Operators pada Boolean Vector

Operator bitwise seperti `&` dan `|` bekerja element-wise pada vector. Namun keyword `and` dan `or` tidak digunakan pada vector boolean karena keduanya merupakan operator logika short-circuit yang memengaruhi control flow.

```zig
const Mask4 = @Vector(4, bool);

const a: Mask4 = .{ true, false, true, false };
const b: Mask4 = .{ true, true, false, false };

const both = a & b;
const either = a | b;
```

## `@select`

Builtin `@select` menggunakan vector predicate bertipe `@Vector(N, bool)` untuk memilih elemen dari dua vector.

```zig
const Mask4 = @Vector(4, bool);
const Values4 = @Vector(4, u8);

const choose_a: Mask4 = .{ true, false, true, false };
const a: Values4 = .{ 10, 20, 30, 40 };
const b: Values4 = .{ 1, 2, 3, 4 };

const result: Values4 = @select(u8, choose_a, a, b);
```

Hasilnya mengambil elemen dari `a` ketika predicate `true`, dan dari `b` ketika predicate `false`.

## Batasan `and` dan `or`

Dokumentasi Zig menyatakan bahwa keyword `and` dan `or` tidak dapat digunakan pada vector boolean. Gunakan operator vector yang sesuai atau `@select` untuk memilih elemen.

## Catatan Performa

Vector dapat memakai SIMD jika target dan operasi mendukungnya. Penggunaan `@Vector` tidak menjamin setiap operasi selalu menjadi satu instruksi SIMD.
