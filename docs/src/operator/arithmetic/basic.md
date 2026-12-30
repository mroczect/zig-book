# Operator Aritmetika Dasar

[← Kembali ke Arithmetic](index.md)

Operator aritmetika dasar digunakan untuk menghitung nilai integer dan float. Makna operasi tetap bergantung pada tipe operand.

## Penjumlahan `+`

```c
const a: i32 = 10;
const b: i32 = 3;
const sum = a + b; // 13
```

Untuk integer, hasil harus dapat direpresentasikan oleh tipe. Jika tidak, terjadi integer overflow dan Illegal Behavior.

## Pengurangan `-`

```c
const a: i32 = 10;
const b: i32 = 3;
const difference = a - b; // 7
const negative = -a;      // -10
```

Pengurangan unsigned dapat overflow ketika hasil matematisnya negatif. Negasi integer bertanda juga dapat overflow pada nilai minimum, karena nilai positif pasangannya tidak dapat direpresentasikan dengan lebar yang sama.

## Perkalian `*`

```c
const a: u32 = 6;
const b: u32 = 7;
const product = a * b; // 42
```

Perkalian integer dapat menghasilkan overflow. Gunakan tipe yang memiliki rentang cukup atau strategi overflow eksplisit.

## Pembagian `/`

Untuk float, `/` adalah pembagian floating-point:

```c
const a: f64 = 10.0;
const b: f64 = 4.0;
const quotient = a / b; // 2.5
```

Untuk integer, operator `/` mempunyai batasan khusus pada operand bertanda. Lihat [Pembagian](division.md).

## Operasi float

```c
const x: f64 = 10.5;
const y: f64 = 2.0;

const sum = x + y;
const difference = x - y;
const product = x * y;
const quotient = x / y;
```

Float mengikuti aturan floating-point, bukan aturan overflow integer. Hasil dapat berupa nilai finite, infinity, atau NaN sesuai operasi dan mode float.

## Peer Type Resolution

Zig menentukan tipe hasil operand melalui aturan type resolution. Hindari mencampur tipe numerik yang tidak kompatibel dengan asumsi bahwa compiler akan selalu mengonversinya otomatis.

```c
const a: u8 = 10;
const b: u8 = 20;
const total = a + b;
```

Jika tipe perlu eksplisit, gunakan anotasi atau `@as` pada salah satu operand.

## Ringkasan

| Operator | Makna       | Tipe utama                    |
| -------- | ----------- | ----------------------------- |
| `+`      | Penjumlahan | Integer, float                |
| `-`      | Pengurangan | Integer, float                |
| `-x`     | Negasi      | Integer, float                |
| `*`      | Perkalian   | Integer, float                |
| `/`      | Pembagian   | Integer dengan batasan, float |
