# Variable Best Practices

## 1. Gunakan `const` sebagai default

```c
const username = "neux";
```

Ganti menjadi `var` hanya ketika binding perlu dimutasi.

## 2. Beri tipe eksplisit ketika membantu pembaca

```c
var retry_count: u8 = 0;
```

Ini lebih jelas daripada membiarkan pembaca menebak tipe yang diinginkan.

## 3. Pilih nama yang menjelaskan maksud

```c
const maximum_connections: u32 = 128;
var active_connections: u32 = 0;
```

## 4. Hindari `undefined` tanpa alasan kuat

Gunakan initializer valid ketika memungkinkan. Jika memakai `undefined`, pastikan semua bagian diinisialisasi sebelum dibaca.

## 5. Pisahkan immutable configuration dan mutable state

```c
const timeout_ms: u32 = 5_000;
var elapsed_ms: u32 = 0;
```

## 6. Perhatikan scope

Deklarasikan variable sedekat mungkin dengan tempat pertama dan terakhir ia digunakan. Scope yang kecil mengurangi jumlah state yang harus dilacak.

## 7. Jangan menggunakan namespace-level `var` untuk semua state

Kirim data melalui parameter atau simpan pada struct ketika state sebenarnya milik satu objek. Global mutable state membuat dependency dan testing lebih sulit.

## 8. Pahami compile-time knowledge

Jangan menganggap `const` selalu berarti compile-time. Gunakan `comptime` secara eksplisit ketika compile-time evaluation merupakan persyaratan.

## 9. Jangan menyamakan `pub`, `export`, dan `extern`

Ketiganya berhubungan dengan bentuk visibility/linkage yang berbeda.

## 10. Baca diagnostic compiler

Error seperti `local variable is never mutated`, `local variable is never read`, dan shadowing biasanya menunjuk pada masalah nyata di deklarasi. Perbaiki maksud deklarasinya, bukan sekadar membungkam diagnostic.
