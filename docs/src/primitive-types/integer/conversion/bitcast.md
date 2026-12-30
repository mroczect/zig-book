# `@bitCast`

[← Kembali ke Integer](../index.md)

`@bitCast` mengonversi nilai dari satu tipe ke tipe lain dengan menafsirkan ulang pola bitnya. Ini berbeda dari konversi numerik.

## Sintaks

```c
@bitCast(value)
```

Tipe tujuan diinferensikan dari konteks.

## Persyaratan ukuran

Ukuran sumber dan tujuan harus sama:

```c
@sizeOf(@TypeOf(value)) == @sizeOf(DestinationType)
```

`@bitCast` tidak boleh digunakan untuk mengubah integer menjadi pointer. Untuk pointer, ada builtin pointer khusus.

## Contoh signed ke unsigned

```c
const signed: i8 = -1;
const bits: u8 = @bitCast(signed);
```

Pola two's-complement `1111_1111` ditafsirkan sebagai `255` ketika dibaca sebagai `u8`.

## Contoh unsigned ke signed

```c
const bits: u8 = 0b1111_1111;
const signed: i8 = @bitCast(bits);
```

Pola bit yang sama ditafsirkan sebagai `-1` dalam `i8`.

## `@bitCast` bukan `@intCast`

| Builtin     | Yang dipertahankan                            |
| ----------- | --------------------------------------------- |
| `@intCast`  | Nilai numerik                                 |
| `@truncate` | Bit signifikan yang muat pada tipe tujuan     |
| `@bitCast`  | Pola bit dengan ukuran sumber dan tujuan sama |

## Kapan digunakan?

- membaca representasi integer signed/unsigned yang sama lebarnya;
- menginterpretasikan bit pattern;
- bekerja dengan data yang memiliki layout bit jelas;
- konversi antara tipe dengan representasi yang kompatibel dan ukuran sama.

## Peringatan

`@bitCast` tidak menjamin bahwa pola bit sembarang valid untuk semua tipe tujuan. Hindari menggunakannya pada tipe yang tidak memiliki layout bit yang terdefinisi. Periksa dokumentasi resmi untuk batasan tipe tujuan.
