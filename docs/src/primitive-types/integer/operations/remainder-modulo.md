# Remainder dan Modulo

[← Kembali ke Integer](../index.md)

Remainder dan modulo berkaitan dengan sisa pembagian, tetapi untuk bilangan negatif keduanya dapat menghasilkan tanda yang berbeda.

## Operator `%`

Operator `%` merupakan remainder division. Untuk signed integer atau floating-point, operand operator `%` harus diketahui saat compile time dan positif menurut aturan operator Zig. Untuk kasus lain, gunakan builtin `@rem` atau `@mod`.

Contoh unsigned:

```zig
const remainder = 10 % 3; // 1
```

## `@rem`

`@rem(a, b)` menggunakan aturan remainder yang selaras dengan pembagian truncating. Tanda hasil mengikuti pembilang.

```zig
const result = @rem(-5, 3); // -2
```

Relasi yang berlaku:

```text
(@divTrunc(a, b) * b) + @rem(a, b) == a
```

## `@mod`

`@mod(a, b)` menghasilkan modulus yang mengikuti pembagian floor. Untuk penyebut positif, hasilnya tidak negatif.

```zig
const result = @mod(-5, 3); // 1
```

Relasi yang berlaku:

```text
(@divFloor(a, b) * b) + @mod(a, b) == a
```

## Perbandingan nilai negatif

```zig
const rem = @rem(-5, 3); // -2
const modulo = @mod(-5, 3); // 1
```

Keduanya tidak bertentangan. Mereka menggunakan aturan pembagian dan pembulatan yang berbeda.

## Division by zero

Penyebut tidak boleh nol. Operasi remainder atau modulo dengan penyebut nol merupakan illegal behavior; safety checks dapat mendeteksinya.

## Kapan menggunakan masing-masing?

- Gunakan `%` untuk pola sederhana yang memenuhi batasan operator.
- Gunakan `@rem` ketika membutuhkan remainder dengan pembulatan menuju nol.
- Gunakan `@mod` ketika membutuhkan hasil modulo dengan aturan floor, misalnya normalisasi indeks melingkar dengan modulus positif.

Jangan mengganti `@rem` dan `@mod` secara sembarangan pada perhitungan yang melibatkan bilangan negatif.
