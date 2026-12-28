# Thread-Local Variables

`threadlocal` menyatakan variable yang memiliki instance terpisah untuk setiap thread.

```c
threadlocal var request_count: u64 = 0;
```

Setiap thread mengakses instance `request_count` miliknya sendiri, bukan satu instance mutable yang dibagi bersama semua thread.

## Materi

- [Thread-local storage](storage.md)
- [Behavior dan batasan](behavior.md)

## Catatan

Thread-local storage bukan pengganti mutex untuk shared state. Ia menghindari pembagian instance variable tertentu antar-thread, tetapi data yang dibagikan melalui mekanisme lain tetap membutuhkan sinkronisasi.
