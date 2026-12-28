# Integer Overflow

[← Kembali ke Arithmetic](index.md)

Overflow terjadi ketika hasil operasi integer berada di luar rentang yang dapat direpresentasikan oleh tipe hasil.

## Rentang tipe

Contoh rentang:

- `u8`: 0 sampai 255;
- `i8`: -128 sampai 127;
- `u32`: 0 sampai 4.294.967.295.

Rentang tersebut menentukan apakah hasil operasi dapat disimpan.

## Operator biasa

Operasi integer biasa seperti `+`, `-`, `*`, dan negasi dapat menyebabkan Illegal Behavior jika hasil overflow. Build dengan runtime safety aktif dapat mendeteksi banyak kasus ini dan menghentikan program.

```c
const a: u8 = 250;
const b: u8 = 10;
// const invalid = a + b; // overflow
```

Jangan menganggap build ReleaseFast atau ReleaseSmall akan mengubah overflow menjadi wrap-around yang dijamin. Jika wrap-around memang dibutuhkan, tulis operator wrapping secara eksplisit.

## Mendeteksi overflow dengan builtin

Zig menyediakan builtin checked arithmetic, misalnya:

- `@addWithOverflow`;
- `@subWithOverflow`;
- `@mulWithOverflow`;
- `@shlWithOverflow`.

Builtin tersebut mengembalikan tuple yang berisi hasil operasi dan bit penanda overflow.

```c
const a: u8 = 250;
const b: u8 = 10;
const result = @addWithOverflow(a, b);

const wrapped_value = result[0];
const overflow_bit = result[1];
const did_overflow = overflow_bit != 0;
```

Nama `wrapped_value` menekankan bahwa nilai hasil berada pada lebar tipe, sedangkan bit kedua memberitahukan apakah hasil matematis overflow. Jangan mengabaikan flag jika keputusan program bergantung pada validitas hasil.

## Strategi menangani overflow

1. **Pilih tipe yang lebih lebar** jika rentang data memang lebih besar.
2. **Gunakan wrapping** jika aritmetika modular merupakan bagian algoritma.
3. **Gunakan saturating** jika kebijakan domain memang mengharuskan pembatasan.
4. **Gunakan checked arithmetic** jika overflow harus dideteksi dan ditangani.
5. **Validasi input** sebelum perhitungan jika nilainya berasal dari luar program.

## Float bukan integer

Float mengikuti aturan floating-point. Hasil operasi dapat menjadi infinity atau NaN dan tidak menggunakan aturan overflow integer yang sama.

## Kesimpulan

Overflow bukan sekadar masalah debug. Ia adalah bagian dari kontrak operasi numerik. Pilih perilaku yang dikehendaki dan nyatakan dalam kode.
