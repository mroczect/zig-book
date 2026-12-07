# Boolean Type (`bool`)

`bool` adalah tipe primitif Zig untuk nilai logis. Nilai yang valid hanya `true` dan `false`.

```zig
const enabled: bool = true;
const disabled: bool = false;
```

## Mengapa Boolean Dibutuhkan?

Program sering perlu menyimpan jawaban atas pertanyaan yang hanya memiliki dua hasil:

- Apakah pengguna sudah login?
- Apakah file ditemukan?
- Apakah nilai berada dalam rentang?
- Apakah proses sudah selesai?

Contoh:

```zig
const age: u8 = 20;
const is_adult: bool = age >= 18;
```

Ekspresi `age >= 18` menghasilkan boolean. Karena umur adalah 20, `is_adult` bernilai `true`.

## Boolean Bukan String

```zig
const active: bool = true;
```

Berbeda dengan:

```zig
const active_text = "true";
```

Yang pertama adalah boolean. Yang kedua adalah string literal. Keduanya bukan tipe yang sama dan tidak dapat dipertukarkan begitu saja.

## Boolean Bukan Integer

```zig
const flag: bool = true;
const bit: u1 = 1;
```

`bool` dan `u1` merupakan tipe yang berbeda. Gunakan `@intFromBool` apabila memang membutuhkan representasi integer dari suatu boolean. Lihat [Boolean to Integer](../conversions/bool-to-int.md).

## Memeriksa Tipe

```zig
const std = @import("std");

pub fn main() void {
    const enabled = true;

    std.debug.print("Type: {s}\n", .{@typeName(@TypeOf(enabled))});
}
```

Hasil nama tipe adalah `bool`.

## Hal yang Perlu Diingat

- Boolean menyatakan kondisi, bukan angka.
- Gunakan nama variabel yang menjelaskan kondisi, misalnya `is_ready`, `has_access`, atau `should_retry`.
- Gunakan enum jika keadaan yang perlu direpresentasikan lebih dari dua dan setiap keadaan memiliki arti berbeda.
