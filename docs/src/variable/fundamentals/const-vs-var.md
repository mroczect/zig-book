# `const` versus `var`

Zig menggunakan dua keyword deklarasi variabel utama: `const` dan `var`.

| Keyword | Aturan binding                                         |
| ------- | ------------------------------------------------------ |
| `const` | Nilai binding tidak dapat diganti setelah inisialisasi |
| `var`   | Nilai binding dapat dimutasi                           |

## Contoh `const`

```c
const score: u32 = 100;
```

Assignment ulang tidak diperbolehkan:

```c
// Tidak valid:
// score = 200;
```

## Contoh `var`

```c
var score: u32 = 100;
score = 200;
score += 25;
```

Nilai akhir `score` adalah `225`.

## Aturan pemilihan

Gunakan `const` jika nilai binding tidak perlu diganti. Gunakan `var` jika memang ada perubahan nilai.

```c
const maximum_attempts: u8 = 5;
var current_attempt: u8 = 0;
```

`maximum_attempts` adalah konfigurasi yang tidak berubah. `current_attempt` adalah state yang berubah selama program berjalan.

## `const` tidak berarti seluruh objek selalu immutable

`const` mengatur binding variabel. Untuk pointer, mutability data yang ditunjuk ditentukan oleh tipe pointer.

```c
var value: u8 = 10;
const pointer: *u8 = &value;

pointer.* = 20;
```

`pointer` tidak dapat diarahkan ulang, tetapi pointer bertipe `*u8` dapat memodifikasi target. Ini berbeda dari `*const u8`.

Lihat [Const bindings](../const/index.md) dan dokumentasi [Pointer](../../pointer/index.md) jika bagian pointer sudah tersedia.

## Rekomendasi Zig

Dokumentasi resmi menyarankan `const` sebagai pilihan default. Ini membuat maksud kode lebih jelas, mengurangi state yang dapat berubah, dan memberi lebih banyak peluang optimisasi kepada compiler.
