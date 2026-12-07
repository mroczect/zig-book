# Infinity

[← Kembali ke Special Values](index.md)

Infinity adalah nilai floating-point khusus yang mewakili magnitudo tak terbatas, bukan angka finite terbesar.

Ada dua bentuk:

- positive infinity (`+Inf`);
- negative infinity (`-Inf`).

## Membuat infinity

Zig tidak menyediakan literal `inf` langsung. Gunakan standard library:

```zig
const std = @import("std");

pub fn main() void {
    const positive = std.math.inf(f32);
    const negative = -std.math.inf(f64);

    std.debug.print("positive: {}\n", .{positive});
    std.debug.print("negative: {}\n", .{negative});
}
```

## Infinity bukan nilai maksimum float

Nilai infinity berbeda dari bilangan finite terbesar yang dapat direpresentasikan oleh tipe.

Tipe float dapat memiliki nilai finite maksimum dan juga representasi infinity.

## Operasi dengan infinity

Dalam strict IEEE semantics, beberapa contoh perilaku:

- finite positive ditambah `+Inf` menghasilkan `+Inf`;
- `+Inf` ditambah `-Inf` menghasilkan NaN;
- nilai finite positif dibagi `+Inf` menghasilkan zero dengan sign yang sesuai;
- `Inf / Inf` menghasilkan NaN.

Detail hasil harus dipahami sesuai operasi dan floating-point mode.

## Pembagian dengan nol

Dalam strict floating-point mode, operasi float mengikuti strict IEEE compliance. Namun, Zig Language Reference mencatat pembagian nol pada float sebagai potensi Division by Zero dalam `.optimized` float mode.

Jangan menulis kode yang sengaja bergantung pada pembagian nol tanpa memahami mode dan kontrak algoritma.

## Tips

- Bedakan overflow finite dari nilai infinity.
- Validasi hasil jika aplikasi hanya menerima nilai finite.
- Jangan mengasumsikan infinity dapat dipakai sebagai batas biasa pada semua operasi.
- Perhatikan optimized mode.
