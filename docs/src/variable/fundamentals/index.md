# Variable Fundamentals

Bagian ini membahas struktur dasar deklarasi variabel di Zig sebelum masuk ke aturan khusus `const` dan `var`.

## Materi

- [Declaration syntax](declaration-syntax.md)
- [Identifiers dan naming](identifiers.md)
- [Initialization](initialization.md)
- [Type inference](type-inference.md)
- [`const` versus `var`](const-vs-var.md)
- [Unused local declarations](unused-declarations.md)

## Mental model

Sebuah deklarasi memperkenalkan nama yang terikat pada nilai atau storage sesuai konteksnya. Untuk membaca deklarasi, identifikasi empat hal:

1. Keyword deklarasi: `const` atau `var`.
2. Nama: identifier yang akan digunakan.
3. Tipe: eksplisit atau diinferensikan.
4. Initializer: ekspresi yang menentukan nilai awal.

```c
const port: u16 = 8080;
//    name  type  initializer
```

Tipe dan initializer dapat berinteraksi dengan type inference dan compile-time evaluation. Karena itu, deklarasi variabel Zig tidak cukup dipahami sebagai sekadar `name = value`.
