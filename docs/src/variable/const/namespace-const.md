# Namespace-Level `const`

Deklarasi di tingkat namespace memiliki lifetime global. Namespace dalam Zig dapat berupa file source itu sendiri atau container seperti `struct`, `enum`, `union`, dan `opaque`.

Contoh top-level const:

```c
const std = @import("std");
const default_port: u16 = 8080;

pub fn main() void {
    std.debug.print("Port: {d}\n", .{default_port});
}
```

`default_port` dapat dipakai oleh deklarasi lain di file tersebut.

## Top-level const dan lazy analysis

Namespace-level declarations bersifat order-independent dan dianalisis secara lazy. Nilai initializer namespace-level variable secara implisit dievaluasi pada compile time. Jika deklarasinya `const`, nilainya compile-time-known.

## Const di dalam struct namespace

```c
const Config = struct {
    const default_timeout_ms: u32 = 5_000;
};
```

Akses:

```c
const timeout = Config.default_timeout_ms;
```

Ini merupakan namespace-level declaration di dalam container, bukan field instance `Config`.

## Bandingkan dengan struct field

```c
const Config = struct {
    timeout_ms: u32,
};
```

`timeout_ms` adalah field milik setiap nilai `Config`, sedangkan `default_timeout_ms` di contoh sebelumnya adalah deklarasi namespace milik tipe.

Lihat [Namespace-level variables](../scope/namespace-level.md).
