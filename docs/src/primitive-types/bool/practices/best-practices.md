# Boolean Best Practices

## 1. Gunakan Nama yang Menjelaskan Kondisi

Lebih mudah dibaca:

```zig
const is_authenticated = true;
const has_access = false;
const should_retry = true;
```

Kurang jelas:

```zig
const x = true;
const flag = false;
```

Nama yang baik membantu pembaca memahami arti nilai tanpa menelusuri semua pemakaiannya.

## 2. Simpan Ekspresi yang Digunakan Berulang

```zig
const is_valid_user = user_is_active and user_has_permission;
```

Nama ini dapat membuat logika lebih mudah dibaca ketika dipakai beberapa kali.

Namun, jangan membuat variabel boolean untuk setiap ekspresi satu baris jika justru memperpanjang kode tanpa memperjelas maksud.

## 3. Gunakan `and` dan `or` Secara Tepat

- `and`: semua kondisi harus benar.
- `or`: setidaknya satu kondisi harus benar.
- `!`: membalik satu kondisi.

## 4. Parenthesize Ekspresi Campuran

```zig
const can_view = (is_admin or is_owner) and account_is_active;
```

Tanda kurung membuat maksud pengelompokan terlihat jelas dan mengurangi beban membaca precedence operator.

## 5. Jangan Gunakan Boolean untuk Banyak Status

Jika status memiliki tiga atau lebih keadaan yang saling berbeda, pertimbangkan `enum`.

Contoh:

```zig
const ConnectionState = enum {
    disconnected,
    connecting,
    connected,
};
```

Satu boolean seperti `is_connected` tidak dapat membedakan `connecting` dari `disconnected`.

## 6. Gunakan Boolean Langsung untuk Kondisi

```zig
if (has_permission) {
    // ...
}
```

Tidak perlu membandingkan boolean dengan `true`:

```zig
if (has_permission == true) {
    // Biasanya lebih bertele-tele.
}
```

## 7. Validasi Data Eksternal

Jika flag berasal dari input integer, file, atau protokol, definisikan apakah nilai yang diterima hanya `0` dan `1`, atau seluruh nilai nonzero. Jangan mengasumsikan kebijakan tersebut.
