# Short-circuit Evaluation

`and` dan `or` menggunakan evaluasi short-circuit. Artinya operand kedua tidak selalu dievaluasi.

## Pada `and`

Jika operand pertama `false`, hasil pasti `false`. Karena itu, Zig tidak perlu mengevaluasi operand kedua.

```zig
fn checkSecond() bool {
    @panic("Fungsi ini tidak seharusnya dipanggil");
}

pub fn main() void {
    const result = false and checkSecond();
    _ = result;
}
```

Ekspresi tersebut menghasilkan `false`; pemanggilan `checkSecond()` tidak dievaluasi.

## Pada `or`

Jika operand pertama `true`, hasil pasti `true`. Operand kedua tidak perlu dievaluasi.

```zig
fn checkSecond() bool {
    @panic("Fungsi ini tidak seharusnya dipanggil");
}

pub fn main() void {
    const result = true or checkSecond();
    _ = result;
}
```

## Pola Aman: Memeriksa Sebelum Mengakses

Short-circuit berguna untuk melindungi operasi yang hanya valid ketika kondisi tertentu terpenuhi.

Contoh konseptual:

```zig
const has_value = optional_value != null;
const can_use_value = has_value and is_value_valid;
```

Untuk optional Zig, biasanya lebih tepat memakai optional capture ketika ingin mengakses payload:

```zig
if (optional_value) |value| {
    // Gunakan value di sini.
}
```

## Perbedaan dengan Evaluasi Biasa

Jangan mengandalkan side effect operand kedua untuk selalu dijalankan. Jika sebuah pemanggilan fungsi harus terjadi, panggil fungsi tersebut secara terpisah sebelum membentuk ekspresi boolean.

## Ringkasan

- `false and rhs`: `rhs` tidak dievaluasi.
- `true or rhs`: `rhs` tidak dievaluasi.
- Selain dua keadaan tersebut, operand kedua diperlukan untuk menentukan hasil.
