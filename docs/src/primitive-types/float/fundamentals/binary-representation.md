# Representasi Biner dan Pecahan Desimal

[← Kembali ke Fundamentals](index.md)

Komputer menyimpan floating-point biner. Pecahan yang memiliki penyebut berupa pangkat dua dapat direpresentasikan secara eksak jika precision dan range tipe mencukupi.

## Pecahan yang dapat direpresentasikan secara eksak

Contoh:

\[
0.5 = \frac{1}{2} = 2^{-1}
\]

\[
0.25 = \frac{1}{4} = 2^{-2}
\]

\[
0.125 = \frac{1}{8} = 2^{-3}
\]

Nilai-nilai tersebut memiliki representasi biner berhingga.

## Pecahan yang tidak memiliki representasi biner berhingga

Contoh:

\[
0.1 = \frac{1}{10}
\]

Penyebut 10 memiliki faktor 5. Karena itu, representasi biner pecahan ini berulang dan tidak berakhir.

Format float dengan precision terbatas harus menyimpan pendekatan nilai tersebut.

## Contoh Zig

```zig
const std = @import("std");

pub fn main() void {
    const a: f64 = 0.5;
    const b: f64 = 0.25;
    const c: f64 = 0.1;

    std.debug.print("a = {}\n", .{a});
    std.debug.print("b = {}\n", .{b});
    std.debug.print("c = {}\n", .{c});
}
```

Output formatting dapat menampilkan representasi desimal yang ringkas. Itu tidak berarti penyimpanan internal `0.1` eksak.

## Mengapa ini penting?

- hasil perhitungan dapat berbeda sedikit dari nilai matematis ideal;
- equality langsung bisa gagal untuk hasil komputasi;
- urutan operasi dapat memengaruhi hasil;
- akumulasi banyak operasi dapat memperbesar error.

## Tips

Saat memerlukan nilai desimal yang harus eksak, seperti nominal uang atau fixed decimal, pertimbangkan integer dalam satuan terkecil atau representasi desimal khusus, bukan langsung memakai binary floating-point.
