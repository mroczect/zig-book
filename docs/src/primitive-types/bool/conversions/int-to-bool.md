# Integer to Boolean

Zig tidak menyediakan aturan implicit truthiness yang mengubah integer menjadi boolean.

Jika ingin membuat boolean dari integer, tentukan arti kondisi yang dibutuhkan.

## Apakah Nilainya Bukan Nol?

```zig
const count: u32 = 12;
const has_items: bool = count != 0;
```

`has_items` bernilai `true` karena `count` bukan nol.

## Apakah Nilainya Tepat Satu?

```zig
const status_code: u8 = 1;
const is_enabled: bool = status_code == 1;
```

Ini berbeda dari `status_code != 0`. Pilih perbandingan berdasarkan aturan data.

## Mengapa Tidak Ada Konversi Universal?

Integer dapat memiliki banyak nilai. Mengubahnya menjadi boolean membutuhkan kebijakan:

- Apakah semua nilai nonzero dianggap `true`?
- Apakah hanya `1` yang dianggap `true`?
- Apakah nilai selain `0` dan `1` merupakan data invalid?

Zig meminta programmer menyatakan aturan tersebut secara eksplisit.

## Validasi Nilai 0 atau 1

```zig
const raw: u8 = 1;

if (raw == 0 or raw == 1) {
    const flag = raw == 1;
    _ = flag;
} else {
    // Nilai tidak sesuai domain flag.
}
```

Pola ini berguna ketika integer berasal dari file, jaringan, atau input eksternal.

## Jangan Menggunakan Cast Sembarangan

Jangan menggunakan `@bitCast` atau pointer cast sebagai pengganti aturan konversi. Gunakan ekspresi perbandingan yang menjelaskan maksud logis.
