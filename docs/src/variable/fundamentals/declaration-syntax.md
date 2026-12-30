# Variable Declaration Syntax

Deklarasi variabel lokal Zig menggunakan `const` atau `var`.

## Bentuk umum

```c
const name: Type = initializer;
var name: Type = initializer;
```

Anotasi tipe dapat dihilangkan ketika tipe bisa diinferensikan dari initializer:

```c
const answer = 42;
var counter: u32 = 0;
```

Perhatikan bahwa contoh kedua tetap mencantumkan tipe secara eksplisit. Ini penting karena mutable local variable memerlukan tipe runtime yang diketahui.

## Bagian-bagian deklarasi

```c
var temperature: f32 = 24.5;
temperature += 0.5;
```

| Bagian        | Makna                  |
| ------------- | ---------------------- |
| `var`         | Binding dapat dimutasi |
| `temperature` | Identifier             |
| `: f32`       | Anotasi tipe           |
| `=`           | Operator inisialisasi  |
| `24.5`        | Initializer            |
| `;`           | Akhir deklarasi        |

## Tipe eksplisit

```c
const count: usize = 12;
const enabled: bool = true;
const ratio: f64 = 0.75;
```

Tipe eksplisit berguna untuk menjelaskan maksud program, menetapkan lebar integer, atau menghindari ambiguitas tipe.

## Tipe diinferensikan

```c
const count = @as(u32, 12);
const enabled = true;
const ratio = @as(f64, 0.75);
```

Compiler menentukan tipe berdasarkan ekspresi initializer atau konteks hasil.

## Deklarasi harus memiliki initializer

Local variable tidak boleh dideklarasikan tanpa initializer seperti ini:

```c
// Tidak valid sebagai deklarasi local variable Zig.
var count: u32;
```

Gunakan nilai awal yang valid:

```c
var count: u32 = 0;
```

Atau, untuk kasus khusus ketika programmer akan menulis nilai sebelum membacanya, gunakan `undefined` dengan sangat hati-hati:

```c
var count: u32 = undefined;
count = 10;
```

Detail dan risiko `undefined` dijelaskan pada [Initialization](initialization.md).

## Top-level declaration berbeda dari local declaration

Deklarasi di dalam function disebut local variable. Deklarasi di file scope atau dalam container seperti `struct` termasuk namespace-level declaration. Aturan storage dan lifetime-nya berbeda; lihat [Namespace-level variables](../scope/namespace-level.md).
