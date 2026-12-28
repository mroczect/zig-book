# Locally-Scoped Global Variables

Zig memungkinkan local namespace dideklarasikan di dalam function. Variable yang berada dalam namespace tersebut dapat memiliki global lifetime walaupun deklarasi namespace-nya tertulis di dalam function.

## Contoh dari konsep Language Reference

```c
fn nextValue() i32 {
    const State = struct {
        var value: i32 = 1234;
    };

    State.value += 1;
    return State.value;
}
```

Pemanggilan berulang `nextValue()` menggunakan `State.value` yang sama:

```c
pub fn main() void {
    const first = nextValue();  // 1235
    const second = nextValue(); // 1236
    _ = .{ first, second };
}
```

Variable `value` tidak dibuat ulang sebagai local variable biasa setiap kali function dipanggil. Ia merupakan namespace-level variable di dalam tipe `State`.

## Mengapa teknik ini ada?

Teknik ini dapat membatasi visibilitas nama tipe dan state agar tidak perlu diekspos ke seluruh file, sementara storage variable tetap memiliki global lifetime.

## Gunakan dengan hati-hati

Ini tetap state mutable yang persisten. Perhatikan efek pemanggilan berulang, pengujian, dan akses antar-thread.
