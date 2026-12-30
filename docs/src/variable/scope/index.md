# Variable Scope dan Lifetime

Scope menentukan di bagian kode mana sebuah identifier dapat diakses. Lifetime menentukan berapa lama objek atau storage tersebut hidup.

Keduanya saling berhubungan tetapi bukan istilah yang sama.

## Materi

- [Local variables](local-variables.md)
- [Namespace-level variables](namespace-level.md)
- [Variables di dalam container](container-variables.md)
- [Locally-scoped global variables](locally-scoped-global.md)
- [Shadowing](shadowing.md)
- [Lifetime dan storage](lifetime.md)

## Jenis lokasi deklarasi

| Lokasi                       | Cakupan / lifetime secara umum                |
| ---------------------------- | --------------------------------------------- |
| Di dalam function atau block | Lokal pada scope tersebut                     |
| File scope                   | Namespace-level, global lifetime              |
| Di dalam `struct`/container  | Namespace-level milik container               |
| Namespace di dalam function  | Dapat membuat variable dengan global lifetime |
| `threadlocal var`            | Instance terpisah untuk setiap thread         |

Jangan menyamakan global lifetime dengan akses global dari semua file. Akses tetap mengikuti aturan namespace dan visibility.
