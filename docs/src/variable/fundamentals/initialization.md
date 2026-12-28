# Variable Initialization

Initialization adalah proses memberikan nilai awal pada variabel ketika deklarasi dibuat.

## Initializer wajib untuk local variable

Contoh valid:

```c
var attempts: u32 = 0;
const username: []const u8 = "neux";
```

Deklarasi local variable tanpa initializer tidak valid:

```c
// Tidak valid:
// var attempts: u32;
```

Zig meminta programmer menyatakan bagaimana nilai awal disediakan. Ini membantu menghindari pembacaan nilai yang belum pernah ditetapkan.

## Inisialisasi dari ekspresi

Initializer tidak harus literal. Ia dapat berupa pemanggilan fungsi atau hasil ekspresi:

```c
fn initialCapacity() usize {
    return 64;
}

pub fn main() void {
    const capacity: usize = initialCapacity();
    _ = capacity;
}
```

Tipe hasil ekspresi harus cocok atau dapat dicoerce ke tipe variabel.

## Inisialisasi menggunakan nilai variabel lain

```c
pub fn main() void {
    const first: u32 = 10;
    const second = first;

    _ = second;
}
```

`second` memperoleh nilai dari `first`. Karena integer merupakan value type, ini bukan hubungan alias mutable antara kedua identifier.

## `undefined`

`undefined` dapat digunakan sebagai initializer ketika program memang akan mengisi semua bagian nilai sebelum membaca data tersebut:

```c
pub fn main() void {
    var result: u32 = undefined;

    result = 42;

    _ = result;
}
```

Jangan membaca `result` sebelum assignment yang valid.

```c
var result: u32 = undefined;
// Menggunakan result di sini berarti membaca nilai yang belum diinisialisasi.
```

Pembacaan nilai `undefined` merupakan illegal behavior. Jangan memakai `undefined` hanya untuk menghindari penulisan nilai awal yang benar.

## Partial initialization

Untuk aggregate seperti array atau struct, `undefined` dapat muncul pada initializer ketika setiap bagian yang akan dibaca nantinya dipastikan telah ditulis terlebih dahulu. Ini memerlukan disiplin lebih besar daripada inisialisasi dengan nilai valid.

## Rekomendasi

Utamakan nilai awal yang valid dan bermakna. Gunakan `undefined` hanya ketika ada alasan jelas dan alur kontrol menjamin seluruh bagian diinisialisasi sebelum dibaca.
