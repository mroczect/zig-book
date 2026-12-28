# Thread-Local Behavior dan Batasan

## Tidak dibagikan antar-thread

Setiap thread mendapatkan instance-nya sendiri. Karena itu, mutasi pada satu instance tidak otomatis menjadi mutasi instance milik thread lain.

## Tidak sama dengan atomic

`threadlocal` mengatur lokasi/instance storage per thread. Ia tidak membuat operasi pada shared data menjadi atomic dan tidak menggantikan mutex, semaphore, atau atomic operations.

## Single-threaded builds

Menurut Language Reference, pada single-threaded build, seluruh thread-local variables diperlakukan sebagai namespace-level variables biasa.

## Tidak boleh `const`

Thread-local variable harus mutable (`threadlocal var`), bukan `threadlocal const`.

## Contoh konseptual

```c
threadlocal var current_job_id: u64 = 0;

fn beginJob(id: u64) void {
    current_job_id = id;
}
```

Setiap thread memiliki `current_job_id` sendiri.

## Perhatikan desain

Sebelum memakai `threadlocal`, tanyakan:

- Apakah data memang hanya relevan untuk thread saat ini?
- Apakah data perlu dibaca thread lain?
- Apakah lifetime-nya sesuai dengan lifetime thread?
- Apakah thread-local menyembunyikan dependency yang seharusnya diteruskan eksplisit sebagai parameter?
