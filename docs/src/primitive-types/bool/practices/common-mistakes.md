# Common Boolean Mistakes

## 1. Menggunakan `&&` atau `||`

Salah:

```c
const result = a && b;
```

Benar:

```c
const result = a and b;
```

Untuk OR, gunakan `or`.

## 2. Menggunakan Integer sebagai Kondisi

Salah:

```c
const count: u32 = 10;
if (count) {}
```

Benar:

```c
if (count != 0) {}
```

Zig mengharuskan kondisi bertipe `bool`.

## 3. Menganggap `bool` Sama dengan `u1`

Salah secara konsep:

```c
const enabled: bool = 1;
```

Benar:

```c
const enabled: bool = true;
const bit: u1 = @intFromBool(enabled);
```

## 4. Menggunakan `!` pada Integer

`!` adalah logical NOT untuk boolean, bukan integer bitwise complement. Untuk membalik bit integer, gunakan `~`.

## 5. Menggunakan `and` untuk Vector Boolean

Keyword `and` dan `or` adalah operator logika short-circuit dan tidak berlaku pada vector boolean. Untuk operasi vector element-wise, gunakan operator vector yang didukung atau `@select`.

## 6. Membandingkan Boolean dengan Urutan

Tidak valid:

```c
const result = true > false;
```

Boolean memiliki equality, bukan urutan numerik.

## 7. Mengabaikan Short-circuit

Jangan mengasumsikan operand kanan selalu dievaluasi pada `and` dan `or`. Bila sebuah pemanggilan fungsi harus terjadi, jangan sembunyikan side effect tersebut di operand yang mungkin dilewati.

## 8. Memakai Boolean untuk Status Kompleks

Jika status proses memiliki `pending`, `running`, `completed`, dan `failed`, satu atau beberapa boolean sering menghasilkan kombinasi yang tidak valid. Pertimbangkan `enum` atau tagged union.
