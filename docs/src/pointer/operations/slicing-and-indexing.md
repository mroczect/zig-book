# Slicing dan Indexing

[← Kembali ke Operations](index.md)

Indexing memilih satu elemen. Slicing membentuk rentang elemen. Zig menyediakan keduanya untuk array, pointer tertentu, dan slice, tetapi tingkat informasi panjangnya berbeda.

## Indexing array

```c
const values = [_]u8{ 10, 20, 30 };
const second = values[1]; // 20
```

Array memiliki panjang yang diketahui melalui tipe dan `.len`.

## Indexing many-item pointer

```c
const values = [_]u8{ 10, 20, 30 };
const pointer: [*]const u8 = values[0..].ptr;
const second = pointer[1];
```

Many-item pointer tidak menyimpan panjang. Compiler tidak dapat memeriksa bahwa indeks tersebut berada di dalam buffer yang dimaksud.

## Indexing slice

```c
const values = [_]u8{ 10, 20, 30 };
const slice: []const u8 = values[0..];
const second = slice[1];
```

Slice menyimpan `.ptr` dan `.len`. Operasi indexing pada slice memiliki safety checks terhadap batas ketika runtime safety aktif.

## Membuat slice dari array

```c
var values = [_]i32{ 1, 2, 3, 4, 5 };
const middle = values[1..4];
```

`middle` mencakup elemen pada indeks 1, 2, dan 3. Batas akhir tidak termasuk.

## Membuat slice dari many-item pointer

```c
const values = [_]u8{ 1, 2, 3, 4, 5 };
const pointer: [*]const u8 = values[0..].ptr;
const length: usize = values.len;
const slice: []const u8 = pointer[0..length];
```

Nilai `length` harus berasal dari informasi ukuran yang benar. Pointer tidak dapat memberi tahu panjang buffer dengan sendirinya.

## `.ptr` dan `.len`

```c
const values = [_]u8{ 1, 2, 3 };
const slice: []const u8 = values[0..];

const pointer: [*]const u8 = slice.ptr;
const length: usize = slice.len;
```

`.ptr` mengambil pointer awal, sedangkan `.len` mengambil jumlah elemen. Slice kosong tetap dapat memiliki panjang nol; jangan dereference pointer slice tanpa memastikan ada elemen.

## Sentinel slicing

Slice sentinel menggabungkan panjang dengan jaminan sentinel. Pastikan nilai sentinel memang ada pada posisi yang dijanjikan.

```c
const text: [:0]const u8 = "zig";
```

## Ringkasan

| Operasi         | Many-item pointer                  | Slice                |
| --------------- | ---------------------------------- | -------------------- |
| `p[i]`          | Ya, tanpa panjang tersimpan        | Ya, panjang tersedia |
| `p[start..end]` | Ya, panjang diberikan pada operasi | Ya                   |
| `.ptr`          | N/A                                | Ya                   |
| `.len`          | N/A                                | Ya                   |

Jika data memiliki panjang, gunakan slice sedapat mungkin.
