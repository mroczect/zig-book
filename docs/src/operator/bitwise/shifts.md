# Shift Operators

[← Kembali ke Bitwise](index.md)

Shift memindahkan bit ke kiri atau kanan. Zig menyediakan left shift `<<`, right shift `>>`, saturating left shift `<<|`, dan builtin exact/overflow.

## Left shift `<<`

Left shift memindahkan bit ke kiri dan mengisi posisi bit rendah dengan nol.

```c
const value: u8 = 0b0000_0011;
const shifted = value << 2; // 0b0000_1100, yaitu 12
```

Untuk pergeseran kiri yang tidak overflow, hasilnya setara dengan perkalian pangkat dua.

## Right shift `>>`

```c
const value: u8 = 0b0000_1100;
const shifted = value >> 2; // 0b0000_0011
```

- Pada unsigned integer, shift kanan bersifat logical dan mengisi bit kiri dengan nol.
- Pada signed integer, shift kanan bersifat arithmetic dan mempertahankan sign bit.

## Tipe shift amount

Shift amount harus diketahui saat comptime atau memiliki tipe unsigned dengan jumlah bit `log2` dari lebar operand.

Contoh untuk `u8`:

```c
const value: u8 = 1;
const amount: u3 = 3;
const shifted = value << amount; // 8
```

`u3` dapat merepresentasikan nilai shift 0 sampai 7. Untuk `u32`, tipe shift amount runtime yang sesuai adalah `u5`.

## `@shlExact`

`@shlExact` melakukan left shift dengan syarat tidak ada bit 1 yang hilang keluar dari lebar tipe. Pelanggaran syarat adalah Illegal Behavior.

```c
const value: u8 = 1;
const amount: u3 = 3;
const shifted = @shlExact(value, amount); // 8
```

## `@shrExact`

`@shrExact` melakukan right shift dengan syarat tidak ada bit 1 yang digeser keluar. Gunakan ketika algoritma memang menjamin syarat tersebut.

## `@shlWithOverflow`

`@shlWithOverflow` mengembalikan hasil shift beserta bit penanda overflow. Periksa kedua bagian hasil ketika overflow harus ditangani.

## Saturating left shift `<<|`

```c
const value: u8 = 1;
const shifted = value <<| 8; // 255
```

Operator ini membatasi hasil sesuai aturan saturating shift Zig.

## Ringkasan

| Bentuk             | Makna                               |
| ------------------ | ----------------------------------- |
| `a << b`           | Left shift                          |
| `a >> b`           | Right shift                         |
| `a <<              | b`                                  | Saturating left shift |
| `@shlExact`        | Left shift tanpa bit 1 yang hilang  |
| `@shrExact`        | Right shift tanpa bit 1 yang hilang |
| `@shlWithOverflow` | Left shift dengan flag overflow     |

Selalu periksa tipe shift amount dan lebar operand. Shift yang salah bukan sekadar hasil yang tidak sesuai harapan; ia dapat melanggar aturan keselamatan bahasa.
