# Float Literals

[← Kembali ke Fundamentals](index.md)

Float literal adalah nilai floating-point yang ditulis langsung dalam source code.

Di Zig, float literal memiliki tipe `comptime_float`.

## Decimal literals

```zig
const a = 123.0;
const b = 0.125;
const c = 123.0e+77;
const d = 123.0E-4;
```

Huruf `e` atau `E` digunakan untuk notasi eksponen desimal.

## Underscore sebagai pemisah digit

Underscore dapat digunakan di antara digit agar angka lebih mudah dibaca.

```zig
const speed = 299_792_458.000_000;
const nanosecond = 0.000_000_001;
const amount = 1_234.567_890;
```

Underscore tidak mengubah nilai.

## Float literal dan tipe tujuan

Float literal dapat dikoersi ke tipe floating-point yang diharapkan.

```zig
const small: f32 = 1.25;
const large: f64 = 1.25;
```

Dalam konteks compile-time, float literal juga dapat dikoersi ke integer jika tidak memiliki bagian pecahan dan nilainya muat.

```zig
const whole: u32 = 123.0;
```

Jangan menganggap aturan literal compile-time berlaku sama untuk nilai float runtime.

## Notasi eksponen

```zig
const distance: f64 = 1.496e11;
const tiny: f64 = 1.0e-9;
```

`1.496e11` berarti:

\[
1.496 \times 10^{11}
\]

## Float literal bukan runtime type

Contoh:

```zig
const value = 1.25;
```

Tipe literal tersebut adalah `comptime_float`, bukan otomatis `f64`.

Ketika nilai harus disimpan atau digunakan saat runtime, berikan konteks tipe konkret:

```zig
const value: f64 = 1.25;
```

Lihat [`comptime_float`](comptime-float.md).
