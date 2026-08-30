# Zig Book

Dokumentasi Zig 0.16.0 dalam Bahasa Indonesia ringkas, jelas, dan mudah dipahami.

Dokumentasi ini dibuat sebagai catatan belajar pribadi dan dibagikan agar siapa punterutama generasi Zbisa memahami bahasa pemrograman Zig dengan lebih cepat tanpa harus bergelut dengan dokumentasi resmi berbahasa Inggris.

---

## Tujuan

1. **Sebagai Catatan Belajar**  
   Strategi terbaik belajar bahasa pemrograman adalah dengan menulis ulang apa yang telah dipahami ke dalam kode. Dokumentasi ini adalah wujud dari proses tersebut.

2. **Mudah Dipahami Semua Orang**  
   Ditulis oleh [Muhammad Riduwan Khafidi](https://mroczect.biz.id), dengan bahasa santai dan penjelasan yang membumi.

---

## Menjalankan Proyek

Proyek ini adalah **static site generator** yang dibangun dengan [librawssg](https://github.com/mroczect/librawssg) (Rust). Untuk membangun situs secara lokal:

### Prasyarat

- [Rust](https://rustup.rs/) (edisi 2024)

### Langkah

```sh
# Clone repositori
git clone https://github.com/mroczect/zig-book.git
cd zig-book

# Jalankan build
cargo run
```

Situs akan dihasilkan di folder `dist/`. Buka `dist/index.html` di browser untuk melihat hasilnya.

---

## Kontribusi

Kontribusi sangat diterima! Baik berupa perbaikan typo, penambahan materi, maupun saran.

1. Fork dan clone repo
2. Buat branch baru (`git checkout -b fitur-keren`)
3. Commit perubahan (`git commit -m 'Menambahkan fitur keren'`)
4. Push ke branch (`git push origin fitur-keren`)
5. Buat Pull Request

Atau kirim email ke [mroczect@proton.me](mailto:mroczect@proton.me) untuk diskusi lebih lanjut.

---

## Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE). Silakan gunakan, modifikasi, dan sebarkan sesuai ketentuan yang berlaku.
