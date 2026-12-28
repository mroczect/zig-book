# Operator

> **Bahasa:** Zig Language Reference — Master  
> **Kategori:** Core Language  
> **Topik:** Operators and Expressions

Operator adalah notasi bahasa untuk melakukan operasi terhadap satu atau lebih operand. Zig menyediakan operator aritmetika, perbandingan, logika, bitwise, assignment, serta beberapa bentuk khusus untuk array, optional, pointer, dan error union.

```c
const std = @import("std");

pub fn main() void {
    const a: i32 = 10;
    const b: i32 = 3;

    std.debug.print("sum = {d}\n", .{a + b});
    std.debug.print("product = {d}\n", .{a * b});
    std.debug.print("quotient = {d}\n", .{@divTrunc(a, b)});
}
```

Zig tidak mendukung operator overloading. Makna operator ditentukan oleh tipe operand dan aturan bahasa, bukan oleh implementasi operator buatan pada struct.

## Tujuan belajar

Setelah mempelajari chapter ini, kamu diharapkan mampu:

- menggunakan operasi aritmetika integer dan float;
- memilih pembagian integer yang benar melalui `/`, `@divTrunc`, `@divFloor`, `@divCeil`, dan `@divExact`;
- membedakan remainder `@rem` dan modulo `@mod`;
- menjelaskan overflow, wrapping, dan saturating arithmetic;
- menggunakan operator equality dan ordering sesuai tipe operand;
- menerapkan `and`, `or`, dan `!` serta memahami short-circuit;
- menggunakan bitwise AND, OR, XOR, NOT, dan shift;
- memahami shift amount, exact shift, dan saturating shift;
- menggunakan compound assignment;
- memahami concatenation array dan operator khusus optional serta error union;
- membaca precedence Zig dan menambahkan tanda kurung ketika diperlukan.

## Learning path

### Arithmetic

1. [Operator aritmetika dasar](arithmetic/basic.md)
2. [Pembagian](arithmetic/division.md)
3. [Remainder dan modulo](arithmetic/remainder-modulo.md)
4. [Wrapping arithmetic](arithmetic/wrapping.md)
5. [Saturating arithmetic](arithmetic/saturating.md)
6. [Overflow](arithmetic/overflow.md)

### Comparison

1. [Equality dan ordering](comparison/equality-and-ordering.md)

### Logical

1. [`and`, `or`, dan `!`](logical/and-or-not.md)
2. [Short-circuit](logical/short-circuit.md)

### Bitwise

1. [AND, OR, XOR, dan NOT](bitwise/and-or-xor-not.md)
2. [Shift](bitwise/shifts.md)

### Assignment

1. [Compound assignment](assignment/compound-assignment.md)

### Special

1. [Array concatenation dan pola berulang](special/array-concat-repeat.md)
2. [Dereference dan optional unwrap](special/dereference-and-unwrap.md)
3. [Error handling expressions](special/error-handling-operators.md)

### Practices dan penerapan

1. [Best practices](practices/best-practices.md)
2. [Common mistakes](practices/common-mistakes.md)
3. [Contoh penerapan](examples.md)
4. [Latihan](exercises.md)
5. [Referensi](references.md)

## Ringkasan operator

| Kategori | Notasi utama |
|---|---|
| Aritmetika | `+`, `-`, `*`, `/` |
| Wrapping | `+%`, `-%`, `*%`, `-%x` |
| Saturating | `+|`, `-|`, `*|`, `<<|` |
| Pembagian eksplisit | `@divTrunc`, `@divFloor`, `@divCeil`, `@divExact` |
| Sisa pembagian | `%`, `@rem`, `@mod` |
| Perbandingan | `==`, `!=`, `<`, `>`, `<=`, `>=` |
| Logika | `and`, `or`, `!` |
| Bitwise | `&`, `|`, `^`, `~` |
| Shift | `<<`, `>>` |
| Assignment | `=`, `+=`, `-=`, `*=`, dan bentuk terkait |
| Array | `++` |
| Optional | `orelse`, `.?` |
| Error union | `try`, `catch` |
| Error set | `||` |
| Pointer | `&`, `.*` |

## Precedence dan tanda kurung

Zig menggunakan **partial operator precedence**. Tidak semua operator memiliki urutan prioritas yang dapat digabungkan secara bebas. Beberapa kombinasi ambigu ditolak compiler dan harus diberi tanda kurung.

Contoh:

```c
const bits = (1 << 8) | (1 << 4) | 1;
const result = (a % b) / c;
```

Gunakan tanda kurung saat mencampur operator dari kategori berbeda atau ketika urutannya dapat diperdebatkan. Jangan mengandalkan intuisi dari bahasa lain.

## Catatan versi

Materi ini mengikuti [Zig Language Reference — Master](https://ziglang.org/documentation/master/). Master merupakan dokumentasi yang bergerak. Periksa kembali perilaku compiler yang digunakan proyek, khususnya fitur yang berubah antarversi.
