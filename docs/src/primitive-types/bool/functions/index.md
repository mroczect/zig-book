# Boolean in Functions

Boolean sering digunakan sebagai parameter dan nilai balik fungsi.

## Daftar Materi

- [Boolean Parameters and Return Values](parameters-returns.md)

## Contoh Singkat

```zig
fn isEven(value: u32) bool {
    return value % 2 == 0;
}
```

Fungsi tersebut menghasilkan `true` jika nilai genap dan `false` jika ganjil.
