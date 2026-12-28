# Common Variable Mistakes

## 1. Menggunakan `var` padahal tidak ada mutasi

```c
// Kurang tepat:
var name = "Zig";
```

Jika binding tidak diganti, gunakan `const`.

## 2. `var x = 1` tanpa tipe konkret

```c
// Tidak valid:
// var x = 1;
```

Literal integer memiliki tipe `comptime_int`. Tambahkan tipe:

```c
var x: u8 = 1;
```

## 3. Mengira `const` berarti seluruh objek tidak dapat berubah

```c
var item: u8 = 10;
const ptr: *u8 = &item;
ptr.* = 20;
```

Binding pointer const, tetapi target mutable. Pahami pointer qualification.

## 4. Mendeklarasikan local variable tanpa initializer

```c
// Tidak valid:
// var count: u32;
```

Pilih nilai awal yang valid atau gunakan `undefined` hanya untuk kasus terkontrol.

## 5. Membaca `undefined`

Jangan membaca variable sebelum nilainya ditulis. Pembacaan nilai undefined merupakan illegal behavior.

## 6. Mengira local variable otomatis global

Variable di dalam function memiliki scope lokal. Gunakan namespace-level variable jika lifetime global memang diperlukan.

## 7. Mengira `var` membuat storage di heap

`var` menentukan mutability, bukan allocator atau lokasi heap.

## 8. Shadowing identifier outer scope

Zig tidak mengizinkan identifier dari scope dalam menyembunyikan identifier outer scope. Pilih nama berbeda.

## 9. Menggunakan global mutable state tanpa alasan

Global state dapat membuat fungsi bergantung pada kondisi tersembunyi. Pertimbangkan parameter atau struct instance.

## 10. Mengira `const` selalu compile-time-known

Nilai dari pemanggilan runtime function tetap dapat menjadi runtime-known walaupun binding-nya const.

## 11. Mengira `threadlocal` sama dengan atomic

Thread-local memberi instance terpisah per thread. Ia tidak menyinkronkan shared data.

## 12. Mengembalikan pointer ke local variable

Local storage berakhir ketika scope/function berakhir. Jangan menyimpan atau mengembalikan pointer yang target-nya sudah tidak hidup.
