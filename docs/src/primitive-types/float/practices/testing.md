# Menguji Hasil Floating-Point

[← Kembali ke Practices](index.md)

Perbandingan float menggunakan `==` sering tidak tepat untuk hasil operasi yang mengalami rounding.

Untuk nilai hasil perhitungan, tentukan tolerance.

## Absolute tolerance

Dua nilai dianggap cukup dekat jika:

\[
|actual - expected| \leq tolerance
\]

Contoh:

```zig
const std = @import("std");

pub fn main() void {
    const actual: f64 = 0.1 + 0.2;
    const expected: f64 = 0.3;
    const tolerance: f64 = 1.0e-12;

    const close_enough = @abs(actual - expected) <= tolerance;

    std.debug.print("close: {}\n", .{close_enough});
}
```

Nilai tolerance harus dipilih berdasarkan skala dan kebutuhan aplikasi. `1.0e-12` bukan angka ajaib untuk semua program.

## Relative tolerance

Untuk nilai dengan magnitudo besar, relative tolerance sering lebih masuk akal:

\[
|a-b| \leq r \times \max(|a|, |b|)
\]

Relative tolerance perlu dikombinasikan dengan absolute tolerance untuk nilai dekat nol.

## Gabungan absolute dan relative tolerance

Kriteria umum:

\[
|a-b| \leq \max(absTol,\ relTol \times \max(|a|, |b|))
\]

Contoh:

```zig
fn approxEqual(a: f64, b: f64, abs_tol: f64, rel_tol: f64) bool {
    const difference = @abs(a - b);
    const scale = @max(@abs(a), @abs(b));
    const tolerance = @max(abs_tol, rel_tol * scale);

    return difference <= tolerance;
}
```

Fungsi contoh ini mengasumsikan input finite dan bukan NaN. Tentukan penanganan special values secara eksplisit jika fungsi dipakai sebagai helper umum.

## Test Zig

```zig
const std = @import("std");

test "floating point result is close" {
    const actual: f64 = 0.1 + 0.2;
    const expected: f64 = 0.3;
    const tolerance: f64 = 1.0e-12;

    try std.testing.expect(@abs(actual - expected) <= tolerance);
}
```

Jalankan:

```sh
zig test float_test.zig
```

## Kapan equality langsung boleh?

Equality langsung dapat tepat ketika:

- nilai memang eksak dan representable;
- kedua sisi berasal dari nilai yang sama;
- algoritma sengaja menguji sentinel seperti `+0.0`;
- kontrak program memang mengharuskan bit/nilai yang identik.

Jangan menggunakan tolerance secara membabi buta. Tolerance yang terlalu longgar dapat menyembunyikan bug.
