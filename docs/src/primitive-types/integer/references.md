# References

[← Kembali ke Integer](index.md)

Catatan Integer ini disusun dengan merujuk terutama pada dokumentasi resmi Zig Language Reference Master.

## Zig Language Reference

- [Zig Language Reference — Master](https://ziglang.org/documentation/master/)
- [Integers](https://ziglang.org/documentation/master/#Integers)
- [Integer Literals](https://ziglang.org/documentation/master/#Integer-Literals)
- [Runtime Integer Values](https://ziglang.org/documentation/master/#Runtime-Integer-Values)
- [Operators](https://ziglang.org/documentation/master/#Operators)
- [Integer Overflow](https://ziglang.org/documentation/master/#Integer-Overflow)

## Relevant builtins

- [`@Int`](https://ziglang.org/documentation/master/#@Int)
- [`@as`](https://ziglang.org/documentation/master/#@as)
- [`@intCast`](https://ziglang.org/documentation/master/#@intCast)
- [`@truncate`](https://ziglang.org/documentation/master/#@truncate)
- [`@bitCast`](https://ziglang.org/documentation/master/#@bitCast)
- [`@addWithOverflow`](https://ziglang.org/documentation/master/#@addWithOverflow)
- [`@subWithOverflow`](https://ziglang.org/documentation/master/#@subWithOverflow)
- [`@mulWithOverflow`](https://ziglang.org/documentation/master/#@mulWithOverflow)
- [`@clz`](https://ziglang.org/documentation/master/#@clz)
- [`@ctz`](https://ziglang.org/documentation/master/#@ctz)
- [`@popCount`](https://ziglang.org/documentation/master/#@popCount)
- [`@byteSwap`](https://ziglang.org/documentation/master/#@byteSwap)
- [`@bitReverse`](https://ziglang.org/documentation/master/#@bitReverse)

## Standard library

- [Zig Standard Library Documentation](https://ziglang.org/documentation/master/)
- `std.math.add`, `std.math.sub`, dan `std.math.mul` untuk operasi yang melaporkan kemungkinan overflow.
- `std.math.minInt` dan `std.math.maxInt` untuk batas tipe integer.

## Version note

`master` menunjuk dokumentasi pengembangan Zig dan dapat berubah. Saat mengunci dokumentasi untuk rilis tertentu, ganti tautan `master` dengan versi rilis yang sesuai dan verifikasi ulang semua contoh kode.
