# Variable Lifetime dan Storage

Scope menjawab "di mana nama dapat dipakai?". Lifetime menjawab "berapa lama objek atau storage tetap hidup?".

## Local variable

Local `var` di dalam function secara konseptual disimpan pada stack frame function. Ketika function selesai, lifetime local storage tersebut berakhir.

```c
fn createValue() u32 {
    var value: u32 = 10;
    value += 1;
    return value;
}
```

Mengembalikan nilai `u32` aman karena function mengembalikan nilainya, bukan alamat local variable.

## Jangan mengembalikan pointer ke local variable

```c
// Pola ini tidak aman:
// fn bad() *u32 {
//     var value: u32 = 10;
//     return &value;
// }
```

Ketika function selesai, local variable tidak lagi hidup. Pointer yang dikembalikan menjadi invalid reference; dereferencing-nya merupakan unchecked illegal behavior.

## Namespace-level variable

Namespace-level variable memiliki global lifetime. Ia tidak berakhir ketika satu function return.

## Allocator memory

Lokasi memory dari `allocator.alloc` atau `allocator.create` bergantung pada implementasi allocator. Jangan menganggap semua pointer atau variable otomatis memiliki lifetime yang sama.

## Optimisasi dan lokasi fisik

Penjelasan stack dan global data section adalah model penyimpanan yang dijelaskan Language Reference. Compiler dapat mengoptimalkan storage ketika alamat atau observabilitasnya tidak dibutuhkan. Jangan menjadikan perkiraan alamat fisik sebagai kontrak program.

## Ringkasan

| Jenis                             | Lifetime secara umum                                   |
| --------------------------------- | ------------------------------------------------------ |
| Local variable dalam function     | Selama function/block yang menaunginya aktif           |
| Namespace-level variable          | Global lifetime                                        |
| Locally-scoped namespace variable | Global lifetime meski namespace ditulis dalam function |
| Allocator allocation              | Sesuai aturan allocator dan waktu deallocation         |
| Thread-local variable             | Instance per thread, sesuai lifetime storage thread    |
