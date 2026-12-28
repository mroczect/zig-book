# Assignment dan Compound Assignment

Assignment memberikan nilai baru kepada binding mutable.

## Simple assignment

```c
var count: u32 = 10;
count = 20;
```

Operator `=` tidak mendeklarasikan variabel baru pada baris kedua. Ia mengganti nilai binding yang sudah ada.

## Compound assignment

Zig menyediakan bentuk assignment gabungan untuk beberapa operator:

```c
var count: u32 = 10;
count += 5;
count -= 2;
count *= 3;
count /= 2;
```

Compound assignment menggabungkan operasi dan assignment. Operasi tersebut tetap mengikuti aturan tipe dan aturan operasi terkait.

## Assignment harus sesuai tipe

```c
var value: u8 = 10;
value = 20;
```

Memberi nilai dengan tipe yang tidak kompatibel memerlukan konversi yang sesuai. Jangan mengandalkan konversi implisit yang tidak diizinkan Zig.

## Perbedaan deklarasi dan assignment

```c
var count: u32 = 0; // deklarasi + inisialisasi
count = 1;          // assignment
```

## Assignment pada `const`

Assignment ulang kepada `const` tidak diperbolehkan:

```c
const count: u32 = 0;
// count = 1; // compile error
```
