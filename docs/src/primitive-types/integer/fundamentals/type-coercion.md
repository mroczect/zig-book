# Integer Type Coercion dan Peer Type Resolution

[← Kembali ke Integer](../index.md)

Type coercion adalah konversi implisit yang diizinkan Zig ketika konversi tersebut tidak ambigu dan aman menurut aturan bahasa.

Untuk integer, literal sering kali dapat mengikuti tipe yang diberikan oleh konteks.

## Contextual coercion pada literal

```c
const a: u8 = 10;
const b: u16 = 500;
const c: i32 = -20;
```

Tidak perlu memanggil `@intCast` untuk setiap literal karena compiler mengetahui tipe tujuan dan dapat memeriksa representabilitas nilai.

## `@as` untuk menyatakan tipe hasil

`@as` melakukan type coercion dengan tipe tujuan eksplisit.

```c
const value = @as(u16, 100);
```

`@as` bukan alat untuk memaksa nilai yang tidak dapat direpresentasikan masuk ke tipe yang lebih kecil.

Contoh yang tidak valid:

```c
const too_large = @as(u8, 300);
```

`300` tidak dapat direpresentasikan oleh `u8`.

## Peer Type Resolution

Ketika sebuah operator menerima dua operand, Zig menentukan tipe hasil/operand bersama melalui aturan peer type resolution.

Contoh sederhana dengan tipe sama:

```c
const a: u16 = 100;
const b: u16 = 200;
const sum = a + b;
```

Untuk operand dengan tipe berbeda, jangan menebak tipe yang akan dipilih. Periksa apakah coercion diizinkan. Bila maksud tipe perlu jelas, lakukan konversi eksplisit.

```c
const small: u8 = 10;
const large: u16 = 500;
const sum: u16 = @as(u16, small) + large;
```

## Perbedaan `@as` dan `@intCast`

| Fitur       | `@as(T, value)`                 | `@intCast(value)`                                                          |
| ----------- | ------------------------------- | -------------------------------------------------------------------------- |
| Fungsi      | Type coercion                   | Konversi integer-ke-integer                                                |
| Tipe tujuan | Ditulis sebagai argumen pertama | Diambil dari result type/context                                           |
| Validasi    | Hanya coercion yang diizinkan   | Memastikan nilai muat; out-of-range adalah safety-checked illegal behavior |
| Kegunaan    | Menyatakan tipe dalam ekspresi  | Mempersempit atau mengubah integer runtime setelah memastikan range        |

Contoh:

```c
const literal: u16 = @as(u16, 500);
const source: u16 = 200;
const destination: u8 = @intCast(source);
```

## Hindari cast tanpa alasan

Konversi eksplisit yang berlebihan dapat membuat kode sulit dibaca. Sebaliknya, konversi yang diperlukan jangan disembunyikan. Pilih `@as`, `@intCast`, `@truncate`, atau `@bitCast` berdasarkan maksud sebenarnya.

Lihat:

- [`@intCast`](../conversion/int-cast.md)
- [`@truncate`](../conversion/truncate.md)
- [`@bitCast`](../conversion/bitcast.md)
- [Integer overflow](../operations/overflow.md)
