# Variables di Dalam Container

Namespace-level variables dapat dideklarasikan di dalam `struct`, `union`, `enum`, atau `opaque`.

## Contoh

```c
const Counter = struct {
    var total: u64 = 0;

    fn increment() void {
        total += 1;
    }
};

pub fn main() void {
    Counter.increment();
}
```

`total` adalah variable milik namespace `Counter`. Ia bukan field yang dibuat terpisah untuk setiap instance `Counter`.

## Bandingkan dengan field struct

```c
const Counter = struct {
    value: u64,
};
```

`value` merupakan field instance. Setiap nilai `Counter` memiliki field `value` sendiri.

## Container-level variable

```c
const Counter = struct {
    var total: u64 = 0;
};
```

`total` adalah satu namespace-level variable milik tipe `Counter`, bukan bagian dari layout setiap instance struct.

## Kapan digunakan?

Gunakan namespace-level variable di dalam container ketika state memang dimiliki oleh namespace atau tipe, bukan oleh objek individual. Untuk state per-instance, gunakan field struct.

## Perhatian

Container-level mutable state tetap shared state. Jika diakses dari beberapa thread, sinkronisasi tetap menjadi tanggung jawab program.
