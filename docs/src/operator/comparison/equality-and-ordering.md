# Equality dan Ordering

[← Kembali ke Comparison](index.md)

Operator perbandingan menghasilkan nilai `bool`. Pilih operator berdasarkan jenis data dan hubungan yang benar-benar didefinisikan untuk tipe tersebut.

## Operator equality

| Operator | Makna             |
| -------- | ----------------- |
| `==`     | Sama dengan       |
| `!=`     | Tidak sama dengan |

Contoh:

```c
const a: i32 = 10;
const b: i32 = 20;

const equal = a == b;        // false
const different = a != b;    // true
```

Equality juga tersedia untuk boolean dan beberapa tipe bahasa lainnya sesuai aturan Zig.

## Operator ordering

| Operator | Makna                 |
| -------- | --------------------- |
| `<`      | Lebih kecil           |
| `>`      | Lebih besar           |
| `<=`     | Lebih kecil atau sama |
| `>=`     | Lebih besar atau sama |

Ordering digunakan pada integer dan float.

```c
const low: i32 = 10;
const high: i32 = 20;

const before = low < high;
const at_least = high >= low;
```

## Boolean

Boolean mendukung equality dan inequality:

```c
const enabled = true;
const same = enabled == true;
const different = enabled != false;
```

Jangan menganggap `false < true` sebagai urutan yang didukung. Operator ordering tidak didefinisikan untuk scalar `bool`.

## Float dan presisi

Perhitungan float dapat menghasilkan representasi yang tidak persis sama dengan nilai desimal yang ditulis. Jangan mengandalkan equality langsung untuk hasil perhitungan ketika toleransi numerik lebih tepat.

```c
const a: f64 = 0.1 + 0.2;
const b: f64 = 0.3;
const exactly_equal = a == b;
```

Untuk kebutuhan numerik, bandingkan selisih absolut terhadap toleransi yang dipilih berdasarkan skala dan sifat masalah.

NaN memiliki aturan khusus: perbandingan equality terhadap NaN menghasilkan false, termasuk ketika kedua operand adalah NaN.

## Optional dan `null`

Optional dapat diperiksa terhadap `null`:

```c
const maybe_value: ?i32 = null;
const missing = maybe_value == null;
const available = maybe_value != null;
```

Setelah pemeriksaan, unwrap dengan `if`, `orelse`, atau `.?` sesuai kebutuhan.

## Pointer

Jangan menggunakan `<`, `>`, `<=`, atau `>=` untuk membuat urutan umum antar-pointer. Untuk memeriksa optional pointer, bandingkan dengan `null`. Untuk kebutuhan inspeksi alamat low-level, `@intFromPtr` mengubah pointer menjadi `usize`, tetapi urutan numerik alamat tidak membuktikan hubungan semantik atau validitas objek.

## Perbandingan tidak dapat dirantai

Jangan menulis bentuk seperti `a < b < c` dengan asumsi setara matematika. Tulis kondisi secara eksplisit:

```c
if (a < b and b < c) {
    // a lebih kecil dari b dan b lebih kecil dari c.
}
```

## Ringkasan

- `==` dan `!=` untuk equality tipe yang mendukungnya.
- Ordering digunakan pada integer dan float.
- `bool` tidak mempunyai ordering scalar.
- Float memerlukan perhatian khusus terhadap presisi dan NaN.
- Optional diperiksa terhadap `null` sebelum payload digunakan.
- Pointer tidak memiliki ordering umum seperti integer.
