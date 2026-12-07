# Boolean in `bitpack struct`

`bitpack struct` memungkinkan field disusun dalam layout bit yang ditentukan melalui backing integer type. Tipe `bool` dapat digunakan sebagai field satu-bit.

## Contoh

```zig
const std = @import("std");

const DeviceFlags = bitpack struct(u8) {
    powered: bool,
    connected: bool,
    ready: bool,
    reserved: u5 = 0,
};

pub fn main() void {
    const flags = DeviceFlags{
        .powered = true,
        .connected = true,
        .ready = false,
    };

    std.debug.print("powered: {}\n", .{flags.powered});
    std.debug.print("connected: {}\n", .{flags.connected});
    std.debug.print("ready: {}\n", .{flags.ready});
}
```

Tiga field boolean menggunakan tiga bit, sedangkan `reserved` menyediakan lima bit sehingga total field berjumlah delapan bit sesuai backing type `u8`.

## Mengapa `bitpack struct`?

Kegunaan yang umum:

- mendeskripsikan register hardware;
- membuat layout flag yang eksplisit;
- membaca atau menulis field bitpacked;
- memodelkan format data yang mensyaratkan susunan bit tertentu.

## Bukan Pengganti Struct Biasa

Gunakan `struct` biasa untuk data aplikasi umum. Gunakan `bitpack struct` jika layout bit merupakan bagian dari kontrak data atau interaksi hardware.

## Catatan Hardware

Ketika field merepresentasikan memory-mapped register, perhatikan juga aturan `volatile`, alignment, urutan bit, dan spesifikasi perangkat. Contoh di atas hanya menunjukkan layout data; contoh tersebut bukan alamat register hardware yang siap digunakan.
