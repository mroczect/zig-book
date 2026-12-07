# Integer Bit Width

[← Kembali ke Integer](../index.md)

Bit width adalah jumlah bit yang digunakan untuk merepresentasikan nilai integer.

Contoh:

```zig
u8   // unsigned, 8 bit
u16  // unsigned, 16 bit
i32  // signed, 32 bit
i64  // signed, 64 bit
```

## Tipe integer dengan lebar arbitrer

Zig mendukung integer dengan lebar bit yang ditentukan programmer, bukan hanya kelipatan 8 atau ukuran 8/16/32/64/128 bit.

Contoh:

```zig
const a: u7 = 100;
const b: i7 = -50;
const c: u24 = 0xAB_CDEF;
const d: i13 = -2_000;
```

Pola `uN` dan `iN` dapat digunakan dengan lebar bit yang didukung. Batas maksimum bit width integer yang dinyatakan dalam Language Reference Master adalah `65535` bit.

## Membuat tipe integer secara metaprogramming

Builtin `@Int` membangun tipe integer berdasarkan signedness dan bit width.

```zig
const SmallUnsigned = @Int(.unsigned, 7);
const SmallSigned = @Int(.signed, 13);

const a: SmallUnsigned = 100;
const b: SmallSigned = -2_000;
```

Gunakan pendekatan ini ketika lebar integer merupakan parameter compile-time.

## Bit width bukan selalu ukuran byte di memori

Bedakan dua builtin:

```zig
@bitSizeOf(T)
@sizeOf(T)
```

- `@bitSizeOf(T)` mengembalikan jumlah bit yang dibutuhkan tipe dalam konteks bit-level seperti bitpacked layout.
- `@sizeOf(T)` mengembalikan ukuran tipe dalam byte untuk target saat ini.

Contoh yang dijelaskan Zig Language Reference Master:

```zig
const logical_bits = @bitSizeOf(u24); // 24
const storage_bytes = @sizeOf(u24);   // 4
```

Jadi, `u24` memiliki 24 bit nilai, sementara `@sizeOf(u24)` adalah 4 byte pada representasi penyimpanan yang dijelaskan dokumentasi. Jangan mengasumsikan setiap integer non-byte-aligned akan menempati persis `N / 8` byte.

## Kapan menggunakan integer non-standar?

Integer seperti `u3`, `u7`, atau `u24` berguna ketika:

- bekerja dengan protokol atau format file;
- merepresentasikan field dengan lebar bit tertentu;
- membuat bit mask atau register;
- mengolah data terkompresi;
- mendeskripsikan layout bitpacked.

Untuk variabel aplikasi umum, tipe konvensional seperti `u8`, `u16`, `u32`, dan `u64` biasanya lebih mudah dibaca.

## Tips

- Pilih lebar berdasarkan rentang nilai yang dibutuhkan, bukan sekadar mengejar ukuran sekecil mungkin.
- Perhatikan biaya konversi antara tipe dengan lebar berbeda.
- Jangan menyamakan logical bit width dengan storage size.
- Gunakan `@bitSizeOf` dan `@sizeOf` ketika ukuran benar-benar penting.
