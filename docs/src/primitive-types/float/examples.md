# Contoh Penerapan Floating-Point

[← Kembali ke Floating-Point](index.md)

Halaman ini menggabungkan konsep float dalam contoh program yang lebih utuh.

## 1. Menghitung rata-rata

```zig
const std = @import("std");

pub fn main() void {
    const total: f64 = 275.0;
    const count: f64 = 4.0;

    const average = total / count;

    std.debug.print("average: {}\n", .{average});
}
```

Jumlah item secara domain sebenarnya integer. Contoh ini mengubahnya ke float karena pembagian dapat menghasilkan pecahan. Untuk input runtime integer, gunakan `@floatFromInt` secara eksplisit.

## 2. Menghitung jarak dua titik satu dimensi

```zig
const std = @import("std");

pub fn main() void {
    const start: f64 = 12.5;
    const end: f64 = 28.75;

    const distance = @abs(end - start);

    std.debug.print("distance: {}\n", .{distance});
}
```

## 3. Menghitung panjang vektor 2D

Untuk titik `(x, y)`, panjang dari origin adalah:

\[
length = \sqrt{x^2 + y^2}
\]

```zig
const std = @import("std");

pub fn main() void {
    const x: f64 = 3.0;
    const y: f64 = 4.0;

    const length = @sqrt(x * x + y * y);

    std.debug.print("length: {}\n", .{length});
}
```

Hasilnya `5.0`.

## 4. Konversi integer ke float untuk rata-rata

```zig
const std = @import("std");

pub fn main() void {
    const sum: u64 = 1_000;
    const count: u32 = 3;

    const sum_float: f64 = @floatFromInt(sum);
    const count_float: f64 = @floatFromInt(count);

    const average = sum_float / count_float;

    std.debug.print("average: {}\n", .{average});
}
```

Perlu diingat, konversi integer besar ke float dapat kehilangan precision.

## 5. Perbandingan dengan tolerance

```zig
const std = @import("std");

fn approxEqual(a: f64, b: f64, tolerance: f64) bool {
    return @abs(a - b) <= tolerance;
}

pub fn main() void {
    const actual = 0.1 + 0.2;
    const expected: f64 = 0.3;

    const same_enough = approxEqual(actual, expected, 1.0e-12);

    std.debug.print("approximately equal: {}\n", .{same_enough});
}
```

Tolerance harus dipilih berdasarkan kebutuhan masalah, bukan disalin mentah dari contoh.

## 6. Memisahkan pembulatan dan formatting

```zig
const std = @import("std");

pub fn main() void {
    const price: f64 = 19.876;

    const rounded: f64 = @round(price * 100.0) / 100.0;

    std.debug.print("raw: {}\n", .{price});
    std.debug.print("rounded: {}\n", .{rounded});
}
```

Contoh ini memperlihatkan pembulatan ke dua digit setelah koma untuk demonstrasi. Untuk uang, representasi integer skala tetap biasanya lebih dapat diprediksi.
