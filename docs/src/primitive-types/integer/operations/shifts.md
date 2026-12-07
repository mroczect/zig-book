# Bit Shifting

[← Kembali ke Integer](../index.md)

Bit shifting menggeser posisi bit di dalam integer.

## Left shift (`<<`)

Left shift menggeser bit ke kiri dan memasukkan nol pada sisi least-significant bit.

```zig
const value: u8 = 0b0000_0011;
const result = value << 2; // 0b0000_1100
```

Untuk nilai unsigned sederhana, menggeser satu posisi ke kiri setara dengan mengalikan dua selama hasilnya tetap dapat direpresentasikan.

## Right shift (`>>`)

Perilaku right shift bergantung pada signedness operand kiri:

- unsigned: logical right shift, bit nol dimasukkan dari sisi paling signifikan;
- signed: arithmetic right shift, bit paling signifikan diperluas sesuai sign bit.

```zig
const unsigned_value: u8 = 0b1000_0000;
const unsigned_result = unsigned_value >> 2;

const signed_value: i8 = -8;
const signed_result = signed_value >> 1;
```

Untuk signed integer, right shift mempertahankan tanda melalui arithmetic shift.

## Shift amount

Operand shift harus compile-time known atau memiliki tipe dengan jumlah bit yang sesuai aturan Zig untuk lebar operand kiri. Jika shift amount runtime, perhatikan tipe dan batas nilainya.

Contoh shift dengan jumlah compile-time:

```zig
const value: u8 = 1;
const result = value << 3;
```

## Saturating left shift (`<<|`)

Zig juga menyediakan left shift saturating:

```zig
const value: u8 = 1;
const result = value <<| 8; // 255
```

## Exact shift builtins

Zig menyediakan builtin:

- `@shlExact` untuk left shift exact;
- `@shrExact` untuk right shift exact;
- `@shlWithOverflow` untuk memperoleh hasil dan informasi overflow dari left shift.

Exact shift memiliki prasyarat. Gunakan hanya jika bit yang terbuang atau kondisi shift memenuhi kontrak operasi.

## Shift bukan rotation

`<<` dan `>>` bukan rotate. Bit yang keluar dari satu ujung tidak otomatis dimasukkan kembali ke ujung lainnya.

Untuk membalik urutan seluruh bit gunakan `@bitReverse`; untuk byte swap gunakan `@byteSwap`.

## Tips

- Tulis pola bit dengan binary ketika belajar.
- Perhatikan lebar tipe sebelum menggeser.
- Jangan menganggap left shift selalu aman dari overflow.
- Gunakan unsigned untuk manipulasi bit yang tidak membutuhkan sign extension.
