# Pembagian

[← Kembali ke Arithmetic](index.md)

Pembagian integer perlu dipilih dengan sengaja karena hasilnya dapat dibulatkan dengan aturan berbeda. Zig menyediakan `/` serta builtin `@divTrunc`, `@divFloor`, `@divCeil`, dan `@divExact`.

## Operator `/`

Untuk float, `/` menjalankan pembagian floating-point:

```c
const a: f64 = 10.0;
const b: f64 = 3.0;
const result = a / b;
```

Untuk integer unsigned, `/` dapat digunakan sebagai pembagian integer. Untuk integer bertanda, operand harus diketahui saat comptime dan bernilai positif. Jika operand bertanda runtime atau dapat bernilai negatif, gunakan builtin pembagian yang eksplisit.

```c
const unsigned_a: u32 = 10;
const unsigned_b: u32 = 3;
const unsigned_result = unsigned_a / unsigned_b; // 3

const signed_result: i32 = 10 / 3; // operand positif dan comptime-known
```

Dengan demikian, `10 / 3` tidak otomatis salah. Yang penting adalah batasan tipe dan pengetahuan compile-time operand.

## `@divTrunc`

Membagi integer dan membulatkan hasil menuju nol. Ini sesuai untuk pembagian integer truncating, termasuk operand negatif.

```c
const a: i32 = -10;
const b: i32 = 3;
const quotient = @divTrunc(a, b); // -3
```

## `@divFloor`

Membagi integer dan membulatkan hasil menuju negatif tak hingga.

```c
const a: i32 = -10;
const b: i32 = 3;
const quotient = @divFloor(a, b); // -4
```

## `@divCeil`

Membagi integer dan membulatkan hasil menuju positif tak hingga.

```c
const a: i32 = -10;
const b: i32 = 3;
const quotient = @divCeil(a, b); // -3
```

## `@divExact`

Membagi integer dengan syarat tidak ada sisa. Jika hasil tidak eksak, terjadi Illegal Behavior.

```c
const a: i32 = 12;
const b: i32 = 3;
const quotient = @divExact(a, b); // 4
```

Jangan gunakan `@divExact` untuk pembagian yang mungkin memiliki remainder.

## Perbandingan aturan

Untuk `a = -10` dan `b = 3`:

| Operasi           |            Hasil | Aturan                    |
| ----------------- | ---------------: | ------------------------- |
| `@divTrunc(a, b)` |             `-3` | Menuju nol                |
| `@divFloor(a, b)` |             `-4` | Menuju negatif tak hingga |
| `@divCeil(a, b)`  |             `-3` | Menuju positif tak hingga |
| `@divExact(a, b)` | Illegal Behavior | Hanya jika hasil eksak    |

## Pembagian dengan nol dan overflow

Pembagian integer dengan nol adalah Illegal Behavior. Pembagian integer bertanda juga dapat overflow pada kombinasi nilai ekstrem tertentu, misalnya nilai minimum dibagi `-1`. Validasi input dan pilih tipe dengan rentang memadai.

## Panduan memilih

- Pembagian float: gunakan `/`.
- Integer unsigned: `/` sesuai kebutuhan pembagian integer.
- Integer bertanda runtime: pilih `@divTrunc`, `@divFloor`, atau `@divCeil` sesuai aturan pembulatan.
- Hasil harus eksak: gunakan `@divExact`.
