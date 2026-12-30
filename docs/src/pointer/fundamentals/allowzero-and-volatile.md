# `allowzero` dan `volatile`

[← Kembali ke Fundamentals](index.md)

`allowzero` dan `volatile` adalah atribut pointer untuk kebutuhan low-level. Keduanya bukan pengganti optional pointer atau mekanisme sinkronisasi thread.

## `allowzero`

Pointer Zig biasa tidak menggunakan alamat nol sebagai alamat child valid. Atribut `allowzero` mengizinkan pointer membawa alamat nol.

```c
const zero_address: *allowzero u8 = @ptrFromInt(0);
```

Contoh tersebut hanya membentuk nilai pointer. Itu bukan izin umum untuk melakukan dereference alamat nol. Dereference tetap harus mengikuti aturan target dan kontrak memori.

Gunakan `allowzero` hanya ketika API atau target memang mendefinisikan alamat nol sebagai alamat khusus yang valid. Untuk merepresentasikan “tidak ada objek”, gunakan `?*T`.

## `volatile`

Akses memori biasa dapat dioptimasi oleh compiler jika menurut aturan bahasa tidak memiliki efek samping yang teramati. Untuk lokasi memori yang setiap baca atau tulisnya memiliki efek samping, gunakan pointer volatile.

Contoh konseptual memory-mapped I/O:

```c
const register: *volatile u32 = @ptrFromInt(0x4000_0000);
register.* = 1;
```

Alamat tersebut hanya contoh. Alamat register sesungguhnya ditentukan perangkat keras dan dokumentasi target.

## Apa yang dijamin `volatile`?

`volatile` menyatakan bahwa akses volatile harus benar-benar dilakukan dan urutannya dipertahankan sesuai aturan bahasa. Hal ini berguna untuk MMIO dan kasus khusus sejenis.

## `volatile` bukan atomics

`volatile` tidak menyediakan:

- atomic read-modify-write;
- mutual exclusion;
- happens-before relation;
- sinkronisasi antar-thread;
- perlindungan data race.

Untuk komunikasi antar-thread, gunakan primitive atomics dan mekanisme sinkronisasi yang sesuai. Menambahkan `volatile` pada variabel bersama bukan perbaikan data race.

## Kombinasi atribut

```c
const read_only_register: *const volatile u32 = @ptrFromInt(0x4000_0000);
```

Contoh ini menyatakan bahwa child tidak dimutasi melalui pointer dan aksesnya volatile. Validitas alamat tetap tanggung jawab kode dan target.

## Ringkasan

| Atribut     | Makna                                                  |
| ----------- | ------------------------------------------------------ |
| `allowzero` | Mengizinkan alamat nol sebagai nilai pointer           |
| `volatile`  | Mempertahankan akses memori yang memiliki efek samping |
| `const`     | Melarang mutasi child melalui pointer tersebut         |
| `align(N)`  | Menyatakan jaminan alignment pointer                   |
