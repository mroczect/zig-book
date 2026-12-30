# Remainder dan Modulo

[← Kembali ke Arithmetic](index.md)

Remainder dan modulo sama-sama berkaitan dengan sisa pembagian, tetapi aturan tandanya berbeda untuk operand negatif.

## Operator `%`

`%` adalah remainder division. Untuk operand bertanda atau float, operand harus diketahui saat comptime dan bernilai positif. Untuk kasus runtime atau nilai negatif, gunakan `@rem` atau `@mod`.

```c
const a: u32 = 10;
const b: u32 = 3;
const remainder = a % b; // 1
```

## `@rem`

`@rem` mengikuti pembagian truncating. Tanda hasil mengikuti operand kiri (dividend).

```c
const r1 = @rem(@as(i32, 10), 3);  // 1
const r2 = @rem(@as(i32, -10), 3); // -1
const r3 = @rem(@as(i32, 10), -3); // 1
```

## `@mod`

`@mod` mengikuti pembagian floored. Untuk pembagi positif, hasilnya berada dalam rentang non-negatif yang sesuai.

```c
const m1 = @mod(@as(i32, 10), 3);  // 1
const m2 = @mod(@as(i32, -10), 3); // 2
const m3 = @mod(@as(i32, 10), -3); // -2
```

## Perbandingan

|   `a` |  `b` | `@rem(a, b)` | `@mod(a, b)` |
| ----: | ---: | -----------: | -----------: |
|  `10` |  `3` |          `1` |          `1` |
| `-10` |  `3` |         `-1` |          `2` |
|  `10` | `-3` |          `1` |         `-2` |
| `-10` | `-3` |         `-1` |         `-1` |

## Kapan digunakan?

- Gunakan `@rem` ketika membutuhkan remainder dengan aturan truncating.
- Gunakan `@mod` ketika membutuhkan modulo dengan aturan floor, misalnya normalisasi indeks siklik dengan pembagi positif.
- Gunakan `%` hanya ketika batasan operand-nya terpenuhi.

## Pembagi nol

Pembagian remainder atau modulo dengan pembagi nol adalah Illegal Behavior. Periksa denominator sebelum operasi apabila input dapat bernilai nol.
