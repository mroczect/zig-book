# Const Binding

Deklarasi `const` membuat binding yang tidak dapat diberi nilai baru setelah inisialisasi.

## Syntax

```c
const name: Type = value;
```

Contoh:

```c
const std = @import("std");

pub fn main() void {
    const score: u32 = 100;

    std.debug.print("Score: {d}\n", .{score});
}
```

## Assignment ulang tidak diperbolehkan

```c
const score: u32 = 100;

// Tidak valid:
// score = 200;
```

Nilai `score` telah ditetapkan pada saat inisialisasi. Jika program perlu mengubah binding tersebut, deklarasikan dengan `var`.

## `const` berlaku pada identifier

Identifier `score` selalu merujuk pada nilai yang ditetapkan oleh deklarasi tersebut. Ini bukan aturan umum untuk seluruh data yang mungkin dapat dijangkau dari nilai itu.

Contoh pointer dijelaskan pada [Const dan pointer](pointer-qualification.md).

## Pilih `const` ketika

- nilai tidak perlu di-reassign;
- parameter atau hasil perhitungan hanya dibaca;
- konfigurasi tidak berubah;
- kamu ingin menunjukkan bahwa perubahan binding tidak menjadi bagian dari perilaku program.

## Jangan mengubah `const` menjadi `var` hanya untuk berjaga-jaga

`var` sebaiknya menyatakan mutability yang memang dibutuhkan, bukan kemungkinan hipotetis bahwa nilai mungkin berubah nanti.
