# Boolean in Control Flow

Boolean merupakan tipe kondisi untuk percabangan dan perulangan.

## Daftar Materi

- [Boolean dalam `if`](if.md)
- [Boolean dalam `while`](while.md)

## Prinsip Utama

Kondisi `if` dan `while` harus berupa ekspresi bertipe `bool`.

```zig
const age: u8 = 20;

if (age >= 18) {
    // Kondisi benar.
}
```

Zig tidak menggunakan konsep implicit truthiness seperti beberapa bahasa lain. Integer `0`, integer nonzero, string kosong, atau pointer tidak otomatis dianggap `false` atau `true`.

Buat kondisi eksplisit:

```zig
if (count != 0) {
    // Ada item.
}
```
