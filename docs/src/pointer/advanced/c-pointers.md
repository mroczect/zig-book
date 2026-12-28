# C Pointer `[*c]T`

[← Kembali ke Advanced](index.md)

`[*c]T` adalah tipe pointer khusus untuk interoperability dengan C, terutama tipe yang dihasilkan dari translasi header C. Language Reference menjelaskan bahwa tipe ini sengaja lebih longgar karena deklarasi C tidak selalu menyatakan apakah pointer menunjuk satu item atau array.

## Karakteristik

- Dapat merepresentasikan alamat nol.
- Mendukung sintaks yang dimiliki single-item dan many-item pointer.
- Dapat dikoersi ke beberapa tipe pointer lain sesuai aturan coercion Zig.
- Dapat berinteraksi dengan integer pada konteks yang diizinkan.
- Tidak mendukung seluruh atribut pointer khusus Zig, misalnya alignment.

## Contoh deklarasi FFI

```c
extern "c" fn consume(data: [*c]const u8) void;
```

Tanda tangan fungsi harus mengikuti header dan ABI C yang sebenarnya. Jangan mengarang tipe pointer berdasarkan perkiraan.

## Memeriksa nilai null

C API sering menggunakan pointer null sebagai penanda tidak adanya data. Ketika bekerja dengan hasil C pointer, periksa kontraknya dan lakukan konversi ke tipe Zig yang lebih ketat sebelum menggunakannya.

```c
fn use_c_pointer(pointer: [*c]const u8) void {
    if (pointer == null) return;
    // Setelah pemeriksaan, lakukan konversi yang sesuai dengan kontrak API.
}
```

## Mengakses struct C

Untuk C pointer yang menunjuk satu struct, akses field dilakukan melalui dereference:

```c
const x = pointer_to_struct.*.field;
```

Untuk pointer yang menunjuk array struct, gunakan indexing:

```c
const x = pointer_to_struct_array[index].field;
```

## Jangan jadikan C pointer sebagai tipe default

Untuk kode Zig murni, pilih tipe yang lebih eksplisit:

- `*T` untuk satu item;
- `[*]T` untuk many-item pointer dengan panjang eksternal;
- `?*T` untuk pointer opsional;
- `[]T` untuk rentang dengan panjang.

`[*c]T` mengakomodasi ambiguitas C. Ia bukan pengganti universal untuk pointer Zig.
