# Null dan Optional Pointer

[← Kembali ke Fundamentals](index.md)

Pointer Zig biasa seperti `*T` tidak dapat bernilai null. Jika sebuah referensi dapat tidak tersedia, nyatakan kemungkinan tersebut dengan optional pointer.

## `?*T`

```c
var maybe_value: ?*i32 = null;

var value: i32 = 10;
maybe_value = &value;
```

`?*i32` adalah optional yang payload-nya `*i32`. Nilainya dapat berupa pointer valid atau `null`.

## Unwrap dengan `if`

Cara yang paling jelas adalah memeriksa optional sebelum mengakses payload:

```c
if (maybe_value) |pointer| {
    pointer.* += 1;
} else {
    // Tidak ada pointer.
}
```

Di dalam cabang pertama, `pointer` sudah menjadi `*i32`, bukan `?*i32`.

## Unwrap dengan `orelse`

```c
const pointer = maybe_value orelse return;
pointer.* += 1;
```

Jika `maybe_value` null, ekspresi setelah `orelse` dijalankan. Ekspresi pengganti dapat berupa nilai default atau ekspresi bertipe `noreturn`, seperti `return`.

## Unwrap dengan `.?`

```c
const pointer = maybe_value.?;
```

`.?` mengambil payload. Jika nilai ternyata `null`, operasi tersebut setara dengan `orelse unreachable`, sehingga akan memicu safety failure ketika runtime safety aktif. Gunakan hanya ketika kontrak program memang menjamin non-null.

## Optional pointer dalam struktur data

```c
const Node = struct {
    value: i32,
    next: ?*Node,
};

var last = Node{ .value = 3, .next = null };
var first = Node{ .value = 1, .next = &last };
```

`next` dapat berisi pointer ke node berikutnya atau `null` untuk menandai akhir rantai.

## Representasi null

Menurut Language Reference Master, optional pointer dijamin memiliki ukuran yang sama dengan pointer biasa dan nilai `null` dijamin direpresentasikan oleh alamat `0`. Detail representasi ini tidak berarti semua integer nol boleh diperlakukan sebagai pointer valid.

## Optional pointer vs `allowzero`

- `?*T` berarti pointer mungkin tidak ada (`null`).
- `*allowzero T` mengizinkan alamat nol sebagai alamat pointer menurut kontrak khusus.

Keduanya memiliki makna berbeda. Untuk keadaan “tidak ada objek”, gunakan optional pointer.

## C pointer

`[*c]T` dapat memuat alamat nol sesuai aturan interoperabilitas C. Dalam kode Zig biasa, `?*T` lebih eksplisit dan lebih aman.

## Ringkasan

| Tipe    |       Boleh `null`? | Penggunaan                    |
| ------- | ------------------: | ----------------------------- |
| `*T`    |               Tidak | Pointer Zig ke satu item      |
| `?*T`   |                  Ya | Pointer opsional ke satu item |
| `[*]T`  |               Tidak | Many-item pointer             |
| `?[*]T` |                  Ya | Many-item pointer opsional    |
| `[*c]T` | Ya, sesuai aturan C | C interoperability            |

Lihat juga [operator optional](../../operator/special/dereference-and-unwrap.md).
