# Short-Circuit Evaluation

[← Kembali ke Logical](index.md)

`and` dan `or` menggunakan short-circuit evaluation. Operand kanan hanya dievaluasi ketika hasil belum dapat ditentukan dari operand kiri.

## `and`

Jika operand kiri false, hasil pasti false. Operand kanan tidak dievaluasi.

```c
fn check_resource() bool {
    // Misalnya melakukan pemeriksaan tambahan.
    return true;
}

const result = false and check_resource();
// check_resource tidak dipanggil.
```

## `or`

Jika operand kiri true, hasil pasti true. Operand kanan tidak dievaluasi.

```c
fn fallback_available() bool {
    return true;
}

const result = true or fallback_available();
// fallback_available tidak dipanggil.
```

## Guard optional

Short-circuit dapat menjaga agar unwrap hanya dilakukan setelah pemeriksaan non-null:

```c
const maybe_value: ?i32 = 10;

if (maybe_value != null and maybe_value.? > 0) {
    // Payload tersedia dan nilainya positif.
}
```

Jika optional null, operand kanan tidak dievaluasi.

## Guard denominator

```c
const denominator: i32 = 0;
const valid = denominator != 0 and 100 / denominator > 1;
```

Operand kanan tidak dijalankan ketika denominator nol. Untuk pembagian integer bertanda runtime, gunakan builtin seperti `@divTrunc` setelah pemeriksaan.

## Jangan menyembunyikan efek samping

Short-circuit adalah jaminan evaluasi bahasa, tetapi hindari menaruh perubahan state yang penting di operand kanan. Kondisi menjadi sulit dibaca dan perilaku mudah berubah ketika logika diperbaiki.

Gunakan short-circuit terutama untuk menyusun guard yang jelas.

## Vector boolean

`and` dan `or` scalar tidak digunakan pada vector bool. Operator tersebut berhubungan dengan control flow, sedangkan operasi vector dilakukan element-wise.
