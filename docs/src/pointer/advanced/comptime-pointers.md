# Pointer pada Comptime

[← Kembali ke Advanced](index.md)

`comptime` meminta compiler mengevaluasi suatu ekspresi saat kompilasi. Pointer dapat muncul dalam evaluasi comptime, tetapi alamat dan objek yang direferensikan harus memenuhi aturan evaluasi compile-time.

## Pointer ke objek yang diketahui saat comptime

```c
const values = [_]u8{ 10, 20, 30 };

comptime {
    const pointer = &values;
    const first = pointer[0];
    _ = first;
}
```

Objek `values` dikenal saat compile time, sehingga isi array dapat dibaca dalam konteks comptime.

## Alamat integer pada comptime

Language Reference Master menjelaskan bahwa Zig dapat mempertahankan konversi alamat melalui `@ptrFromInt` dan `@intFromPtr` saat comptime selama pointer tidak pernah didereference.

```c
comptime {
    const pointer: *u8 = @ptrFromInt(0xdeadbeef);
    const address = @intFromPtr(pointer);
    _ = address;
}
```

Contoh ini hanya memanipulasi representasi alamat. Ia tidak membuktikan alamat tersebut valid untuk akses memori.

## Pointer runtime

Alamat objek runtime bergantung pada eksekusi program. Jangan mencoba membaca atau melakukan dereference objek runtime di dalam evaluasi comptime.

## Comptime parameter

Parameter `comptime` memaksa nilai argumen diketahui pada saat kompilasi. Ini dapat membantu menghasilkan kode berdasarkan ukuran array atau konfigurasi tipe.

```c
fn first(comptime values: *const [3]u8) u8 {
    return values[0];
}
```

## Hal yang perlu diingat

- Comptime berhubungan dengan ketersediaan nilai saat kompilasi, bukan sekadar alamat yang tampak konstan.
- Pointer integer yang hanya dipertahankan sebagai nilai tidak otomatis dapat didereference.
- Jangan mencampur asumsi alamat runtime dengan evaluasi comptime.
- Detail evaluasi comptime dapat berubah pada cabang Master; verifikasi dengan compiler target.
