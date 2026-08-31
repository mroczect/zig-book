---
title: Comments
desc: Memahami komentar di Zig
zig-version: 0.16.0
---

# Comments di Zig

Di Zig, komentar adalah bagian kode yang diabaikan oleh compiler. Zig menyediakan tiga jenis komentar: **komentar baris**, **doc comment**, dan **doc comment dalam (inner doc comment)**.

---

## 1. Komentar Biasa (`//`)

Komentar ini digunakan untuk catatan pribadi atau menonaktifkan sementara sebagian kode. Kompiler akan mengabaikan semua teks setelah `//` hingga akhir baris.

```zig
// Ini komentar satu baris
var a: u8 = 1; // bisa juga di akhir baris kode
// a = 2; // baris ini tidak dieksekusi
```

---

## 2. Doc Comment (`///`)

Doc comment digunakan untuk menulis dokumentasi yang nantinya bisa dihasilkan menjadi HTML oleh Zig. Biasanya diletakkan tepat sebelum deklarasi (struct, fungsi, variabel, dll.).

```zig
/// Struktur untuk menyimpan timestamp dengan presisi nanodetik.
const Timestamp = struct {
    /// Detik sejak Unix epoch.
    seconds: i64,
    /// Nanodetik setelah detik.
    nanos: u32,

    /// Mengembalikan `Timestamp` yang merepresentasikan Unix epoch
    /// (1 Januari 1970 00:00:00 UTC).
    pub fn unixEpoch() Timestamp {
        return Timestamp{
            .seconds = 0,
            .nanos = 0,
        };
    }
};
```

---

## 3. Doc Comment Dalam (`//!`)

Jenis ini jarang digunakan, tetapi berguna untuk memberikan dokumentasi pada level file atau container (misalnya modul). Biasanya diletakkan di bagian atas file.

```zig
//! Modul ini berisi utilitas untuk pengolahan waktu.

const std = @import("std");
// ...
```

---

## Kesimpulan

- Gunakan `//` untuk catatan internal atau menonaktifkan kode.
- Gunakan `///` untuk dokumentasi publik yang akan muncul di dokumen otomatis.
- Gunakan `//!` untuk dokumentasi level file/modul.

Dengan memahami perbedaan ketiganya, kamu bisa menulis kode Zig yang lebih rapi dan mudah dipahami, baik oleh manusia maupun oleh alat dokumentasi.
