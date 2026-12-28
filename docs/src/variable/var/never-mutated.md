# Error: `var` Is Never Mutated

Zig memeriksa apakah local variable yang dideklarasikan dengan `var` benar-benar dimutasi.

## Contoh masalah

```c
pub fn main() void {
    var count: u32 = 10;
    _ = count;
}
```

`count` tidak pernah menerima nilai baru. `var` tidak diperlukan.

## Perbaikan

```c
pub fn main() void {
    const count: u32 = 10;
    _ = count;
}
```

## Jika variabel memang perlu dimutasi

```c
pub fn main() void {
    var count: u32 = 10;
    count += 1;
    _ = count;
}
```

## Jangan menambahkan `var` sebagai default

Zig secara sengaja mendorong penggunaan `const` ketika tidak ada mutasi. Ini bukan sekadar gaya penulisan; deklarasi `const` membuat kontrak kode lebih jelas.

## Catatan tentang `_ = &value`

Dalam beberapa program tingkat lanjut, mengambil alamat dapat membuat compiler memperlakukan variabel sebagai runtime storage, misalnya ketika contoh perlu membedakan runtime-known value dari compile-time-known value. Pola seperti `_ = &value` memiliki kegunaan khusus. Jangan menambahkannya hanya untuk membungkam error jika variabel sebenarnya tidak perlu mutable.
