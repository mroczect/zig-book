# Boolean Equality dan Inequality

Boolean dapat dibandingkan menggunakan `==` dan `!=`.

| Ekspresi         | Hasil   |
| ---------------- | ------- |
| `true == true`   | `true`  |
| `true == false`  | `false` |
| `false != true`  | `true`  |
| `false != false` | `false` |

Contoh:

```c
const std = @import("std");

pub fn main() void {
    const expected = true;
    const actual = false;

    std.debug.print("Equal: {}\n", .{expected == actual});
    std.debug.print("Different: {}\n", .{expected != actual});
}
```

## Equality Bukan Logical AND

`a == b` memeriksa apakah dua nilai sama. `a and b` memeriksa apakah keduanya benar.

```c
const a = true;
const b = false;

const same = a == b; // false
const both_true = a and b; // false
```

Kedua hasil kebetulan sama pada pasangan ini, tetapi pertanyaan yang dijawab berbeda.

## Boolean Tidak Memiliki Urutan Numerik

Operator urutan seperti `<`, `>`, `<=`, dan `>=` tidak berlaku untuk `bool`.

Kode seperti ini tidak valid:

```c
const result = true > false;
```

Jika logika membutuhkan pilihan atau prioritas antarstatus, gunakan `if`, `switch`, atau `enum` sesuai masalahnya.
