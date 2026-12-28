# Variables dan `comptime`

Zig membedakan nilai yang diketahui pada compile time dan nilai yang baru diketahui saat runtime. Variabel dapat terlibat dalam kedua konteks tersebut.

## Materi

- [Compile-time knowledge](comptime-known.md)
- [`comptime var`](comptime-variables.md)
- [Variabel di dalam comptime blocks](comptime-blocks.md)
- [Perbandingan `const`, `var`, dan `comptime`](comparison.md)

## Konsep utama

- `const` tidak otomatis berarti semua nilai runtime dipaksa ke compile time.
- `comptime` menjamin evaluasi nilai/operasi pada compile time.
- `comptime var` boleh dimutasi, tetapi seluruh load dan store harus terjadi saat semantic analysis.
- Variabel yang dideklarasikan di dalam `comptime` expression secara implisit menjadi comptime variable.
