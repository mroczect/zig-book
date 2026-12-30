# Integer Division

[← Kembali ke Integer](../index.md)

Pembagian integer menghasilkan nilai integer. Bagian pecahan tidak disimpan.

## Operator `/`

Contoh sederhana:

```c
const quotient = 20 / 5;
```

Untuk signed integer, operator `/` dibatasi: operand harus diketahui saat compile time dan positif. Untuk pembagian signed runtime atau kasus dengan nilai negatif, gunakan builtin pembagian yang menjelaskan aturan pembulatannya.

## `@divTrunc`

`@divTrunc(a, b)` membulatkan hasil menuju nol.

```c
const result = @divTrunc(-7, 3); // -2
```

## `@divFloor`

`@divFloor(a, b)` membulatkan menuju negative infinity.

```c
const result = @divFloor(-7, 3); // -3
```

## `@divCeil`

`@divCeil(a, b)` membulatkan menuju positive infinity.

```c
const result = @divCeil(-7, 3); // -2
```

## `@divExact`

`@divExact(a, b)` digunakan ketika pembagian dijamin tepat. Pemanggil menjamin bahwa penyebut bukan nol dan hasil pembagian truncating dikalikan kembali dengan penyebut menghasilkan pembilang.

```c
const result = @divExact(21, 3); // 7
```

Jika pembagian tidak tepat, jangan memakai `@divExact`.

## Perbandingan pembulatan

Untuk `-7 / 3`:

| Operasi            | Hasil | Aturan                    |
| ------------------ | ----: | ------------------------- |
| `@divTrunc(-7, 3)` |    -2 | Menuju nol                |
| `@divFloor(-7, 3)` |    -3 | Menuju negatif tak hingga |
| `@divCeil(-7, 3)`  |    -2 | Menuju positif tak hingga |

## Division by zero dan overflow

Penyebut `0` tidak valid. Pembagian signed minimum dengan `-1` juga dapat overflow karena hasil matematisnya tidak muat pada tipe signed yang sama.

Contoh minimum `i8`:

```c
const min_value: i8 = -128;
// min_value / -1 tidak dapat direpresentasikan dalam i8.
```

## Fungsi standard library

Untuk API yang mengembalikan kemungkinan error, Zig Language Reference menyarankan fungsi terkait di `std.math`, seperti `std.math.divTrunc`, `std.math.divFloor`, `std.math.divCeil`, dan `std.math.divExact`.

## Tips memilih operasi

- Nilai unsigned positif dengan pembagian sederhana: `/`.
- Signed runtime yang dibulatkan menuju nol: `@divTrunc`.
- Butuh pembulatan ke bawah: `@divFloor`.
- Butuh pembulatan ke atas: `@divCeil`.
- Hasil dijamin tanpa sisa: `@divExact`.
