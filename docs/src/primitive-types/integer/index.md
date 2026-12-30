# Integer

> **Language:** Zig Master  
> **Category:** Primitive Types  
> **Topic:** Integer Types and Integer Operations

Integer adalah tipe data untuk merepresentasikan bilangan bulat. Dalam Zig, integer memiliki signedness dan bit width yang dinyatakan secara eksplisit. Programmer menentukan apakah nilai boleh negatif, berapa banyak bit yang digunakan oleh tipe, serta bagaimana operasi menangani overflow.

Bab ini dipecah menjadi beberapa modul kecil. Setiap file membahas satu konsep agar mudah dipelajari, diperbarui, dan ditautkan dari materi lain.

## Learning objectives

Setelah menyelesaikan bab ini, kamu diharapkan mampu:

- membedakan signed dan unsigned integer;
- menghitung rentang nilai dari sebuah tipe integer;
- memahami integer dengan lebar bit arbitrer;
- memahami integer literal dan `comptime_int`;
- membaca dan menulis operasi aritmetika integer;
- membedakan checked/default, wrapping, dan saturating arithmetic;
- memilih operasi pembagian yang tepat;
- menggunakan operasi bitwise dan bit shift;
- melakukan konversi integer dengan builtin yang sesuai;
- menggunakan integer yang berhubungan dengan ukuran pointer dan ABI C.

## Learning path

### Fundamentals

1. [Representasi integer](fundamentals/representation.md)
2. [Signed dan unsigned](fundamentals/signed-unsigned.md)
3. [Bit width](fundamentals/bit-width.md)
4. [Rentang dan batas nilai](fundamentals/ranges.md)
5. [Integer literals dan basis bilangan](fundamentals/literals.md)
6. [`comptime_int`](fundamentals/comptime-int.md)
7. [Runtime integer values](fundamentals/runtime-values.md)
8. [Type coercion dan peer type resolution](fundamentals/type-coercion.md)

### Operations

1. [Operasi aritmetika](operations/arithmetic.md)
2. [Integer overflow](operations/overflow.md)
3. [Wrapping arithmetic](operations/wrapping.md)
4. [Saturating arithmetic](operations/saturating.md)
5. [Division](operations/division.md)
6. [Remainder dan modulo](operations/remainder-modulo.md)
7. [Bitwise operators](operations/bitwise.md)
8. [Bit shifting](operations/shifts.md)

### Conversions

1. [`@intCast`](conversion/int-cast.md)
2. [`@truncate`](conversion/truncate.md)
3. [`@bitCast`](conversion/bitcast.md)

### Builtins

1. [Checked arithmetic builtins](builtins/checked-arithmetic.md)
2. [Bit introspection builtins](builtins/bit-introspection.md)
3. [Numeric limits dan ukuran integer](builtins/numeric-limits.md)

### Platform and practice

1. [`usize` dan `isize`](platform/usize-isize.md)
2. [C-compatible integer types](platform/c-integers.md)
3. [Best practices](practices/best-practices.md)
4. [Kesalahan umum](practices/common-mistakes.md)
5. [Latihan](exercises.md)
6. [Referensi](references.md)

## Ringkasan cepat

| Tipe / konsep  | Makna                                                             |
| -------------- | ----------------------------------------------------------------- |
| `u8`           | Unsigned integer 8-bit                                            |
| `i8`           | Signed integer 8-bit                                              |
| `u32`          | Unsigned integer 32-bit                                           |
| `i64`          | Signed integer 64-bit                                             |
| `usize`        | Unsigned integer berukuran pointer pada target                    |
| `isize`        | Signed integer berukuran pointer pada target                      |
| `comptime_int` | Tipe integer untuk nilai yang diketahui saat compile time         |
| `+`            | Penjumlahan biasa; dapat overflow                                 |
| `+%`           | Penjumlahan wrapping                                              |
| `+             | `                                                                 | Penjumlahan saturating |
| `@intCast`     | Mengubah tipe sambil mempertahankan nilai numerik jika muat       |
| `@truncate`    | Memotong bit signifikan ke tipe tujuan yang lebih kecil atau sama |
| `@bitCast`     | Menafsirkan ulang pola bit ke tipe lain dengan ukuran sama        |

## Versi dan akurasi

Catatan ini ditulis untuk **Zig Language Reference Master**, bukan untuk menganggap semua perilaku berlaku identik pada setiap rilis Zig sebelumnya. Master adalah dokumentasi bergerak; sintaks dan library API dapat berubah. Periksa [Zig Language Reference](https://ziglang.org/documentation/master/) saat memperbarui materi.

> **Penting:** integer runtime di Zig mempunyai ukuran tipe yang diketahui. `comptime_int` bukan arbitrary-precision integer runtime. Nilai `comptime_int` hanya boleh digunakan ketika nilainya diketahui saat kompilasi.
