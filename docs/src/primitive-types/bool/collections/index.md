# Boolean in Collections and Data Layout

Boolean dapat disimpan di dalam array, slice, vector, dan field struktur.

## Daftar Materi

- [Boolean Arrays and Slices](arrays-slices.md)
- [Boolean Vectors](vectors.md)
- [Boolean in `bitpack struct`](bitpack-struct.md)

## Pilih Bentuk Berdasarkan Kebutuhan

| Bentuk             | Kegunaan                                       |
| ------------------ | ---------------------------------------------- |
| `[N]bool`          | Kumpulan boolean berukuran tetap               |
| `[]bool`           | Kumpulan boolean dengan panjang runtime        |
| `@Vector(N, bool)` | Operasi elemen boolean secara paralel          |
| `bitpack struct`   | Field boolean dengan layout bit yang eksplisit |

Jangan menggunakan vector atau packed layout hanya karena kedengarannya lebih cepat atau lebih hemat. Pilih berdasarkan kebutuhan data dan ukur jika performa penting.
