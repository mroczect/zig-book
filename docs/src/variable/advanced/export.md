# `export var`

`export` membuat variable tersedia sebagai symbol yang dapat diakses oleh object lain pada link time.

## Contoh bentuk

```c
export var exported_counter: u32 = 0;
```

Variable tersebut menjadi bagian dari interface link-level program atau library.

## C ABI compatibility

Menurut Language Reference, variable yang diekspor harus menggunakan tipe yang kompatibel dengan C ABI.

## Bedakan `pub` dan `export`

- `pub` mengatur visibility deklarasi dalam model module/namespace Zig.
- `export` membuat symbol tersedia pada level linker dengan aturan ABI.

Keduanya bukan kata yang saling menggantikan.

## Kapan digunakan?

Gunakan export variable hanya ketika interface data global memang perlu terlihat dari object lain. Untuk API biasa, function export sering memberi kontrol yang lebih baik daripada mengekspor mutable global state.

## Risiko mutable exported state

Global mutable data yang diekspos ke komponen lain membuat kontrak ownership, sinkronisasi, dan konsistensi lebih sulit. Gunakan dengan desain yang jelas.
