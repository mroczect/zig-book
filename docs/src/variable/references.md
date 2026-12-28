# References

Catatan ini disusun dengan merujuk pada dokumentasi resmi Zig Language Reference bagian Variables dan bagian terkait.

## Official documentation

- [Zig Language Reference — Variables](https://ziglang.org/documentation/master/#Variables)
- [Namespace Level Variables](https://ziglang.org/documentation/master/#Namespace-Level-Variables)
- [Locally-Scoped Global Variables](https://ziglang.org/documentation/master/#Locally-Scoped-Global-Variables)
- [Thread Local Variables](https://ziglang.org/documentation/master/#Thread-Local-Variables)
- [Local Variables](https://ziglang.org/documentation/master/#Local-Variables)
- [Assignment](https://ziglang.org/documentation/master/#Assignment)
- [undefined](https://ziglang.org/documentation/master/#undefined)
- [Shadowing](https://ziglang.org/documentation/master/#Shadowing)
- [Compile-Time Variables](https://ziglang.org/documentation/master/#Compile-Time-Variables)
- [Destructuring](https://ziglang.org/documentation/master/#Destructuring)
- [Lifetime and Ownership](https://ziglang.org/documentation/master/#Lifetime-and-Ownership)

## Versi dan kompatibilitas

Dokumentasi ini ditujukan untuk Zig Language Reference **Master** yang diakses ketika materi dibuat. Branch `master` bergerak terus, sehingga detail syntax, standard library, dan diagnostik dapat berubah.

Sebelum menggunakan contoh untuk versi compiler tertentu, periksa versi compiler dan jalankan pengujian lokal:

```bash
zig version
zig build-exe path/to/example.zig
zig test path/to/example.zig
```

## Batas cakupan

Halaman ini membahas deklarasi variable dan semantik yang berhubungan langsung dengannya. Detail pointer, array, slice, struct, atomic operations, build modes, dan allocator dibahas pada modul masing-masing.
