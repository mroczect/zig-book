# Best Practices Pointer

[← Kembali ke Practices](index.md)

## 1. Utamakan slice untuk rentang data

Slice membawa pointer dan panjang. Jika panjang buffer diketahui, gunakan `[]T` atau `[]const T` daripada `[*]T`.

```c
fn sum(values: []const i32) i32 {
    var total: i32 = 0;
    for (values) |value| total += value;
    return total;
}
```

## 2. Gunakan pointer sesuai kebutuhan mutasi

Gunakan `*const T` untuk membaca satu objek dan `*T` ketika fungsi memang perlu memodifikasi objek.

## 3. Nyatakan ketiadaan dengan optional

Gunakan `?*T` ketika referensi boleh tidak ada. Jangan menyamarkan null sebagai alamat integer atau pointer biasa.

## 4. Jaga lifetime objek

Jangan mengembalikan pointer ke stack-local yang lifetime-nya sudah berakhir. Pastikan pointer tidak digunakan setelah objek di-destroy atau allocator di-reset.

## 5. Dokumentasikan kontrak many-item pointer

Jika API menerima `[*]T`, dokumentasikan setidaknya:

- panjang buffer;
- siapa yang memiliki buffer;
- apakah data boleh dimutasi;
- berapa lama pointer valid;
- apakah ada sentinel;
- alignment yang diperlukan.

## 6. Periksa alignment dan layout

Sebelum memakai `@ptrCast`, `@alignCast`, atau `@ptrFromInt`, pastikan ukuran, alignment, layout, endianness, dan lifetime sesuai.

## 7. Gunakan `volatile` hanya untuk akses volatile

Untuk MMIO, ikuti dokumentasi perangkat. Untuk komunikasi antar-thread, gunakan atomics atau primitive sinkronisasi, bukan `volatile`.

## 8. Buat ownership terlihat

Setiap alokasi perlu aturan pelepasan yang jelas. Gunakan `defer` untuk cleanup lokal ketika pola lifetime-nya sesuai.

```c
const buffer = try allocator.alloc(u8, 1024);
defer allocator.free(buffer);
```

## 9. Batasi penggunaan pointer bertingkat

Gunakan `**T` hanya bila API memang perlu mengubah slot pointer atau struktur data membutuhkannya.

## 10. Hindari cast untuk melewati desain tipe

`@ptrCast`, `@constCast`, dan `@alignCast` seharusnya menjelaskan asumsi low-level yang memang benar, bukan menutupi ketidakcocokan tipe.
