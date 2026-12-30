# Integer Overflow

[← Kembali ke Integer](../index.md)

Integer overflow terjadi ketika hasil operasi berada di luar rentang tipe tujuan.

Contoh `u8`:

- nilai minimum: `0`;
- nilai maksimum: `255`.

Menambahkan `1` ke `255` menghasilkan nilai matematis `256`, tetapi `256` tidak dapat direpresentasikan oleh `u8`.

## Operasi biasa

```c
var value: u8 = 255;
value += 1;
```

Operasi `+`, `-`, negasi `-`, dan `*` dapat overflow. Beberapa bentuk division juga dapat overflow, contohnya signed minimum dibagi `-1`.

## Apa yang dilakukan Zig?

Pada compile time, overflow yang dapat diketahui akan ditolak oleh compiler.

Pada runtime, integer overflow merupakan illegal behavior. Ketika runtime safety checks aktif, Zig mendeteksinya dan dapat menghentikan program dengan panic. Tanpa runtime safety checks, program tidak boleh mengandalkan hasil tertentu.

Karena itu, jangan menganggap operasi biasa otomatis wrap seperti pada beberapa bahasa lain.

## Contoh compile-time overflow

```c
comptime {
    var byte: u8 = 255;
    byte += 1; // Compile error: hasil 256 tidak muat pada u8.
}
```

## Contoh runtime overflow

```c
pub fn main() void {
    var byte: u8 = 255;
    byte += 1; // Runtime safety check dapat melaporkan integer overflow.
}
```

## Overflow bukan hal yang sama dengan truncation

- **Overflow**: hasil operasi tidak dapat direpresentasikan oleh tipe.
- **Truncation**: programmer secara eksplisit membuang bit signifikan melalui `@truncate`.
- **Wrapping**: operasi menggunakan perilaku modulo lebar tipe melalui operator seperti `+%`.
- **Saturating**: hasil dibatasi pada nilai minimum atau maksimum tipe.

## Cara menangani overflow

Pilih sesuai kebutuhan:

| Kebutuhan                                      | Pilihan                                                    |
| ---------------------------------------------- | ---------------------------------------------------------- |
| Overflow seharusnya menunjukkan bug            | Operasi biasa dengan runtime safety checks                 |
| Hasil harus wrap                               | `+%`, `-%`, `*%`                                           |
| Hasil harus berhenti pada batas tipe           | `+                                                         | `, `- | `, `* | `   |
| Perlu mengetahui apakah overflow terjadi       | `@addWithOverflow`, `@subWithOverflow`, `@mulWithOverflow` |
| Menginginkan error union dari standard library | Fungsi terkait di `std.math`, misalnya `std.math.add`      |

## Tips

- Tentukan kebijakan overflow sebelum menulis operasi.
- Jangan mematikan runtime safety untuk "memperbaiki" overflow.
- Periksa batas nilai dari input sebelum menghitung.
- Waspadai `minInt(T) / -1` pada signed integer.

Referensi: [Integer Overflow pada Zig Language Reference](https://ziglang.org/documentation/master/#Integer-Overflow).
