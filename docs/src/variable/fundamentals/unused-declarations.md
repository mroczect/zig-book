# Unused Local Declarations

Zig memperlakukan variabel lokal yang tidak digunakan sebagai masalah yang perlu dibereskan. Ini membantu mendeteksi typo, kode yang terlupakan, atau nilai yang sebenarnya tidak dibutuhkan.

## Local variable tidak digunakan

```c
pub fn main() void {
    const result: u32 = 42;
}
```

Deklarasi `result` tidak digunakan. Compiler akan melaporkan error untuk local variable yang tidak digunakan.

Jika nilainya memang sengaja dibuang, gunakan `_` untuk menandai bahwa hasil tidak diperlukan:

```c
pub fn main() void {
    const result: u32 = 42;
    _ = result;
}
```

## `var` tidak pernah dimutasi

```c
pub fn main() void {
    var count: u32 = 10;
    _ = count;
}
```

Di sini `count` dideklarasikan sebagai `var`, tetapi tidak pernah dimutasi. Zig akan mengeluh bahwa local variable tidak pernah dimutasi. Gunakan `const`:

```c
pub fn main() void {
    const count: u32 = 10;
    _ = count;
}
```

## Jangan menyamarkan masalah

Ada pola `_ = &value` yang kadang muncul dalam contoh Zig untuk memaksa nilai tetap runtime-known atau menunjukkan bahwa alamat variabel digunakan. Itu merupakan teknik yang memiliki konteks khusus, bukan solusi umum untuk setiap error `var is never mutated`.

Jika variabel sebenarnya tidak berubah, ubah menjadi `const`. Jika memang perlu berubah, tuliskan operasi mutasinya secara nyata.

## Nilai return yang tidak dibutuhkan

Untuk hasil ekspresi atau pemanggilan fungsi yang memang tidak digunakan, `_ = expression;` dapat menyatakan secara eksplisit bahwa hasilnya sengaja dibuang.
