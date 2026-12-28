# Perbandingan dan Identitas Pointer

[← Kembali ke Operations](index.md)

Jangan menerapkan aturan perbandingan integer secara otomatis pada pointer. Alamat adalah representasi lokasi memori, sedangkan hubungan logis antarobjek tidak selalu dapat disimpulkan dari angka alamatnya.

## Memeriksa optional pointer terhadap `null`

Perbandingan yang umum dan didukung secara eksplisit adalah pemeriksaan optional:

```c
const maybe_pointer: ?*u8 = null;
const is_missing = maybe_pointer == null;
const is_present = maybe_pointer != null;
```

Untuk mengakses child, unwrap terlebih dahulu.

## Operator ordering bukan untuk pointer

Operator `<`, `>`, `<=`, dan `>=` dalam tabel operator Zig ditujukan untuk integer dan float, bukan untuk menentukan urutan umum pointer.

Jangan menulis logika seperti “pointer A lebih kecil daripada pointer B berarti objek A berada sebelum objek B” sebagai asumsi umum bahasa. Urutan alamat lintas alokasi tidak memberikan urutan objek yang aman.

## Mengubah alamat menjadi integer

`@intFromPtr` menghasilkan integer `usize` dari nilai pointer. Operasi ini berguna untuk inspeksi low-level, debugging, atau interaksi dengan API yang memang bekerja dengan alamat numerik.

```c
var value: u32 = 123;
const pointer: *u32 = &value;
const address: usize = @intFromPtr(pointer);
```

Jangan menjadikan representasi integer sebagai pengganti kontrak pointer. Perbandingan numerik alamat tidak membuktikan lifetime, kepemilikan, alignment, atau validitas dereference.

## Selisih pointer

Untuk dua pointer yang menunjuk ke elemen dalam objek/rentang yang sama, pengurangan pointer dapat menyatakan jarak elemen:

```c
const items = [_]u8{ 1, 2, 3, 4 };
const start = &items[0];
const end = &items[3];
const distance = end - start;
```

Jangan menggunakan pengurangan pointer lintas alokasi yang tidak berhubungan.

## Praktik yang disarankan

- Gunakan `maybe == null` untuk menguji optional pointer.
- Gunakan slice untuk membandingkan rentang data secara semantik, bukan alamat mentah.
- Gunakan `@intFromPtr` hanya untuk kebutuhan low-level yang jelas.
- Jangan menyimpulkan bahwa dua pointer dapat didereference hanya karena nilai alamatnya tampak masuk akal.
