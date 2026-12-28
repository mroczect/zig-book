# `const`

`const` mendeklarasikan binding yang nilainya tidak dapat diganti setelah inisialisasi.

```c
const username: []const u8 = "neux";
const max_retries: u8 = 5;
```

Gunakan `const` sebagai pilihan default. Ketika sebuah nilai tidak perlu di-reassign, `const` menyatakan niat itu secara langsung.

## Materi

- [Const binding](binding.md)
- [Nilai const dan compile-time knowledge](comptime-known.md)
- [Const dan pointer](pointer-qualification.md)
- [Top-level const](namespace-const.md)
- [Best practices](../practices/best-practices.md)

## Hal yang perlu dibedakan

`const` bukan sinonim dari "semua memori objek ini mustahil berubah". Ia membatasi perubahan binding. Jika binding berisi pointer mutable, data yang ditunjuk masih dapat dimodifikasi melalui pointer tersebut.
