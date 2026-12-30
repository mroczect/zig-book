# Perbandingan `const`, `var`, dan `comptime`

Ketiga kata ini sering tercampur dalam pembelajaran awal Zig. Mereka menjawab pertanyaan yang berbeda.

| Bentuk                           |                                          Binding mutable? |                     Compile-time guarantee? |
| -------------------------------- | --------------------------------------------------------: | ------------------------------------------: |
| `const x = expression`           |                                                     Tidak | Tidak otomatis; bergantung pada initializer |
| `var x: T = expression`          |                                                        Ya |                                       Tidak |
| `comptime var x: T = expression` |                                          Ya saat comptime |                                          Ya |
| variable di dalam `comptime {}`  | Tergantung deklarasi, tetapi storage/operasi compile-time |                                          Ya |

## Contoh berdampingan

```c
const fixed: u32 = 10;

var runtime_count: u32 = 10;
runtime_count += 1;

comptime var compile_time_count: u32 = 10;
compile_time_count += 1;
```

- `fixed` tidak dapat di-reassign.
- `runtime_count` dapat berubah ketika program berjalan.
- `compile_time_count` dapat berubah selama compile-time evaluation.

## Cara memilih

1. Mulai dengan `const`.
2. Gunakan `var` jika binding perlu dimutasi saat runtime.
3. Gunakan `comptime var` jika perubahan harus terjadi pada compile time.
4. Gunakan `comptime` block ketika seluruh sekumpulan operasi harus dievaluasi saat kompilasi.
