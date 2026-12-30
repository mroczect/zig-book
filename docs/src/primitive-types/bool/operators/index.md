# Boolean Operators

Zig menyediakan operator logika yang bekerja pada nilai `bool`.

| Operator  | Nama       | Makna                                    |
| --------- | ---------- | ---------------------------------------- |
| `!a`      | NOT        | Membalik nilai boolean                   |
| `a and b` | AND        | Benar jika kedua operand benar           |
| `a or b`  | OR         | Benar jika setidaknya satu operand benar |
| `a == b`  | Equality   | Benar jika dua nilai sama                |
| `a != b`  | Inequality | Benar jika dua nilai berbeda             |

## Daftar Materi

- [Logical NOT](logical-not.md)
- [Logical AND](logical-and.md)
- [Logical OR](logical-or.md)
- [Short-circuit Evaluation](short-circuit.md)
- [Boolean Equality](equality.md)

> **Penting:** operator logika Zig menggunakan keyword `and` dan `or`, bukan `&&` dan `||` seperti di beberapa bahasa lain.
