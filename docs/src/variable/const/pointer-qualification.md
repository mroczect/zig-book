# Const Binding dan Pointer Qualification

Di Zig, `const` pada deklarasi variabel dan `const` di dalam tipe pointer memiliki peran berbeda.

## Pointer variable yang const

```c
var number: u8 = 10;
const pointer: *u8 = &number;
```

Binding `pointer` tidak dapat diarahkan ulang ke alamat lain. Namun, tipe `*u8` menunjukkan bahwa target boleh dimodifikasi melalui pointer.

```c
pointer.* = 20;
```

Operasi tersebut mengubah `number` menjadi `20`.

## Pointer menuju const data

```c
const number: u8 = 10;
const pointer: *const u8 = &number;
```

`*const u8` berarti data yang ditunjuk hanya dapat dibaca melalui pointer tersebut.

## Tabel perbandingan

| Deklarasi            | Binding pointer dapat diganti? | Data target dapat ditulis melalui pointer? |
| -------------------- | -----------------------------: | -----------------------------------------: |
| `const p: *u8`       |                          Tidak |                                         Ya |
| `var p: *u8`         |                             Ya |                                         Ya |
| `const p: *const u8` |                          Tidak |                                      Tidak |
| `var p: *const u8`   |                             Ya |                                      Tidak |

## Jangan menyamakan dua lapisan

```c
const pointer: *u8 = &number;
```

- `const` sebelum nama `pointer` mengatur binding variabel pointer.
- `*u8` mengatur jenis akses terhadap objek target.

Detail pointer dibahas lebih lanjut di bagian [Pointer](../../pointer/index.md) jika modul tersebut tersedia di buku.
