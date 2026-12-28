# Variable Shadowing

Shadowing terjadi ketika deklarasi dalam scope yang lebih dalam menggunakan nama identifier yang sudah digunakan oleh identifier pada outer scope, sehingga nama luar seolah-olah tersembunyi.

Zig tidak mengizinkan identifier menyembunyikan identifier dari outer scope.

## Contoh yang tidak valid

```c
const limit: u32 = 100;

pub fn main() void {
    const limit: u32 = 10;
    _ = limit;
}
```

Deklarasi `limit` di dalam function mencoba menggunakan nama yang sudah dipakai oleh outer scope.

## Mengapa dilarang?

Shadowing dapat membuat pembaca sulit mengetahui identifier mana yang sedang dirujuk. Zig memilih aturan yang lebih ketat agar nama dari outer scope tidak tersembunyi secara diam-diam.

## Perbaikan

Gunakan nama yang berbeda dan menjelaskan peran masing-masing:

```c
const maximum_limit: u32 = 100;

pub fn main() void {
    const current_limit: u32 = 10;
    _ = maximum_limit;
    _ = current_limit;
}
```

## Shadowing bukan sekadar variabel

Aturan ini berlaku untuk identifiers dari outer scope, bukan hanya nama variabel. Hindari menggunakan nama function, type, atau declaration lain dari outer scope sebagai nama variabel lokal.

## Tips

Jika compiler mengeluarkan error shadowing, jangan mencoba mengakali dengan block tambahan. Pilih identifier yang berbeda dan lebih deskriptif.
