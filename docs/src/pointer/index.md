# Pointer

> **Bahasa:** Zig Language Reference — Master  
> **Kategori:** Core Language  
> **Topik:** Pointer, alamat memori, akses data, dan keselamatan memori

Pointer adalah nilai yang merepresentasikan lokasi sebuah objek di memori. Pointer memungkinkan sebuah fungsi atau struktur data mengakses objek melalui alamatnya, tanpa harus menyalin seluruh objek.

Di Zig, bentuk pointer dinyatakan secara eksplisit. Tipe `*T`, `[*]T`, `[*:sentinel]T`, `?*T`, dan `[*c]T` tidak saling dapat dipertukarkan begitu saja. Zig juga membedakan pointer ke satu item, pointer ke array, many-item pointer, serta slice.

```c
const std = @import("std");

fn increment(value: *i32) void {
    value.* += 1;
}

pub fn main() void {
    var number: i32 = 41;
    increment(&number);
    std.debug.print("number = {d}\n", .{number});
}
```

Output:

```text
number = 42
```

`&number` menghasilkan pointer ke `number`. Fungsi menerima `*i32`, lalu `value.*` mengakses nilai yang ditunjuk.

## Tujuan belajar

Setelah mempelajari chapter ini, kamu diharapkan mampu:

- menjelaskan hubungan antara variabel, alamat, pointer, dan objek yang ditunjuk;
- membedakan single-item pointer, pointer ke array, many-item pointer, sentinel pointer, optional pointer, dan C pointer;
- menggunakan address-of (`&`) dan dereference (`.*`);
- memahami perbedaan `const` pada binding dan `const` pada child type pointer;
- menggunakan optional pointer tanpa melakukan dereference terhadap `null`;
- memahami alignment, `allowzero`, dan `volatile`;
- melakukan pointer arithmetic dan slicing secara terkontrol;
- memahami casting pointer serta risiko konversi pointer-integer;
- mengenali masalah lifetime, dangling pointer, use-after-free, dan out-of-bounds;
- memahami batas penggunaan pointer pada comptime dan C interoperability.

## Learning path

### Fundamentals

1. [Apa itu pointer?](fundamentals/what-is-pointer.md)
2. [Tipe pointer di Zig](fundamentals/pointer-types.md)
3. [Syntax deklarasi pointer](fundamentals/declaration-syntax.md)
4. [Address-of dan dereference](fundamentals/address-of-and-dereference.md)
5. [Const pada pointer](fundamentals/const-pointers.md)
6. [Null dan optional pointer](fundamentals/null-and-optional-pointers.md)
7. [Many-item pointer](fundamentals/many-item-pointers.md)
8. [Sentinel-terminated pointer](fundamentals/sentinel-terminated.md)
9. [Alignment](fundamentals/alignment.md)
10. [`allowzero` dan `volatile`](fundamentals/allowzero-and-volatile.md)

### Operations

1. [Pointer arithmetic](operations/pointer-arithmetic.md)
2. [Perbandingan dan identitas pointer](operations/pointer-comparison.md)
3. [Slicing dan indexing](operations/slicing-and-indexing.md)
4. [Casting dan konversi](operations/casting-and-conversion.md)

### Advanced

1. [Multi-level pointer](advanced/multi-level-pointers.md)
2. [C pointer `[*c]T`](advanced/c-pointers.md)
3. [Pointer pada comptime](advanced/comptime-pointers.md)
4. [Pointer safety](advanced/pointer-safety.md)

### Practices dan penerapan

1. [Best practices](practices/best-practices.md)
2. [Common mistakes](practices/common-mistakes.md)
3. [Contoh penerapan](examples.md)
4. [Latihan](exercises.md)
5. [Referensi](references.md)

## Ringkasan tipe penting

| Bentuk     | Makna utama                                                             | Informasi panjang              |
| ---------- | ----------------------------------------------------------------------- | ------------------------------ |
| `*T`       | Pointer ke satu item `T`                                                | Tidak menyimpan panjang        |
| `*const T` | Pointer ke satu item yang tidak dapat dimutasi melalui pointer tersebut | Tidak menyimpan panjang        |
| `*[N]T`    | Pointer ke satu array berisi `N` item                                   | `N` ada di tipe array          |
| `[*]T`     | Pointer ke banyak item `T`                                              | Tidak menyimpan panjang        |
| `[*:0]T`   | Many-item pointer dengan sentinel `0`                                   | Tidak menyimpan panjang        |
| `[]T`      | Slice: pointer dan panjang                                              | Menyimpan panjang runtime      |
| `[:0]T`    | Slice dengan panjang dan sentinel `0`                                   | Menyimpan panjang dan sentinel |
| `?*T`      | Optional single-item pointer                                            | Dapat bernilai `null`          |
| `[*c]T`    | C pointer untuk interoperability                                        | Mengikuti aturan C pointer     |

## Catatan versi

Materi ini mengacu pada [Zig Language Reference — Master](https://ziglang.org/documentation/master/). Cabang `master` dapat berubah dan belum tentu sama dengan versi stabil atau compiler yang terpasang di mesinmu. Sintaks yang berkaitan dengan compiler harus diuji kembali menggunakan versi Zig yang menjadi target proyek.
