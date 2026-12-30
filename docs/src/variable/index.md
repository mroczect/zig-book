# Variables di Zig

Variabel adalah salah satu fondasi paling awal yang perlu dipahami ketika mempelajari Zig. Hampir semua program menggunakan variabel untuk memberi nama pada nilai, menyimpan state, meneruskan data, dan mengatur bagaimana suatu nilai digunakan.

Zig menggunakan dua keyword utama untuk deklarasi variabel lokal: `const` dan `var`.

- `const` menyatakan binding yang nilainya tidak dapat diubah setelah inisialisasi.
- `var` menyatakan binding yang dapat dimutasi.

Perbedaan tersebut terlihat sederhana, tetapi Zig juga membedakan lokasi deklarasi, scope, lifetime, compile-time knowledge, dan storage duration. Dokumentasi ini membahas semua bagian itu secara bertahap.

> **Prinsip utama Zig:** gunakan `const` secara default. Ganti menjadi `var` hanya ketika binding memang perlu dimutasi.

## Peta materi

| Bagian                                     | Fokus                                                    |
| ------------------------------------------ | -------------------------------------------------------- |
| [Fundamentals](fundamentals/index.md)      | Bentuk deklarasi, nama, inisialisasi, dan inferensi tipe |
| [`const`](const/index.md)                  | Binding immutable dan compile-time-known values          |
| [`var`](var/index.md)                      | Binding mutable, assignment, dan inisialisasi            |
| [Scope dan lifetime](scope/index.md)       | Local, namespace-level, scope, dan masa hidup            |
| [Compile time](comptime/index.md)          | `comptime`, `comptime var`, dan evaluasi saat kompilasi  |
| [Thread-local](threadlocal/index.md)       | Variabel dengan instance terpisah per thread             |
| [Advanced declarations](advanced/index.md) | `extern`, `export`, dan destructuring                    |
| [Practices](practices/index.md)            | Pedoman dan kesalahan umum                               |
| [Examples](examples.md)                    | Contoh program lengkap                                   |
| [Exercises](exercises.md)                  | Latihan bertahap                                         |
| [References](references.md)                | Dokumentasi resmi dan bacaan lanjutan                    |

## Apa yang dimaksud dengan variabel?

Language Reference mendeskripsikan variabel sebagai satu unit penyimpanan memori (_a unit of memory storage_). Variabel memberikan identifier atau nama yang dapat digunakan untuk merujuk pada nilai tersebut.

Contoh:

```c
const std = @import("std");

pub fn main() void {
    const age: u8 = 19;

    std.debug.print("Age: {d}\n", .{age});
}
```

Pada contoh tersebut:

- `const` adalah keyword deklarasi.
- `age` adalah identifier atau nama variabel.
- `u8` adalah tipe data.
- `19` adalah nilai awal.
- `=` menginisialisasi variabel.
- `;` mengakhiri deklarasi.

## Dua bentuk deklarasi utama

### `const`

```c
const score: u32 = 100;
```

Binding `score` tidak dapat diberi nilai baru setelah deklarasi.

### `var`

```c
var score: u32 = 100;
score = 200;
```

Binding `score` dapat dimutasi setelah inisialisasi.

## `const` dan `var` bukan tipe data

`const` dan `var` bukan tipe seperti `u8`, `i32`, atau `bool`. Keduanya menentukan aturan binding variabel.

Contoh:

```c
const username: []const u8 = "neux";
var login_count: u32 = 0;
```

`[]const u8` adalah tipe slice read-only. `const` sebelum `username` adalah keyword deklarasi variabel. Dua penggunaan kata `const` itu berada pada konteks yang berbeda.

## Urutan belajar

Pelajari [syntax deklarasi](fundamentals/declaration-syntax.md), kemudian [perbedaan `const` dan `var`](fundamentals/const-vs-var.md). Setelah itu, lanjutkan ke scope, lifetime, dan compile-time behavior. Jangan melompat langsung ke `threadlocal` atau `extern` sebelum paham deklarasi lokal.
