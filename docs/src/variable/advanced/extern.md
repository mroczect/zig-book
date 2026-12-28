# `extern var`

`extern` digunakan untuk mendeklarasikan variable yang definisinya tersedia dari object file atau library lain.

## Contoh bentuk deklarasi

```c
extern var external_counter: c_int;
```

Deklarasi ini menyatakan bahwa variable tersebut didefinisikan di tempat lain dan akan diselesaikan oleh linker.

## C ABI compatibility

Tipe variable yang digunakan untuk external linkage harus kompatibel dengan C ABI.

Gunakan tipe C yang sesuai ketika interface berasal dari C, misalnya `c_int`, `c_uint`, atau tipe lain yang cocok dengan deklarasi native.

## `extern` bukan `var` biasa

`extern` berhubungan dengan linkage dan sumber definisi symbol. Ia bukan sekadar modifier agar variable lokal dapat dibaca dari file lain.

## Kapan digunakan?

- mengakses global variable yang didefinisikan oleh C library;
- interoperabilitas dengan object file lain;
- deklarasi ABI yang disepakati oleh sistem eksternal.

## Perhatian

Deklarasi `extern` tidak menciptakan storage/definisi variable. Linker membutuhkan definisi symbol yang sesuai dari object file atau library.
