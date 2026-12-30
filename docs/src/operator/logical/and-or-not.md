# `and`, `or`, dan `!`

[← Kembali ke Logical](index.md)

Operator logika scalar Zig menggunakan keyword `and`, `or`, dan simbol `!`. Operand harus berupa boolean.

## `and`

Hasil `and` bernilai true hanya jika kedua operand bernilai true.

```c
const has_user = true;
const is_active = false;
const allowed = has_user and is_active; // false
```

## `or`

Hasil `or` bernilai true jika setidaknya satu operand bernilai true.

```c
const is_admin = false;
const owns_resource = true;
const allowed = is_admin or owns_resource; // true
```

## `!`

`!` membalik nilai boolean.

```c
const enabled = true;
const disabled = !enabled; // false
```

## Tidak ada implicit truthiness

Zig tidak memperlakukan angka, pointer, atau string sebagai boolean secara otomatis.

```c
const count: u32 = 5;

if (count != 0) {
    // Kondisi bertipe bool.
}
```

## Logical vs bitwise

| Operator         | Jenis       | Penggunaan     |
| ---------------- | ----------- | -------------- |
| `and`, `or`, `!` | Logika      | Boolean scalar |
| `&`, `           | `, `^`, `~` | Bitwise        | Integer |

Vektor boolean memiliki aturan operasi element-wise tersendiri. `and` dan `or` tidak digunakan pada vector bool karena keduanya mengatur control flow; gunakan operasi vector yang sesuai.

## Ringkasan

- `and`: kedua kondisi harus true.
- `or`: setidaknya satu kondisi true.
- `!`: membalik boolean.
- Operand harus boolean, bukan angka yang dianggap truthy.
