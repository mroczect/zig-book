---
title: Hello World
desc: Program pertama untuk menampilkan teks ke terminal
zig-version: 0.16.0
---

# Hello World

Tujuan pertama kita sederhana: **menampilkan sesuatu ke terminal**. Dalam bab ini, kita akan menulis program Zig pertama yang mencetak teks `Hello World` ke layar.

Ada dua metode utama untuk melakukan ini, dan keduanya akan kita bahas dengan detail.

---

## Metode 1: Menggunakan `std.debug.print`

Ini adalah cara paling cepat untuk menampilkan data ke terminal. Cocok untuk belajar dan debugging karena langsung menggunakan mekanisme sederhana.

### Kode

```zig
const std = @import("std");

pub fn main() void {
    std.debug.print("{s}\n", .{"Hello World"});
}
```

Simpan kode di atas sebagai `main.zig`, lalu jalankan:

```sh
zig run main.zig
```

Output yang muncul:

```
Hello World
```

### Penjelasan Kode

Mari kita baca baris per baris.

#### 1. `const std = @import("std");`

Baris ini memuat pustaka standar Zig (`std`) dan memberinya nama lokal `std`.

- **`const`** – kata kunci untuk mendeklarasikan variabel yang nilainya tidak dapat diubah.
- **`std`** – nama variabel (alias) yang kita pilih.
- **`@import("std")`** – fungsi bawaan Zig untuk mengimpor modul. `"std"` adalah pustaka standar yang disediakan Zig.

Analoginya: bayangkan Zig memberi kita sebuah kotak ajaib berisi banyak alat. Kotak itu kita beri label `std`. Setiap kali kita butuh alat, kita tinggal buka kotak `std`.

#### 2. `pub fn main() void { ... }`

Ini adalah **fungsi utama** program.

- **`pub`** – membuat fungsi ini bisa dipanggil dari luar file (dalam hal ini oleh sistem operasi).
- **`fn main()`** – mendefinisikan fungsi bernama `main`. Ini adalah titik masuk program; Zig akan menjalankan kode di dalamnya pertama kali.
- **`void`** – tipe kembalian fungsi. `void` berarti fungsi tidak mengembalikan nilai apa pun. (Jika terjadi error, error tersebut tidak akan diteruskan ke pemanggil; program bisa berhenti diam-diam atau panic.)

#### 3. `std.debug.print("{s}\n", .{"Hello World"});`

Ini adalah pemanggilan untuk mencetak teks.

- **`std.debug.print`** – mengambil fungsi `print` dari modul `debug` di dalam pustaka standar. Fungsi ini sebenarnya menulis ke **stderr**, bukan stdout. Untuk belajar, ini tidak masalah; tetapi untuk aplikasi nyata, kita sebaiknya menggunakan metode kedua.
- **`"{s}\n"`** – format string. `{s}` adalah placeholder untuk string, dan `\n` adalah karakter baris baru.
- **`.{"Hello World"}`** – **tuple** yang berisi argumen yang akan dimasukkan ke placeholder. Di sini kita memasukkan string `"Hello World"`.

Jadi, `print` menerima dua parameter: format string dan tuple argumen. Kita harus memastikan jumlah placeholder sesuai dengan jumlah argumen.

Catatan: `print` juga memiliki varian tanpa placeholder:

```zig
std.debug.print("Hello World\n", .{});
```

Sama-sama mencetak `Hello World` diikuti baris baru.

---

## Metode 2: Menggunakan `std.Io.File.stdout` (stdout asli)

Metode ini lebih "benar" untuk program yang akan didistribusikan, karena menulis ke **stdout** (output standar) sesuai harapan terminal. Ini juga menggunakan antarmuka I/O yang lebih modern di Zig 0.16.0.

### Kode

```zig
const std = @import("std");

pub fn main(init: std.process.Init) !void {
    const stdout = std.Io.File.stdout();
    try stdout.writeStreamingAll(init.io, "Hello World\n");
}
```

Jalankan dengan `zig run main.zig`. Output:

```
Hello World
```

### Penjelasan Kode

Perbedaan utama dari Metode 1:

- **`pub fn main(init: std.process.Init) !void`**  
  Fungsi `main` sekarang menerima parameter `init` bertipe `std.process.Init`. Ini adalah struktur yang berisi berbagai API yang sudah diinisialisasi (seperti alokator, I/O, environment, dll.). Tanda `!void` berarti fungsi ini bisa mengembalikan error (`!` = error union).

- **`const stdout = std.Io.File.stdout();`**  
  Mendapatkan handle file untuk stdout. `stdout` adalah representasi dari output standar terminal.

- **`try stdout.writeStreamingAll(init.io, "Hello World\n");`**  
  Menulis string ke stdout menggunakan metode streaming. `try` digunakan untuk meneruskan error jika terjadi (misalnya gagal menulis). `init.io` adalah antarmuka I/O yang disediakan oleh sistem.

Metode ini lebih panjang tetapi lebih eksplisit dan aman. Untuk program nyata, gunakan cara ini.

---

## Ringkasan

| Metode | Fungsi yang dipakai                        | Output | Cocok untuk        |
| ------ | ------------------------------------------ | ------ | ------------------ |
| 1      | `std.debug.print`                          | stderr | Debugging, belajar |
| 2      | `std.Io.File.stdout` + `writeStreamingAll` | stdout | Aplikasi nyata     |

Untuk sementara, kita bisa terus memakai Metode 1 karena praktis. Namun, ada baiknya memahami Metode 2 sejak awal agar terbiasa dengan pola yang benar.
