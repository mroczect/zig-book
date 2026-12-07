# Boolean dalam `while`

`while` menggunakan kondisi bertipe `bool`. Perulangan berjalan selama kondisi bernilai `true`.

```zig
const std = @import("std");

pub fn main() void {
    var count: u8 = 0;

    while (count < 3) : (count += 1) {
        std.debug.print("count: {d}\n", .{count});
    }
}
```

Output:

```text
count: 0
count: 1
count: 2
```

Ekspresi `count < 3` menghasilkan `bool`.

## Boolean sebagai Flag Perulangan

```zig
var running = true;
var steps: u8 = 0;

while (running) {
    steps += 1;

    if (steps == 3) {
        running = false;
    }
}
```

`running` menjadi `false`, sehingga loop berhenti pada pemeriksaan berikutnya.

## Infinite Loop

```zig
while (true) {
    // Berjalan terus sampai break, return, atau kondisi lain mengakhiri alur.
    break;
}
```

`while (true)` adalah loop tanpa kondisi berhenti alami. Pastikan terdapat mekanisme penghentian yang sesuai.

## Tips

- Pastikan kondisi loop pada akhirnya dapat menjadi `false`, atau sediakan `break`.
- Hindari mengubah flag loop dari tempat yang sulit dilacak.
- Gunakan kondisi perbandingan langsung jika itu lebih mudah dibaca daripada flag tambahan.
