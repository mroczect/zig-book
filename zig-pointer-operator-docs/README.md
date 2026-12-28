# Zig Pointer and Operator Chapters

Paket ini berisi dua chapter Markdown untuk mdBook, disusun mengikuti struktur yang diminta.

## Isi arsip

```text
docs/src/
├── pointer/
│   ├── index.md
│   ├── fundamentals/
│   ├── operations/
│   ├── advanced/
│   ├── practices/
│   ├── examples.md
│   ├── exercises.md
│   └── references.md
└── operator/
    ├── index.md
    ├── arithmetic/
    ├── comparison/
    ├── logical/
    ├── bitwise/
    ├── assignment/
    ├── special/
    ├── practices/
    ├── examples.md
    ├── exercises.md
    └── references.md
```

Total: **56 file Markdown**. File `SUMMARY.fragment.md` di root arsip berisi potongan daftar isi untuk digabungkan secara manual ke `docs/src/SUMMARY.md`.

## Cara menggunakan

1. Ekstrak isi ZIP ke root repository.
2. Pastikan direktori `docs/src/pointer/` dan `docs/src/operator/` berada pada lokasi yang benar.
3. Gabungkan isi `SUMMARY.fragment.md` ke `docs/src/SUMMARY.md` sesuai urutan chapter yang diinginkan.
4. Jalankan build mdBook dari direktori dokumentasi.

Paket ini tidak menimpa `book.toml`, `SUMMARY.md`, CSS, atau file chapter lain di repository.

## Catatan akurasi

Materi ditulis mengacu pada Zig Language Reference Master. Cabang Master berubah dari waktu ke waktu. Contoh belum dijalankan dengan compiler Zig di lingkungan pembuat arsip karena executable `zig` tidak tersedia di lingkungan tersebut. Verifikasi ulang dengan compiler yang dipakai proyek sebelum menggabungkan materi ke dokumentasi utama.
