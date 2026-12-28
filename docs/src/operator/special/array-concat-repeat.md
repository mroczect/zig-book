# Array Concatenation dan Pola Berulang

[← Kembali ke Special](index.md)

Zig menyediakan `++` untuk menggabungkan array, vector, atau tuple ketika panjang operand diketahui saat compile time. Untuk membuat pola berulang, gunakan ekspresi comptime atau concatenation eksplisit.

## `++` — concatenation

```c
const first = [_]u8{ 1, 2, 3 };
const second = [_]u8{ 4, 5 };
const combined = first ++ second;
```

Panjang hasil adalah jumlah panjang kedua operand dan diketahui saat compile time.

String literal juga dapat digabungkan:

```c
const greeting = "hello" ++ " " ++ "zig";
```

## Vektor dan tuple

Language Reference Master juga mencantumkan concatenation untuk vector dan tuple, dengan persyaratan panjang yang diketahui saat compile time.

## Mengulang pola

Jangan mengasumsikan bahwa operator `**` tersedia pada compiler Master yang menjadi target. Operator tersebut muncul pada dokumentasi versi Zig yang lebih lama, tetapi tidak tercantum sebagai operator aktif pada tabel operator Master yang dijadikan acuan untuk materi ini.

Untuk jumlah pengulangan yang diketahui, gunakan concatenation eksplisit:

```c
const pattern = [_]u8{ 1, 2 };
const repeated = pattern ++ pattern ++ pattern;
```

Untuk pembuatan array yang lebih fleksibel saat comptime, gunakan blok `comptime` dan isi array hasil secara eksplisit.

## Bukan untuk slice runtime

`++` memerlukan panjang operand yang diketahui saat compile time. Operator ini bukan cara untuk menggabungkan dua slice runtime. Untuk buffer runtime, gunakan alokasi yang cukup dan salin elemen dengan API memory yang sesuai.

## Ringkasan

- `a ++ b` menggabungkan array/vector/tuple dengan panjang compile-time.
- `++` bukan operasi concatenation untuk panjang slice runtime.
- Untuk mengulang pola, bangun array secara comptime atau gunakan cara runtime yang eksplisit.
- Verifikasi dukungan operator terhadap versi compiler yang benar-benar dipakai.
