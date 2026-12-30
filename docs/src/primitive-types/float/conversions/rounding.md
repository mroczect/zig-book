# Rounding: `@trunc`, `@floor`, `@ceil`, dan `@round`

[← Kembali ke Conversions](index.md)

Zig menyediakan empat builtin utama untuk pembulatan floating-point.

## `@trunc`

Membulatkan menuju nol.

```c
const positive: f64 = 4.9;
const negative: f64 = -4.9;

const a = @trunc(positive); // 4.0
const b = @trunc(negative); // -4.0
```

## `@floor`

Menghasilkan nilai integral terbesar yang tidak lebih besar dari input.

```c
const a = @floor(4.9);  // 4.0
const b = @floor(-4.1); // -5.0
```

## `@ceil`

Menghasilkan nilai integral terkecil yang tidak lebih kecil dari input.

```c
const a = @ceil(4.1);  // 5.0
const b = @ceil(-4.9); // -4.0
```

## `@round`

Membulatkan ke integer terdekat. Jika jaraknya sama ke dua integer, nilai dibulatkan menjauh dari nol.

```c
const a = @round(1.4);  // 1.0
const b = @round(1.5);  // 2.0
const c = @round(-1.4); // -1.0
const d = @round(-2.5); // -3.0
```

## Perbandingan

|  Input | `@trunc` | `@floor` | `@ceil` | `@round` |
| -----: | -------: | -------: | ------: | -------: |
|  `2.3` |      `2` |      `2` |     `3` |      `2` |
|  `2.5` |      `2` |      `2` |     `3` |      `3` |
|  `2.8` |      `2` |      `2` |     `3` |      `3` |
| `-2.3` |     `-2` |     `-3` |    `-2` |     `-2` |
| `-2.5` |     `-2` |     `-3` |    `-2` |     `-3` |
| `-2.8` |     `-2` |     `-3` |    `-2` |     `-3` |

## Hasil float atau integer

Tanpa konteks integer, builtin dapat menghasilkan float dengan nilai integral:

```c
const value: f64 = 12.75;
const rounded_float = @round(value); // f64
```

Dengan konteks integer, bagian integral diekstrak ke tipe tujuan:

```c
const rounded_integer: i32 = @round(value);
```

Jika hasil tidak muat ke integer tujuan, terjadi safety-checked Illegal Behavior.

## Jangan gunakan pembulatan secara asal

- Truncation cocok untuk membuang bagian pecahan menuju nol.
- Floor cocok untuk pembulatan menuju negatif tak terhingga.
- Ceil cocok untuk pembulatan menuju positif tak terhingga.
- Round cocok untuk pembulatan terdekat dengan tie menjauh dari nol.
