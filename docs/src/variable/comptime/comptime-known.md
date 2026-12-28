# Compile-Time-Known Values

Sebuah nilai disebut compile-time-known ketika compiler dapat menentukan nilainya saat kompilasi.

## Compile-time-known constant

```c
const page_size: usize = 4096;
```

Initializer berupa literal dan tipe diketahui. Nilai ini tersedia saat compile time.

## Runtime-known value

```c
fn getPageSize() usize {
    return 4096;
}

pub fn main() void {
    const page_size: usize = getPageSize();
    _ = page_size;
}
```

Binding `page_size` tidak dapat diubah setelah inisialisasi, tetapi pemanggilan function biasa tidak otomatis dipaksa dievaluasi saat compile time.

## Compile time versus runtime bukan hal yang sama dengan const versus var

- `const`/`var`: apakah binding dapat dimutasi?
- comptime/runtime: kapan nilai diketahui dan operasi dievaluasi?

Dua sumbu ini harus dipahami secara terpisah.

## Mengapa penting?

Informasi compile time memungkinkan Zig membuat tipe, memilih branch, menghitung nilai, dan menjalankan bagian program sebelum executable berjalan.

Lihat halaman [comptime](https://ziglang.org/documentation/master/#comptime) pada Language Reference.
