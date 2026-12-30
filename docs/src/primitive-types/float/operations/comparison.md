# Perbandingan Floating-Point

[← Kembali ke Operations](index.md)

Float mendukung operator perbandingan:

| Operator | Makna                 |
| -------- | --------------------- |
| `==`     | Sama dengan           |
| `!=`     | Tidak sama dengan     |
| `<`      | Lebih kecil           |
| `>`      | Lebih besar           |
| `<=`     | Lebih kecil atau sama |
| `>=`     | Lebih besar atau sama |

## Perbandingan biasa

```c
const a: f64 = 10.5;
const b: f64 = 20.0;

const smaller = a < b;
const equal = a == b;
```

## Jangan selalu memakai equality langsung

Hasil operasi floating-point dapat memiliki rounding error.

Contoh yang perlu diwaspadai:

```c
const a: f64 = 0.1;
const b: f64 = 0.2;
const result = a + b;

// Jangan berasumsi result == 0.3 selalu true.
```

Jika tujuanmu memeriksa kedekatan nilai hasil perhitungan, gunakan tolerance yang sesuai.

Lihat [Menguji hasil floating-point](../practices/testing.md).

## NaN pada comparison

NaN memiliki aturan khusus:

- `NaN == NaN` menghasilkan false;
- `NaN != NaN` menghasilkan true;
- `<`, `>`, `<=`, dan `>=` dengan NaN menghasilkan false dalam strict IEEE semantics.

Jangan menggunakan urutan perbandingan biasa sebagai satu-satunya cara memvalidasi data float.

## Signed zero

`+0.0 == -0.0` menghasilkan true meskipun sign bit berbeda.

Jika aplikasi perlu membedakan keduanya, periksa representasi bit atau gunakan operasi yang memang mempertahankan sign zero di strict mode.
