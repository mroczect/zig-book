# Wrapping Arithmetic

[← Kembali ke Arithmetic](index.md)

Wrapping arithmetic melakukan operasi integer dengan perilaku wrap-around dua komplemen. Jika hasil melewati rentang tipe, bit yang berada di luar lebar tipe dibuang sehingga nilai kembali dari ujung rentang.

## Operator wrapping

| Operator | Operasi              | Assignment |
| -------- | -------------------- | ---------- |
| `+%`     | Penjumlahan wrapping | `+%=`      |
| `-%`     | Pengurangan wrapping | `-%=`      |
| `*%`     | Perkalian wrapping   | `*%=`      |
| `-%x`    | Negasi wrapping      | N/A        |

## Penjumlahan unsigned

```c
const a: u8 = 250;
const b: u8 = 10;
const result = a +% b; // 4
```

Rentang `u8` adalah 0 sampai 255. Nilai 260 dibungkus menjadi 4.

## Pengurangan unsigned

```c
const result: u8 = 0 -% 1; // 255
```

## Operasi signed

```c
const a: i8 = 127;
const result = a +% 1; // -128
```

Representasi dua komplemen membuat nilai berputar dari maksimum positif ke minimum negatif.

## Negasi wrapping

```c
const minimum: i8 = -128;
const negated = -%minimum; // -128
```

Negasi biasa terhadap nilai minimum `i8` tidak dapat direpresentasikan. Bentuk wrapping menyatakan bahwa wrap-around memang diinginkan.

## Kapan wrapping tepat?

- hashing dan checksum;
- aritmetika modular;
- counter yang memang dirancang berputar;
- algoritma bit-level yang mensyaratkan overflow modular.

## Kapan harus dihindari?

Jangan gunakan wrapping secara otomatis untuk uang, jumlah item, ukuran buffer, panjang, atau indeks. Dalam konteks tersebut, wrap-around biasanya menyembunyikan bug dan dapat menghasilkan akses memori yang salah.

## Wrapping vs saturating

- Wrapping melanjutkan dari ujung rentang ke sisi lainnya.
- Saturating berhenti pada nilai maksimum atau minimum.

Lihat [Saturating arithmetic](saturating.md).
