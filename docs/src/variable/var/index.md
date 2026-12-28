# `var`

`var` mendeklarasikan binding yang dapat dimutasi setelah inisialisasi.

```c
var attempts: u32 = 0;
attempts += 1;
```

Gunakan `var` ketika nilai binding memang perlu berubah. Jika tidak ada mutasi, pilih `const`.

## Materi

- [Mutable binding](mutation.md)
- [Assignment dan compound assignment](assignment.md)
- [Inisialisasi `var`](initialization.md)
- [Variabel `var` dan runtime values](runtime-storage.md)
- [Kesalahan `var` tidak dimutasi](never-mutated.md)

## Penting

`var` tidak berarti nilai otomatis berada di heap, tidak berarti pointer, dan tidak berarti global. Lokasi deklarasi menentukan scope dan lifetime. `var` hanya menyatakan bahwa binding dapat dimutasi.
