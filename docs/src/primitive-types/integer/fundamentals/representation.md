# Representasi Integer

[← Kembali ke Integer](../index.md)

Integer adalah bilangan tanpa komponen pecahan. Contoh: `-12`, `0`, `7`, dan `2048`.

Di Zig, tipe integer menyatakan dua informasi utama:

1. **Signedness**: apakah tipe dapat merepresentasikan nilai negatif.
2. **Bit width**: berapa banyak bit yang digunakan oleh representasi integer.

Contoh:

```zig
const unsigned_value: u8 = 200;
const signed_value: i8 = -100;
const larger_value: u64 = 1_000_000;
```

`u8` berarti unsigned 8-bit, sedangkan `i8` berarti signed 8-bit.

## Mengapa tipe integer dinyatakan eksplisit?

Tipe eksplisit membuat batas nilai dan maksud program terlihat. Misalnya, nomor port, jumlah item, nilai bertanda, dan indeks memori tidak selalu membutuhkan domain integer yang sama.

Pemilihan tipe yang tepat membantu:

- menghindari nilai yang tidak dapat direpresentasikan;
- mengomunikasikan apakah nilai negatif masuk akal;
- menentukan ukuran data pada layout tertentu;
- membuat operasi dan konversi lebih mudah diaudit.

## Integer bukan floating point

Integer merepresentasikan nilai bulat secara eksak selama nilainya berada di dalam rentang tipe.

```zig
const count: u32 = 42;
const ratio: f64 = 42.5;
```

`u32` adalah integer, sedangkan `f64` adalah floating-point. Jangan memilih integer hanya karena nilainya biasanya bulat jika perhitunganmu membutuhkan pecahan.

## Integer dan memori

Nama `u32` menyatakan lebar integer 32 bit. Namun, untuk tipe dengan lebar non-byte seperti `u24`, ukuran penyimpanan yang dilaporkan `@sizeOf` dapat lebih besar daripada jumlah bit logisnya. Baca [Bit width](bit-width.md) untuk membedakan `@bitSizeOf` dan `@sizeOf`.

## Contoh lengkap

```zig
const std = @import("std");

pub fn main() void {
    const temperature_offset: i16 = -12;
    const item_count: u32 = 250;

    std.debug.print("offset: {d}\n", .{temperature_offset});
    std.debug.print("items: {d}\n", .{item_count});
}
```

## Lihat juga

- [Signed dan unsigned](signed-unsigned.md)
- [Bit width](bit-width.md)
- [Rentang dan batas nilai](ranges.md)
