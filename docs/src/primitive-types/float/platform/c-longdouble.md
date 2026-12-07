# `c_longdouble`

[← Kembali ke Platform Types](index.md)

`c_longdouble` adalah tipe Zig yang cocok dengan C `long double` pada target C ABI.

## Mengapa berbeda?

Ukuran dan representasi `long double` ditentukan oleh platform dan ABI. Pada satu target, `long double` dapat menggunakan extended precision; pada target lain, representasinya dapat berbeda.

Karena itu, jangan mengasumsikan:

```zig
c_longdouble == f80
```

atau:

```zig
c_longdouble == f128
```

secara universal.

## Kapan digunakan?

Gunakan `c_longdouble` ketika berinteraksi dengan deklarasi C yang memakai `long double`, misalnya melalui C interoperability.

Untuk kode Zig biasa, pilih `f32`, `f64`, `f80`, atau `f128` berdasarkan kebutuhan numerik dan dukungan target.

## Praktik

- Ikuti tipe yang dinyatakan API C.
- Periksa ABI target yang benar-benar dipakai.
- Hindari mengganti tipe C ABI dengan tipe float lain tanpa memverifikasi kompatibilitas.
- Jangan hard-code ukuran `c_longdouble` lintas platform.

Lihat [Primitive Types](https://ziglang.org/documentation/master/#Primitive-Types).
