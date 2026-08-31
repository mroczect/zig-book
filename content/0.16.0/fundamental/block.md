---
title: Blocks di Zig
desc: Memahami block sebagai pembatas scope dan ekspresi bernilai, aturan shadowing, dan empty block
zig-version: 0.16.0
---

# Blocks di Zig

Block adalah bagian kode yang dibatasi oleh kurung kurawal `{ ... }`. Block digunakan untuk membatasi **ruang lingkup (scope)** dari deklarasi variabel, konstanta, dan fungsi lokal. Variabel yang dideklarasikan di dalam block tidak dapat diakses di luar block.

Block juga dapat digunakan sebagai **ekspresi**, artinya block dapat menghasilkan nilai. Dengan label, `break` dapat digunakan untuk keluar dari block dan mengembalikan nilai.

**Ringkasan Cepat:**

- Block digunakan untuk membatasi **scope** deklarasi variabel.
- Block adalah **ekspresi**; dapat mengembalikan nilai dengan `break :label nilai`.
- Shadowing (menutupi identifier) **tidak diizinkan** dalam scope yang sama, tetapi diizinkan pada scope terpisah.
- Empty block `{}` setara dengan `void{}`.
- Label pada block bisa berupa nama apa pun.

---

## Prinsip Dasar Block

Block adalah bagian kode dalam kurung kurawal. Block membatasi ruang lingkup deklarasi variabel. Variabel yang dideklarasikan di dalam block hanya hidup di dalam block tersebut; setelah block berakhir, variabel tidak dapat diakses.

Block juga dapat digunakan sebagai ekspresi yang menghasilkan nilai. Dengan memberikan label pada block, kita dapat menggunakan `break :label` untuk keluar dari block sambil mengembalikan nilai.

---

## Scope Variabel dalam Block

Variabel yang dideklarasikan di dalam block hanya hidup di dalam block tersebut. Setelah block berakhir, variabel tidak dapat diakses.

Contoh error:

```zig
test "access variable after block scope" {
    {
        var x: i32 = 1;
        _ = &x;
    }
    x += 1; // ERROR: use of undeclared identifier 'x'
}
```

Output error:

```zigonsole
error: use of undeclared identifier 'x'
```

> **Catatan:** Variabel lokal di dalam block akan dibebaskan secara otomatis saat block berakhir (jika dialokasikan di stack).

---

## Block sebagai Ekspresi

Block dapat mengembalikan nilai. Label pada block digunakan untuk merujuk block tersebut pada saat `break`. Sintaks umum:

```zig
const nilai = label: {
    // ...
    break :label ekspresi;
};
```

Contoh:

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test "labeled break from labeled block expression" {
    var y: i32 = 123;

    const x = blk: {
        y += 1;
        break :blk y;
    };
    try expectEqual(124, x);
    try expectEqual(124, y);
}
```

Output:

```zigonsole
1/1 test.labeled break from labeled block expression...OK
```

> **Catatan:** Label `blk` dapat diganti dengan nama apa pun, misal `my_block`, `result`, dll.

---

## Shadowing

Zig **tidak mengizinkan** sebuah identifier untuk "menutupi" (shadow) identifier lain dalam scope yang sama. Ini berarti jika ada deklarasi dengan nama yang sama di dalam scope yang sama atau scope dalam (inner scope) yang berada di dalamnya, akan terjadi error.

Contoh error shadowing:

```zig
const pi = 3.14;

test "inside test block" {
    {
        var pi: i32 = 1234; // ERROR: local variable shadows declaration of 'pi'
    }
}
```

Output error:

```zigonsole
error: local variable shadows declaration of 'pi'
note: declared here
const pi = 3.14;
```

> **Catatan:** Aturan ini memastikan bahwa saat membaca kode Zig, Anda selalu dapat mengandalkan sebuah identifier untuk konsisten dalam scope di mana ia didefinisikan.

### Shadowing di Scope yang Berbeda

Anda **boleh** menggunakan nama yang sama jika scope-nya terpisah.

```zig
test "separate scopes" {
    {
        const pi = 3.14;
        _ = pi;
    }
    {
        var pi: bool = true;
        _ = &pi;
    }
}
```

Output:

```zigonsole
1/1 test.separate scopes...OK
```

---

## Empty Block

Block kosong `{}` setara dengan `void{}`. Ini berguna ketika Anda membutuhkan ekspresi bertipe `void`.

```zig
const std = @import("std");
const expectEqual = std.testing.expectEqual;

test {
    const a = {};
    const b = void{};
    try expectEqual(void, @TypeOf(a));
    try expectEqual(void, @TypeOf(b));
    try expectEqual(a, b);
}
```

Output:

```zigonsole
1/1 test.test_0...OK
```

---

## Kesimpulan

Block adalah alat penting untuk membatasi scope variabel dan mengorganisir kode. Sebagai ekspresi, block dapat mengembalikan nilai dengan labeled `break`. Aturan shadowing yang ketat membantu menjaga kejelasan kode. Empty block memberikan cara ringkas untuk ekspresi `void`.

---

## Glosarium

- **Block** – Sekumpulan pernyataan dalam kurung kurawal yang membentuk scope.
- **Scope** – Daerah di mana sebuah identifier valid dan dapat diakses.
- **Labeled break** – `break :label` untuk keluar dari block berlabel dan mengembalikan nilai.
- **Shadowing** – Menutupi identifier dengan deklarasi baru dengan nama yang sama.
- **Void** – Tipe yang menandakan tidak ada nilai.

---

Dokumentasi resmi: [Zig Language Reference](https://ziglang.org/documentation/master/) dan [Zig Standard Library](https://ziglang.org/documentation/master/std/).
