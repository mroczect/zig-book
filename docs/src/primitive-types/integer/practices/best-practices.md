# Integer Best Practices

[← Kembali ke Integer](../index.md)

Panduan praktis untuk memilih dan menggunakan integer di Zig.

## 1. Pilih tipe dari domain nilai

Tentukan nilai minimum dan maksimum sebelum memilih tipe.

Contoh:

- jumlah item yang tidak negatif: pertimbangkan unsigned;
- selisih yang bisa negatif: gunakan signed;
- ukuran atau indeks: gunakan `usize` ketika API memang mengharuskannya;
- format protokol tetap: gunakan fixed-width integer.

## 2. Jangan mengecilkan tipe hanya demi terlihat hemat

Tipe lebih kecil tidak selalu membuat program lebih cepat atau lebih hemat secara keseluruhan. Pertimbangkan layout, alignment, operasi, dan target.

## 3. Tulis tipe eksplisit untuk variabel runtime

```c
var attempts: u32 = 0;
var temperature_delta: i16 = -5;
```

Ini lebih jelas daripada membiarkan integer literal menjadi `comptime_int` pada mutable local variable.

## 4. Bedakan tiga kebijakan overflow

- operasi biasa: overflow adalah illegal behavior;
- wrapping: hasil melingkar sesuai lebar tipe;
- saturating: hasil dibatasi pada rentang tipe.

Jangan memilih salah satunya secara kebiasaan tanpa memikirkan makna data.

## 5. Gunakan cast yang sesuai

| Tujuan                                        | Gunakan                        |
| --------------------------------------------- | ------------------------------ |
| Coercion aman dan jelas                       | `@as` atau contextual coercion |
| Mengubah integer sambil mempertahankan nilai  | `@intCast`                     |
| Membuang bit signifikan                       | `@truncate`                    |
| Menafsirkan ulang pola bit dengan ukuran sama | `@bitCast`                     |

## 6. Validasi sebelum mempersempit nilai eksternal

Nilai dari file, jaringan, atau input pengguna dapat melebihi rentang tipe kecil. Validasi rentang sebelum `@intCast`.

## 7. Waspadai signed minimum

Nilai minimum signed tidak memiliki pasangan positif dengan lebar yang sama. Ini penting untuk negasi, `@abs`, pembagian dengan `-1`, dan operasi lain.

## 8. Gunakan unsigned untuk bit mask

Untuk flag dan bit mask, unsigned integer biasanya lebih mudah dipahami karena tidak membawa makna nilai negatif.

## 9. Jangan lupa lebar `usize` mengikuti target

Gunakan fixed-width integer jika ukuran adalah bagian dari format eksternal.

## 10. Uji batas, bukan hanya nilai normal

Untuk fungsi yang menerima integer, uji:

- minimum;
- maksimum;
- nol;
- satu;
- nilai tepat di sekitar batas;
- nilai negatif jika tipe signed;
- kasus overflow atau pembagian nol yang relevan.

## 11. Jangan bergantung pada illegal behavior

Ketika kode tidak memiliki runtime safety checks, operasi overflow biasa tetap tidak boleh dianggap menghasilkan pola wrap tertentu. Pakai operator wrapping jika itulah kontraknya.
