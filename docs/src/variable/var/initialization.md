# Inisialisasi `var`

Mutable local variable harus memiliki tipe runtime yang diketahui dan initializer.

## Tipe eksplisit

```c
var count: u32 = 0;
```

Ini merupakan bentuk yang jelas: `count` bertipe `u32` dan dimulai dari nol.

## Inferensi dengan tipe yang sudah ditentukan

```c
var count = @as(u32, 0);
```

`@as` memberikan tipe pada literal, sehingga compiler dapat menyimpulkan tipe `count` sebagai `u32`.

## Mengapa `var count = 0` bermasalah?

```c
// Tidak valid:
// var count = 0;
```

Integer literal tanpa tipe konkret mempunyai tipe `comptime_int`. Mutable local variable memerlukan tipe runtime yang jelas. Berikan anotasi tipe atau gunakan `@as`.

## Inisialisasi dengan ekspresi runtime

```c
fn initialCount() u32 {
    return 0;
}

pub fn main() void {
    var count: u32 = initialCount();
    count += 1;
    _ = count;
}
```

## Hindari nilai awal palsu

Jika sebuah nilai secara logis belum tersedia, jangan asal menggunakan angka `0` jika nol mempunyai arti valid yang berbeda. Pertimbangkan optional (`?T`) atau tipe yang merepresentasikan state secara eksplisit.
