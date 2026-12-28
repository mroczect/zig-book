# Thread-Local Storage

Keyword `threadlocal` membuat setiap thread bekerja dengan instance variable yang terpisah.

## Contoh dasar

```c
threadlocal var local_counter: u32 = 0;
```

Ketika thread A mengubah `local_counter`, perubahan itu berada pada instance milik thread A. Thread B memiliki instance berbeda.

## Ilustrasi

```text
Thread A              Thread B
---------              ---------
local_counter = 5     local_counter = 2
(instance A)           (instance B)
```

Nama variable sama, tetapi storage instance-nya berbeda per thread.

## Syntax

```c
threadlocal var name: Type = initializer;
```

Thread-local variables tidak boleh dideklarasikan sebagai `const`.

## Penggunaan

Thread-local storage berguna untuk state yang memang khusus bagi satu thread, misalnya context sementara atau counter lokal thread. Pemilihan ini harus didasarkan pada kebutuhan lifetime dan concurrency aplikasi.
