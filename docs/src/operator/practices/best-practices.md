# Best Practices Operator

[← Kembali ke Practices](index.md)

## 1. Pilih pembagian berdasarkan aturan pembulatan

- `/` mengikuti batasan operand integer Zig atau digunakan untuk float.
- `@divTrunc` membulatkan menuju nol.
- `@divFloor` membulatkan menuju negatif tak hingga.
- `@divCeil` membulatkan menuju positif tak hingga.
- `@divExact` mensyaratkan tidak ada remainder.

## 2. Bedakan `@rem` dan `@mod`

Untuk operand negatif, hasil keduanya dapat berbeda. Pilih sesuai definisi matematis yang dibutuhkan algoritma.

## 3. Nyatakan kebijakan overflow

Gunakan operator biasa untuk mendeteksi bug overflow ketika runtime safety aktif. Gunakan wrapping, saturating, atau checked arithmetic hanya jika perilakunya memang dikehendaki.

## 4. Gunakan short-circuit sebagai guard

```c
if (maybe_value != null and maybe_value.? > 0) {
    // Aman dari unwrap null pada operand kanan.
}
```

Buat guard mudah dibaca dan jangan menyembunyikan efek samping pada kondisi.

## 5. Pisahkan logical dan bitwise

Gunakan `and`, `or`, `!` untuk boolean scalar. Gunakan `&`, `|`, `^`, `~` untuk operasi bit.

## 6. Gunakan parentheses pada operasi bit

```c
const mask = (1 << 1) | (1 << 3) | (1 << 5);
```

Tanda kurung menghindari ambiguitas precedence ketika mencampur operator bitwise.

## 7. Validasi shift amount

Pastikan tipe shift amount sesuai lebar operand dan nilainya berada dalam rentang yang valid.

## 8. Perlakukan float dengan toleransi

Gunakan toleransi yang sesuai domain ketika membandingkan hasil perhitungan float. Tetapkan aturan khusus untuk NaN dan infinity jika nilai tersebut mungkin muncul.

## 9. Tangani error sesuai kontrak

Gunakan `try` untuk meneruskan error, `catch` untuk menanganinya, dan hindari `catch unreachable` kecuali error benar-benar mustahil.

## 10. Jangan mencampur optional dengan error union

`orelse` menangani null; `catch` menangani error. Pilih bentuk sesuai jenis hasil fungsi.

## 11. Gunakan tipe integer yang sesuai

Pilih lebar dan signedness berdasarkan rentang nilai yang diperlukan, bukan sekadar memilih tipe default.

## 12. Dokumentasikan aritmetika khusus

Jika algoritma menggunakan wrapping atau saturating, tulis alasan domainnya agar pembaca tidak mengira penggunaan tersebut sebagai kesalahan.
