# Compile-time Boolean

Nilai boolean dapat diketahui saat compile time maupun runtime.

## Boolean yang Diketahui saat Compile Time

```zig
const feature_enabled = true;
```

Nilai tersebut merupakan konstanta yang diketahui compiler.

Zig juga mendukung parameter `comptime` bertipe `bool`:

```zig
fn featureValue(comptime enabled: bool) u8 {
    if (enabled) {
        return 1;
    }

    return 0;
}

const result = featureValue(true);
```

Parameter `enabled` wajib diketahui ketika fungsi dianalisis pada compile time.

## Boolean yang Diketahui saat Runtime

```zig
fn isPositive(value: i32) bool {
    return value > 0;
}
```

Jika `value` baru diketahui ketika program berjalan, hasil pemeriksaan juga ditentukan ketika runtime.

## `comptime` Block

```zig
comptime {
    const debug_enabled = true;
    if (debug_enabled) {
        // Kode ini dievaluasi dalam konteks compile time.
    }
}
```

`comptime` memaksa evaluasi pada compile time jika ekspresinya memenuhi persyaratan comptime.

## Kapan Dibutuhkan?

Compile-time boolean berguna untuk:

- memilih implementasi berdasarkan parameter tipe atau konfigurasi compile-time;
- membuat generic function;
- memvalidasi konfigurasi saat kompilasi;
- menghindari pekerjaan runtime yang sebenarnya dapat diselesaikan ketika kompilasi.

Jangan memakai `comptime` hanya karena nilai kebetulan berupa `true` atau `false`. Gunakan ketika keputusan memang harus terjadi pada compile time.
