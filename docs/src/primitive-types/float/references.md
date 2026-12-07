# References

[← Kembali ke Floating-Point](index.md)

Catatan Floating-Point ini disusun terutama berdasarkan Zig Language Reference Master.

## Zig Language Reference

- [Zig Language Reference — Master](https://ziglang.org/documentation/master/)
- [Primitive Types](https://ziglang.org/documentation/master/#Primitive-Types)
- [Floats](https://ziglang.org/documentation/master/#Floats)
- [Float Literals](https://ziglang.org/documentation/master/#Float-Literals)
- [Floating Point Operations](https://ziglang.org/documentation/master/#Floating-Point-Operations)
- [Operators](https://ziglang.org/documentation/master/#Operators)
- [Type Coercion](https://ziglang.org/documentation/master/#Type-Coercion)
- [Explicit Casts](https://ziglang.org/documentation/master/#Explicit-Casts)

## Relevant builtins

- [`@floatCast`](https://ziglang.org/documentation/master/#@floatCast)
- [`@floatFromInt`](https://ziglang.org/documentation/master/#@floatFromInt)
- [`@sqrt`](https://ziglang.org/documentation/master/#@sqrt)
- [`@sin`](https://ziglang.org/documentation/master/#@sin)
- [`@cos`](https://ziglang.org/documentation/master/#@cos)
- [`@tan`](https://ziglang.org/documentation/master/#@tan)
- [`@exp`](https://ziglang.org/documentation/master/#@exp)
- [`@exp2`](https://ziglang.org/documentation/master/#@exp2)
- [`@log`](https://ziglang.org/documentation/master/#@log)
- [`@log2`](https://ziglang.org/documentation/master/#@log2)
- [`@log10`](https://ziglang.org/documentation/master/#@log10)
- [`@abs`](https://ziglang.org/documentation/master/#@abs)
- [`@floor`](https://ziglang.org/documentation/master/#@floor)
- [`@ceil`](https://ziglang.org/documentation/master/#@ceil)
- [`@trunc`](https://ziglang.org/documentation/master/#@trunc)
- [`@round`](https://ziglang.org/documentation/master/#@round)
- [`@min`](https://ziglang.org/documentation/master/#@min)
- [`@max`](https://ziglang.org/documentation/master/#@max)
- [`@bitCast`](https://ziglang.org/documentation/master/#@bitCast)
- [`@setFloatMode`](https://ziglang.org/documentation/master/#@setFloatMode)

## Standard library

- [Zig Standard Library Documentation](https://ziglang.org/documentation/master/)
- `std.math.inf(T)` untuk infinity.
- `std.math.nan(T)` untuk NaN.

## Version note

`master` menunjuk dokumentasi pengembangan Zig dan dapat berubah. Saat mengunci materi pada rilis tertentu, verifikasi ulang tipe, builtin, standard library, serta seluruh contoh kode terhadap compiler versi tersebut.

## Catatan validasi

Contoh pada halaman ini ditulis untuk Zig Master berdasarkan language reference yang dirujuk. Sebelum publikasi, jalankan contoh `.zig` menggunakan compiler Zig Master yang digunakan proyek. Dokumentasi Markdown dan keberhasilan render mdBook tidak dengan sendirinya membuktikan semua contoh Zig telah terkompilasi.
