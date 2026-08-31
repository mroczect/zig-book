---
title: Zig Installation
desc: Cara Install Zig
zig-version: 0.16.0
---

# Cara Install Zig

> Sumber utama: [ziglang.org/download/](https://ziglang.org/download/) dan dokumentasi resmi Zig.

Zig didistribusikan sebagai arsip mandiri yang bisa diletakkan di mana saja. Kamu bisa memiliki beberapa versi Zig sekaligus tanpa konflik. Berikut panduan lengkap untuk memasang Zig di sistem kamu.

---

## Memilih Versi: Tagged Release atau Development Build?

- **Tagged release** (misal 0.16.0) cocok untuk kebanyakan proyek karena lebih stabil dan memiliki fitur yang jelas.
- **Development build** (master) berisi perubahan terbaru, cocok untuk kamu yang ingin mencoba fitur eksperimental atau ikut menguji Zig.

Untuk pemula, **gunakan versi tagged release** (0.16.0).

---

## Instalasi Langsung (Direct Download)

Cara paling mudah: unduh arsip Zig untuk platformmu, ekstrak, lalu tambahkan ke `PATH`.

### Tabel Unduhan Zig 0.16.0 (Disarankan)

| Platform       | Tarball                                                                                                | SHA256                                                             | Ukuran     |
| -------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ | ---------- |
| x86_64-linux   | [zig-x86_64-linux-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-x86_64-linux-0.16.0.tar.xz)   | `70e49664a74374b48b51e6f3fdfbf437f6395d42509050588bd49abe52ba3d00` | 55,478,392 |
| aarch64-linux  | [zig-aarch64-linux-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-aarch64-linux-0.16.0.tar.xz) | `ea4b09bfb22ec6f6c6ceac57ab63efb6b46e17ab08d21f69f3a48b38e1534f17` | 51,211,944 |
| x86_64-windows | [zig-x86_64-windows-0.16.0.zip](https://ziglang.org/download/0.16.0/zig-x86_64-windows-0.16.0.zip)     | `68659eb5f1e4eb1437a722f1dd889c5a322c9954607f5edcf337bc3684a75a7e` | 97,217,739 |
| aarch64-macos  | [zig-aarch64-macos-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-aarch64-macos-0.16.0.tar.xz) | `b23d70deaa879b5c2d486ed3316f7eaa53e84acf6fc9cc747de152450d401489` | 52,238,004 |
| x86_64-macos   | [zig-x86_64-macos-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-x86_64-macos-0.16.0.tar.xz)   | `0387557ed1877bc6a2e1802c8391953baddba76081876301c522f52977b52ba7` | 57,396,836 |

> Untuk platform lain (FreeBSD, NetBSD, OpenBSD, Windows ARM, dll.), kunjungi [ziglang.org/download/](https://ziglang.org/download/). Kamu juga bisa melihat daftar lengkap dalam format JSON di [ziglang.org/download/index.json](https://ziglang.org/download/index.json).

---

## Mengatur PATH

Setelah mengekstrak, tambahkan direktori yang berisi `zig` (atau `zig.exe`) ke variabel `PATH` agar bisa dipanggil dari mana saja.

### Windows

Buka PowerShell. Pilih salah satu perintah berikut (ganti `C:\your-path\zig-windows-x86_64-your-version` dengan lokasi ekstrak Zig-mu).

**System-wide (jalankan sebagai Administrator):**

```powershell
[Environment]::SetEnvironmentVariable(
   "Path",
   [Environment]::GetEnvironmentVariable("Path", "Machine") + ";C:\your-path\zig-windows-x86_64-your-version",
   "Machine"
)
```

**User level:**

```powershell
[Environment]::SetEnvironmentVariable(
   "Path",
   [Environment]::GetEnvironmentVariable("Path", "User") + ";C:\your-path\zig-windows-x86_64-your-version",
   "User"
)
```

Setelah itu, restart PowerShell.

### Linux, macOS, BSD

Tambahkan baris berikut ke file startup shell kamu (`.profile`, `.zshrc`, `.bashrc`, dll.):

```sh
export PATH=$PATH:~/path/to/zig
```

Ganti `~/path/to/zig` dengan lokasi folder yang berisi binary `zig`. Setelah itu, jalankan:

```sh
source ~/.profile
```

atau restart terminal.

---

## Menggunakan Package Manager

### Windows

- **WinGet**
  ```powershell
  winget install -e --id zig.zig
  ```
- **Chocolatey**
  ```powershell
  choco install zig
  ```
- **Scoop**
  ```powershell
  scoop install zig
  ```
  Untuk versi development terbaru:
  ```powershell
  scoop bucket add versions
  scoop install versions/zig-dev
  ```

### macOS

- **Homebrew**
  ```sh
  brew install zig
  ```
- **MacPorts**
  ```sh
  sudo port install zig
  ```

### Linux

Zig tersedia di banyak package manager Linux. Gunakan package manager distribusimu, misalnya:

```sh
# Debian/Ubuntu
sudo apt install zig

# Fedora
sudo dnf install zig

# Arch Linux
sudo pacman -S zig
```

Namun versi di repositori mungkin tertinggal. Untuk versi terbaru, disarankan menggunakan direct download.

---

## Building from Source (Ringkasan)

Jika kamu ingin membangun Zig dari sumber, ikuti petunjuk di [README.md](https://github.com/ziglang/zig#building-from-source) di repositori resmi. Secara umum kamu membutuhkan:

- CMake ≥ 3.15
- LLVM, Clang, LLD dev libraries (versi 22.x)
- Atau bisa juga tanpa LLVM dengan `cc -o bootstrap bootstrap.c && ./bootstrap`

> Untuk pengguna biasa, tidak perlu membangun dari sumber. Gunakan rilis biner.

---

## Tools yang Direkomendasikan

- **Syntax Highlighting**: Sebagian besar editor sudah mendukung Zig. Untuk integrasi lebih dalam, gunakan [zls](https://github.com/zigtools/zls) (Zig Language Server).
- **Editor**: VS Code, Vim, Neovim, Emacs, Sublime, dll. Cari plugin Zig untuk editor favoritmu.

---

## Menjalankan Hello World

Setelah instalasi berhasil, mari kita tes dengan membuat program pertama.

```sh
mkdir hello-world
cd hello-world
zig init
```

Perintah `zig init` akan menghasilkan struktur proyek:

```
info: created build.zig
info: created build.zig.zon
info: created src/main.zig
info: created src/root.zig
info: see `zig build --help` for a menu of options
```

Jalankan program:

```sh
zig build run
```

Kamu akan melihat output:

```
All your codebase are belong to us.
Run `zig build test` to run the tests.
```

Selamat! Zig sudah terpasang dan berfungsi.

---

## Langkah Selanjutnya

- Baca [Dokumentasi Resmi](https://ziglang.org/documentation/0.16.0/) untuk referensi bahasa.
- Pelajari dasar‑dasar Zig di bab berikutnya.
- Bergabung dengan komunitas Zig jika butuh bantuan.
