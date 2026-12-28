# Variables di Dalam `comptime` Blocks

Semua variable yang dideklarasikan di dalam `comptime` expression secara implisit merupakan comptime variables.

## Contoh

```c
pub fn main() void {
    comptime {
        var value: u32 = 10;
        value += 5;

        if (value != 15) {
            @compileError("unexpected value");
        }
    }
}
```

Block tersebut dievaluasi saat kompilasi. `value` tidak menjadi runtime mutable storage.

## `comptime` pada expression

Keyword `comptime` dapat memaksa sebuah expression dievaluasi saat kompilasi jika seluruh persyaratannya terpenuhi.

## Semua variable di block

Karena konteks block sudah compile time, variable lokal di dalamnya secara implisit comptime. Tidak perlu menulis `comptime var` lagi untuk setiap variable di block tersebut.

## Batasan

Operasi yang membutuhkan informasi runtime tidak bisa dilakukan dalam konteks yang harus sepenuhnya compile-time-known. Jika nilai bergantung pada input runtime, compiler tidak dapat menebak nilainya saat kompilasi.
