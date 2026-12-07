# `@floatCast`

[← Kembali ke Conversions](index.md)

`@floatCast` mengonversi nilai dari satu tipe floating-point ke tipe floating-point lain.

## Syntax

```zig
@floatCast(value)
```

Tipe tujuan diinferensikan dari konteks.

## Contoh f64 ke f32

```zig
const std = @import("std");

pub fn main() void {
    const wide: f64 = 3.141592653589793;
    const narrow: f32 = @floatCast(wide);

    std.debug.print("wide: {}\n", .{wide});
    std.debug.print("narrow: {}\n", .{narrow});
}
```

Konversi ke tipe yang lebih sempit dapat kehilangan precision karena tipe tujuan memiliki significand lebih kecil.

## Contoh f32 ke f64

```zig
const source: f32 = 1.25;
const destination: f64 = @floatCast(source);
```

Tipe tujuan memiliki precision lebih besar. Nilai sumber tetap merupakan nilai yang sebelumnya sudah direpresentasikan oleh `f32`.

## Konversi aman bukan berarti tanpa perubahan nilai

Zig Language Reference menyebut cast ini safe, tetapi nilai numerik dapat kehilangan precision.

Jangan menyamakan safe cast dengan jaminan bahwa digit desimal sumber akan tetap identik.

## Tipe tujuan harus jelas

```zig
const source: f64 = 12.5;
const target: f32 = @floatCast(source);
```

Anotasi `f32` memberi compiler tipe hasil yang diinginkan.

## Tips

- Gunakan `@floatCast` untuk konversi float-to-float.
- Periksa apakah tipe tujuan memiliki precision yang memadai.
- Jangan menggunakan `@bitCast` untuk konversi nilai numerik biasa.
- Uji nilai dekat batas dan nilai dengan banyak digit signifikan.
