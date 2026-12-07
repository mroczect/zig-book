# Boolean Fundamentals

Bagian ini membahas dasar tipe `bool` sebelum masuk ke operator dan control flow.

## Daftar Materi

- [Boolean Type](bool-type.md)
- [Boolean Literals: `true` dan `false`](true-false.md)
- [Type Inference dan `@TypeOf`](type-inference.md)
- [Compile-time Boolean](compile-time.md)
- [Boolean dan Representasi Memori](representation.md)

## Ringkasan

- Tipe boolean Zig bernama `bool`.
- Nilai boolean hanya `true` atau `false`.
- `true` dan `false` adalah nilai primitif, bukan identifier yang perlu dideklarasikan.
- Ekspresi perbandingan menghasilkan `bool`.
- `bool` berbeda dari `u1`, walaupun `@intFromBool` dapat menghasilkan nilai `u1`.
