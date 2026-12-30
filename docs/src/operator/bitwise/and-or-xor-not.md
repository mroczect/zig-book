# Bitwise AND, OR, XOR, dan NOT

[← Kembali ke Bitwise](index.md)

Operator bitwise memproses bit operand integer. Operasi ini lazim digunakan untuk mask, flag, dan format data biner.

## Tabel operator

| Operator | Operasi | Aturan per bit           |
| -------- | ------- | ------------------------ |
| `&`      | AND     | 1 jika kedua bit 1       |
| `        | `       | OR                       | 1 jika salah satu bit 1 |
| `^`      | XOR     | 1 jika kedua bit berbeda |
| `~`      | NOT     | Membalik semua bit       |

## Contoh

```c
const a: u8 = 0b1100_1010;
const b: u8 = 0b1010_1100;

const and_result = a & b; // 0b1000_1000
const or_result = a | b;  // 0b1110_1110
const xor_result = a ^ b; // 0b0110_0110
const not_result = ~a;    // 0b0011_0101
```

`~` membalik seluruh bit sesuai lebar tipe operand. Karena itu, tipe operand penting.

## Bit mask

Mask dapat digunakan untuk memilih bit tertentu.

```c
const READ: u8 = 0b0000_0001;
const WRITE: u8 = 0b0000_0010;

var permissions: u8 = 0;
permissions |= READ;
permissions |= WRITE;

const can_read = (permissions & READ) != 0;
```

## Menghapus dan membalik flag

```c
permissions &= ~WRITE; // menghapus bit WRITE
permissions ^= READ;   // toggle bit READ
```

Gunakan tipe unsigned berlebar tetap untuk bit field yang formatnya ditentukan protokol atau file.

## Vector boolean

Operasi vector dilakukan per elemen. Untuk vector bool, boolean NOT adalah `!`, bukan scalar `and` atau `or`.

```c
const Mask = @Vector(4, bool);
const a: Mask = .{ true, false, true, false };
const b: Mask = .{ true, true, false, false };

const both = a & b;
const either = a | b;
const inverted = !a;
```

## Logical vs bitwise

Jangan tertukar antara boolean scalar dan operasi bit:

- `and`, `or`, `!` digunakan untuk kontrol logika scalar;
- `&`, `|`, `^`, `~` digunakan pada integer dan konteks vector yang didukung.
