---
title: Zig Book
desc: Dokumentasi Zig 0.16.0 dalam Bahasa Indonesia – ringkas, jelas, dan cepat dipahami
---

**Zig Book** adalah tempat belajar bahasa pemrograman Zig versi 0.16.0 dalam Bahasa Indonesia.  
Materi disusun dari dokumentasi resmi [ziglang.org](https://ziglang.org/documentation/0.16.0/), tetapi dirangkum dan dijelaskan ulang agar lebih mudah dipahami oleh pemula maupun yang sudah berpengalaman.

**Fokus pada kecepatan pemahaman** – Setiap topik dijelaskan dengan bahasa yang sederhana dan contoh langsung, tanpa bertele-tele.

**Tetap setia pada sumber resmi** – Semua konsep mengacu pada dokumentasi resmi Zig, tetapi disajikan dengan gaya yang lebih santai dan praktis.

---

## Mengapa Zig Book?

- **Bahasa Indonesia** – Tidak perlu berjuang dengan istilah teknis bahasa Inggris.
- **Ringkas dan padat** – Hanya materi penting yang kamu butuhkan untuk mulai menulis Zig.
- **Contoh nyata** – Setiap konsep disertai potongan kode yang bisa langsung dicoba.
- **Versi terbaru** – Selalu mengikuti Zig 0.16.0.

---

## Contoh singkat

```c
const std = @import("std");

pub fn main() !void {
    std.debug.print("Halo, Zig!\n", .{});
}
```

Simpan kode di atas sebagai `main.zig`, lalu jalankan:

```bash
zig run main.zig
```

Output:

```
Halo, Zig!
```

---

## Mulai belajar

- [Instalasi](installation.html) – Cara memasang Zig di sistemmu
- [Dasar-dasar](basics.html) – Variabel, tipe data, dan kontrol alur
- [Fungsi](functions.html) – Mendefinisikan dan memanggil fungsi
- [Struct & Enum](structs-enums.html) – Tipe data kustom
- [Memory & Pointer](memory.html) – Alokasi dan pointer dengan aman
- [Lebih lanjut](advanced.html) – Topik lanjutan seperti comptime dan error handling

> Halaman-halaman di atas sedang dalam pengembangan. Tetaplah pantau!

---

## Kontribusi

Zig Book adalah proyek terbuka. Jika kamu menemukan kesalahan atau ingin menambahkan materi, silakan kunjungi [repositori kami](https://github.com/username/zig-book).

Selamat belajar Zig! ⚡
