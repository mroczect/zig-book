# Pointer Operations

[← Kembali ke Pointer](../index.md)

Bagian ini membahas operasi yang tersedia pada pointer dan cara mengubah representasi pointer menjadi bentuk yang lebih berguna.

## Daftar materi

- [Pointer arithmetic](pointer-arithmetic.md)
- [Perbandingan dan identitas pointer](pointer-comparison.md)
- [Slicing dan indexing](slicing-and-indexing.md)
- [Casting dan konversi](casting-and-conversion.md)

## Prinsip utama

Tidak semua pointer mendukung operasi yang sama. `[*]T` mendukung indexing dan offset pointer-integer; `*T` mendukung dereference dan juga dapat dislice dalam rentang satu item; `[]T` membawa panjang sehingga lebih cocok untuk operasi rentang.

Jangan memperlakukan pointer mentah seperti slice. Panjang dan validitas rentang harus berasal dari kontrak yang dapat dipercaya.
