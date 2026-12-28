# Variable Identifiers dan Naming

Identifier adalah nama yang digunakan untuk merujuk pada deklarasi. Nama variabel harus mengikuti aturan identifier Zig.

## Aturan dasar

Identifier biasa:

- dimulai dengan huruf alfabet atau underscore (`_`);
- setelah karakter pertama dapat berisi huruf, angka, atau underscore;
- tidak boleh menggunakan keyword Zig sebagai nama biasa;
- bersifat case-sensitive.

Contoh nama yang valid:

```c
const user_name = "Riduwan";
const itemCount = 10;
const _temporary = 0;
const port8080 = 8080;
```

Contoh yang tidak valid sebagai identifier biasa:

```c
// const 2items = 2; // tidak boleh diawali angka
// const const = 1;  // keyword
```

## Case-sensitive

```c
const user_id: u32 = 10;
const User_ID: u32 = 20;
```

`user_id` dan `User_ID` adalah dua identifier berbeda. Walaupun legal, perbedaan kapitalisasi yang tidak konsisten dapat membuat kode sulit dibaca.

## Naming style

Gunakan nama yang menjelaskan peran variabel:

```c
const retry_limit: u8 = 3;
var bytes_written: usize = 0;
```

Hindari nama yang terlalu umum jika konteksnya tidak jelas:

```c
const x = 3;
var temp = 1024;
```

Nama pendek tetap cocok untuk variabel lokal dengan cakupan sangat kecil, misalnya indeks `i` pada loop.

## String identifier syntax

Zig menyediakan bentuk `@"..."` untuk identifier yang tidak mengikuti aturan nama biasa atau perlu mempertahankan nama khusus, misalnya untuk interoperabilitas:

```c
const @"field-name" = 10;
```

Bentuk ini bukan alasan untuk membuat nama variabel biasa menjadi aneh. Untuk kode aplikasi, pilih identifier yang mengikuti aturan normal.

## Shadowing

Zig tidak mengizinkan identifier di scope dalam menyembunyikan identifier dari outer scope dengan nama yang sama. Baca [Shadowing](../scope/shadowing.md) untuk detail dan contoh.
