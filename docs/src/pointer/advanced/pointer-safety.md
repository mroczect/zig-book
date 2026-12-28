# Pointer Safety

[← Kembali ke Advanced](index.md)

Pointer memberi akses langsung ke objek. Zig menyediakan safety checks pada beberapa operasi, tetapi tidak menggunakan borrow checker untuk membuktikan seluruh lifetime dan kepemilikan pointer. Programmer tetap bertanggung jawab menjaga kontrak memori.

## 1. Dangling pointer

Dangling pointer adalah pointer yang masih menyimpan alamat objek yang lifetime-nya sudah berakhir.

```c
// Pola yang salah secara konsep:
// fn invalid() *i32 {
//     var local: i32 = 5;
//     return &local;
// }
```

Jangan mengembalikan alamat variabel lokal yang storage-nya berakhir saat fungsi selesai. Kembalikan nilai, gunakan storage dengan lifetime yang lebih panjang, atau alokasikan objek dan dokumentasikan kepemilikannya.

## 2. Use-after-free

Pointer menjadi tidak valid setelah objek hasil alokasi dibebaskan.

```c
fn example(allocator: std.mem.Allocator) !void {
    const pointer = try allocator.create(i32);
    defer allocator.destroy(pointer);

    pointer.* = 42;
    // Jangan memakai pointer setelah destroy dijalankan.
}
```

`defer` memastikan cleanup dilakukan saat fungsi keluar. Jangan menyimpan alias pointer yang akan dipakai setelah objek dibebaskan.

## 3. Out-of-bounds

Many-item pointer tidak menyimpan panjang, sehingga `pointer[index]` memerlukan pengetahuan eksternal tentang batas alokasi.

```c
const data = [_]u8{ 1, 2, 3 };
const pointer: [*]const u8 = data[0..].ptr;
// pointer[10] berada di luar array dan tidak valid.
```

Gunakan slice apabila panjang tersedia.

## 4. Alignment salah

Pointer bertipe `*u32` menyatakan alignment yang dibutuhkan `u32`. Jangan membentuk pointer semacam itu dari alamat yang tidak memenuhi alignment.

Gunakan `*align(1) T` hanya ketika layout dan cara akses memang mengizinkan alignment 1.

## 5. Pointer dari integer sembarang

`@ptrFromInt` tidak memvalidasi bahwa alamat dipetakan atau milik program. Gunakan hanya untuk alamat yang ditentukan oleh kontrak sistem, driver, atau API low-level.

## 6. Mutasi storage immutable

`@constCast` tidak mengubah objek immutable menjadi mutable. Menulis ke storage yang benar-benar const dapat menyebabkan Illegal Behavior.

## 7. Sentinel tidak tersedia

Membentuk `[*:0]T` dari buffer yang tidak memiliki sentinel `0` melanggar kontrak tipe. Jangan menjalankan pencarian sentinel pada buffer tanpa jaminan terminator.

## 8. Alias dan mutasi

Dua pointer dapat merujuk objek yang sama. Perubahan melalui satu alias dapat memengaruhi pembacaan melalui alias lain. Desain API perlu menyatakan siapa yang boleh memutasi objek dan kapan.

## Checklist sebelum dereference

1. Apakah pointer berasal dari objek yang masih hidup?
2. Apakah alamatnya valid untuk target dan address space?
3. Apakah alignment sesuai dengan tipe?
4. Apakah indeks berada dalam batas alokasi?
5. Apakah mutabilitas pointer sesuai dengan storage?
6. Apakah sentinel dan panjang yang dijanjikan benar-benar tersedia?
7. Apakah objek sudah dibebaskan atau dipindahkan kepemilikannya?

## Prinsip utama

Gunakan slice ketika panjang diketahui, optional pointer ketika referensi mungkin tidak ada, dan allocator dengan aturan ownership yang jelas. Pointer mentah sebaiknya menjadi pilihan yang disengaja, bukan default.
