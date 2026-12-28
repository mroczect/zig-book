# Mutable Binding

`var` memungkinkan binding menerima nilai baru setelah deklarasi.

## Contoh dasar

```c
const std = @import("std");

pub fn main() void {
    var score: u32 = 10;

    score = 20;
    score += 5;

    std.debug.print("Score: {d}\n", .{score});
}
```

Output:

```text
Score: 25
```

## Mutasi bukan membuat variabel baru

```c
var count: u32 = 0;
count += 1;
```

`count` tetap merupakan binding yang sama. Nilai yang terikat padanya berubah dari `0` menjadi `1`.

## `var` tidak sama dengan pointer

```c
var value: u8 = 10;
value = 20;
```

Ini adalah reassignment langsung.

Pointer adalah nilai yang menyimpan alamat objek lain. Pointer dapat memberi akses tidak langsung ke objek, tetapi bukan syarat untuk memutasi variabel lokal yang sama.

## Kapan menggunakan `var`?

- counter yang bertambah;
- accumulator dalam loop;
- state yang berubah;
- buffer atau array yang elemennya akan diubah;
- variabel yang akan menerima hasil assignment berikutnya.

Jika nilai hanya dibaca setelah inisialisasi, gunakan `const`.
