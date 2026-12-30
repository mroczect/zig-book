# C-Compatible Integer Types

[← Kembali ke Integer](../index.md)

Zig menyediakan primitive type untuk ABI compatibility dengan tipe integer C.

Contoh nama:

| Zig type      | C type               |
| ------------- | -------------------- |
| `c_char`      | `char`               |
| `c_short`     | `short`              |
| `c_ushort`    | `unsigned short`     |
| `c_int`       | `int`                |
| `c_uint`      | `unsigned int`       |
| `c_long`      | `long`               |
| `c_ulong`     | `unsigned long`      |
| `c_longlong`  | `long long`          |
| `c_ulonglong` | `unsigned long long` |

## Mengapa tipe ini ada?

Ukuran dan representasi beberapa tipe C dipengaruhi ABI target. Tipe `c_*` membuat maksud kompatibilitas dengan antarmuka C eksplisit.

## Kapan digunakan?

Gunakan tipe C-compatible ketika:

- mendeklarasikan fungsi `extern` C;
- memanggil library C;
- menerima atau mengirim struktur data yang mengikuti ABI C;
- bekerja dengan header yang diterjemahkan ke Zig.

## Jangan gunakan sebagai pengganti fixed-width integer

Jika protokol menyatakan nilai tepat 32-bit, gunakan `u32` atau `i32`. Jangan menggunakan `c_int` hanya karena pada mesinmu kebetulan berukuran 32-bit.

Sebaliknya, ketika sebuah deklarasi C menyatakan `int`, gunakan tipe C-compatible yang sesuai, bukan mengasumsikan lebar fixed-width.

## Catatan

Periksa ABI target ketika melakukan interoperabilitas. Tipe yang bernama serupa tidak selalu memiliki ukuran dan signedness identik pada semua platform.
