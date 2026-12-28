# Local Variables

Local variable dideklarasikan di dalam function, `comptime` block, atau labeled block.

## Contoh dalam function

```c
fn calculate() u32 {
    const base: u32 = 10;
    var result: u32 = base;

    result += 5;
    return result;
}
```

`base` dan `result` hanya dapat diakses di dalam scope function `calculate`.

## Contoh dalam block

```c
pub fn main() void {
    {
        const message = "inside block";
        _ = message;
    }

    // message tidak dapat diakses di sini.
}
```

Ketika eksekusi keluar dari block, identifier lokal tidak lagi berada dalam scope.

## Local `const`

Setelah inisialisasi, binding local `const` tidak dapat diubah. Jika initializer diketahui saat compile time, nilai const tersebut juga compile-time-known.

## Local `var`

Local `var` dapat dimutasi. Untuk variabel lokal, Zig memeriksa apakah deklarasi `var` benar-benar diperlukan.

## Scope tidak sama dengan lifetime pointer

Pointer ke local variable tidak boleh digunakan setelah local object tidak lagi hidup. Mengeluarkan pointer dari scope tempat objek dibuat dapat membuat pointer tersebut tidak valid.

Lihat [Lifetime dan storage](lifetime.md).
