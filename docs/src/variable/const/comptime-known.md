# Const dan Compile-Time Knowledge

`const` dan `comptime` berkaitan, tetapi bukan konsep yang sama.

- `const` membatasi reassignment pada binding.
- `comptime` menjamin ekspresi atau nilai tertentu dievaluasi saat kompilasi.

Untuk local variable, jika nilai initializer sebuah `const` diketahui pada compile time, variabel itu juga compile-time-known.

## Const dengan nilai compile-time-known

```c
const limit: u32 = 100;
```

Nilai literal `100` diketahui saat kompilasi. Compiler dapat menggunakan informasi itu ketika melakukan evaluasi compile-time.

## Const dengan nilai runtime-known

```c
fn readValue() u32 {
    return 42;
}

pub fn main() void {
    const value: u32 = readValue();
    _ = value;
}
```

Walaupun binding `value` tidak dapat diubah setelah inisialisasi, hasil pemanggilan function tidak otomatis menjadi compile-time-known. `const` tidak memaksa sebuah function dijalankan saat kompilasi.

## Perbandingan

| Deklarasi                          | Binding dapat diubah? | Nilai pasti compile-time? |
| ---------------------------------- | --------------------: | ------------------------: |
| `const x: u32 = 10`                |                 Tidak |       Ya, pada contoh ini |
| `const x: u32 = runtimeFunction()` |                 Tidak |            Tidak otomatis |
| `var x: u32 = 10`                  |                    Ya |             Tidak dijamin |
| `comptime var x: u32 = 10`         |      Ya saat comptime |                        Ya |

## Inti konsep

Jangan menyimpulkan bahwa semua `const` selalu compile-time constant. Yang dijamin oleh `const` adalah binding tidak dapat diubah. Compile-time knowledge bergantung pada apakah initializer dapat diketahui saat kompilasi.

Lanjutkan ke [Comptime variables](../comptime/comptime-variables.md) untuk aturan yang menjamin evaluasi compile-time.
