# Compound Assignment

[← Kembali ke Assignment](index.md)

Compound assignment menggabungkan operasi dan assignment menjadi satu bentuk ringkas. Bentuk ini tetap mengikuti aturan tipe dan overflow dari operator dasarnya.

## Assignment biasa

```c
var value: i32 = 10;
value = 20;
```

## Aritmetika

| Bentuk   | Makna       |
| -------- | ----------- |
| `x += y` | `x = x + y` |
| `x -= y` | `x = x - y` |
| `x *= y` | `x = x * y` |
| `x /= y` | `x = x / y` |
| `x %= y` | `x = x % y` |

Operator dasar mempertahankan batasan integer division, remainder, dan overflow.

## Wrapping dan saturating

| Bentuk    | Makna                   |
| --------- | ----------------------- |
| `x +%= y` | Wrapping addition       |
| `x -%= y` | Wrapping subtraction    |
| `x *%= y` | Wrapping multiplication |
| `x +      | = y`                    | Saturating addition       |
| `x -      | = y`                    | Saturating subtraction    |
| `x *      | = y`                    | Saturating multiplication |
| `x <<     | = y`                    | Saturating left shift     |

## Bitwise dan shift

| Bentuk    | Makna       |
| --------- | ----------- |
| `x &= y`  | Bitwise AND |
| `x        | = y`        | Bitwise OR |
| `x ^= y`  | Bitwise XOR |
| `x <<= y` | Left shift  |
| `x >>= y` | Right shift |

## Contoh

```c
var total: u32 = 10;

total += 5;
total *= 2;
total -= 4;

var flags: u8 = 0;
flags |= 0b0000_0001;
flags |= 0b0000_0100;
```

## Assignment pada field dan elemen

```c
const Point = struct { x: i32, y: i32 };

var point = Point{ .x = 1, .y = 2 };
point.x += 10;

var values = [_]i32{ 1, 2, 3 };
values[1] *= 5;
```

## Mutabilitas

Assignment hanya dapat dilakukan pada lokasi yang writable. Binding `const` tidak dapat di-assign ulang. Untuk memodifikasi field atau elemen, objek yang menyimpan field atau elemen tersebut harus mutable.

## Catatan

Jangan menganggap `x += y` akan otomatis memilih wrapping atau saturating. Operator tersebut mengikuti aritmetika biasa. Gunakan bentuk eksplisit `+%=` atau `+|=` jika memang itu kontrak algoritma.
