# Apa Itu Pointer?

[← Kembali ke Fundamentals](index.md)

Pointer adalah nilai yang menyimpan atau merepresentasikan alamat memori suatu objek. Pointer bukan objek yang ditunjuk. Pointer hanya menyediakan cara untuk merujuk objek tersebut melalui alamatnya.

## Variabel, alamat, dan nilai

Misalkan terdapat:

```c
var score: i32 = 10;
```

Pernyataan tersebut membuat sebuah variabel bernama `score` yang menyimpan nilai `10`. Operator `&` mengambil alamat variabel itu:

```c
const address = &score;
```

Tipe `address` adalah `*i32`, karena ia menunjuk ke satu item bertipe `i32` yang dapat dimutasi.

## Membaca dan mengubah melalui pointer

```c
const std = @import("std");

pub fn main() void {
    var score: i32 = 10;
    const pointer: *i32 = &score;

    std.debug.print("sebelum = {d}\n", .{pointer.*});
    pointer.* = 25;
    std.debug.print("sesudah = {d}\n", .{score});
}
```

Output:

```text
sebelum = 10
sesudah = 25
```

`pointer.*` berarti nilai yang ditunjuk oleh `pointer`. Penugasan ke `pointer.*` mengubah objek `score`, bukan mengganti alamat yang disimpan dalam binding `pointer`.

## Pointer bukan salinan objek

Menyalin pointer biasanya menyalin nilai alamatnya, bukan menyalin objek yang ditunjuk.

```c
var original: i32 = 7;
const first = &original;
const second = first;

second.* = 99;
// original sekarang bernilai 99.
```

Kedua pointer merujuk objek yang sama. Konsekuensinya, perubahan melalui satu pointer dapat terlihat melalui alias pointer lain.

## Mengapa pointer diperlukan?

- **Mutasi melalui fungsi:** fungsi dapat menerima `*T` untuk mengubah objek milik pemanggil.
- **Struktur data berbasis hubungan:** linked list, tree, graph, dan struktur sejenis menyimpan referensi antar-node.
- **Menghindari salinan besar:** fungsi dapat membaca data melalui pointer atau slice.
- **Alokasi dinamis:** hasil alokasi sering diakses melalui pointer atau slice.
- **Interoperabilitas:** API C dan perangkat keras sering bekerja dengan alamat.

## Pointer bukan jaminan performa

Pointer tidak otomatis membuat program lebih cepat. Menyalin nilai kecil sering kali lebih sederhana dan dapat sama efisiennya. Gunakan pointer karena kontrak data memang membutuhkan referensi, mutasi, atau akses low-level, bukan karena pointer terlihat lebih canggih.

## Pointer dan slice

Pointer mentah umumnya tidak membawa panjang. Slice `[]T` membawa pointer dan panjang, sehingga lebih cocok untuk sebagian besar pemrosesan buffer.

```c
fn sum(values: []const i32) i32 {
    var total: i32 = 0;
    for (values) |value| total += value;
    return total;
}
```

Fungsi tersebut menerima data beserta batasnya. Pemanggil tidak perlu mengirim pointer dan panjang secara terpisah.

## Lihat juga

- [Tipe pointer di Zig](pointer-types.md)
- [Address-of dan dereference](address-of-and-dereference.md)
- [Best practices](../practices/best-practices.md)
