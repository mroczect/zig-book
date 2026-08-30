---
title: Zig Installation
desc: Cara Install Zig
zig-version: 0.16.0
---

# Cara Install Zig

> source [ziglang.org/download/](https://ziglang.org/download/)

## Versi Master 0.17.*

| Platform            | Tarball                                                                                                                                         | SHA256                                                             | Ukuran      |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ----------- |
| Source              | [zig-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-0.17.0-dev.1936+5a625d5f3.tar.xz)                                         | `a0e4b2e9f9ad3cbfcedde21d7c27edde7cd3295e3e8a8971edb9873e14724a41` | 22,928,724  |
| Bootstrap           | [zig-bootstrap-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-bootstrap-0.17.0-dev.1936+5a625d5f3.tar.xz)                     | `30124fe8bbc0247a9c79cdf57d6376815582bdb1c28b19f74794acf7c9a821ff` | 56,930,572  |
| x86_64-macos        | [zig-x86_64-macos-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-x86_64-macos-0.17.0-dev.1936+5a625d5f3.tar.xz)               | `8ab9f0d015abb75c0c9c039f7191711a7a2fc72c984458f553926725794791dd` | 59,162,280  |
| aarch64-macos       | [zig-aarch64-macos-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-aarch64-macos-0.17.0-dev.1936+5a625d5f3.tar.xz)             | `e08d4485c96d2d31a8ce3ae80a58badec202920b675149ad6b0c3b974ec7c005` | 53,867,184  |
| x86_64-linux        | [zig-x86_64-linux-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-x86_64-linux-0.17.0-dev.1936+5a625d5f3.tar.xz)               | `38620c06ca57b175f7dab8f65c8001f9a67b0ff1987c344d4e64ccb72b57174f` | 57,180,268  |
| aarch64-linux       | [zig-aarch64-linux-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-aarch64-linux-0.17.0-dev.1936+5a625d5f3.tar.xz)             | `6c559ff4bca3e84fbbf7b6ad8521ce70bb3e460371b3d8803112353fb8ce70cc` | 52,741,876  |
| arm-linux           | [zig-arm-linux-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-arm-linux-0.17.0-dev.1936+5a625d5f3.tar.xz)                     | `cc31dfd466ddfe2a893cccc002dbbbd3250832c335c390bfb57698730cf4d2ae` | 53,663,780  |
| riscv64-linux       | [zig-riscv64-linux-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-riscv64-linux-0.17.0-dev.1936+5a625d5f3.tar.xz)             | `32da4bfaf18023bed7bb0e87a26ae11f419af6a08b15116370922fc7b4c8dac8` | 56,955,164  |
| powerpc64le-linux   | [zig-powerpc64le-linux-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-powerpc64le-linux-0.17.0-dev.1936+5a625d5f3.tar.xz)     | `25b894e467d80ffd452e07d48548e5a22cc29c8b1434aed9371cadf635906685` | 56,878,996  |
| x86-linux           | [zig-x86-linux-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-x86-linux-0.17.0-dev.1936+5a625d5f3.tar.xz)                     | `5e8de353d110505d1dfde69ca1827fce3851a44cabd3135ef65672f0004ddc53` | 59,646,036  |
| loongarch64-linux   | [zig-loongarch64-linux-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-loongarch64-linux-0.17.0-dev.1936+5a625d5f3.tar.xz)     | `d78ec2a87b0545fb679f09e8d67e907073a9e93a3892d10373f2724a9da6111b` | 54,129,200  |
| s390x-linux         | [zig-s390x-linux-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-s390x-linux-0.17.0-dev.1936+5a625d5f3.tar.xz)                 | `a245fb3bf1a0394c00ff48e21f84aa4ce152ef08552dd1c5d6ba76aaca25c62b` | 56,961,712  |
| x86_64-windows      | [zig-x86_64-windows-0.17.0-dev.1936+5a625d5f3.zip](https://ziglang.org/builds/zig-x86_64-windows-0.17.0-dev.1936+5a625d5f3.zip)                 | `e0d62a00e067de41a0a34af2af73694e00692e045ca244748965a7b3729633a1` | 100,793,891 |
| aarch64-windows     | [zig-aarch64-windows-0.17.0-dev.1936+5a625d5f3.zip](https://ziglang.org/builds/zig-aarch64-windows-0.17.0-dev.1936+5a625d5f3.zip)               | `e75f340afee0772fe4daed61d92b999534c8460601175b66fe890703cf752850` | 96,526,396  |
| x86-windows         | [zig-x86-windows-0.17.0-dev.1936+5a625d5f3.zip](https://ziglang.org/builds/zig-x86-windows-0.17.0-dev.1936+5a625d5f3.zip)                       | `53c8ed5bb0b74a3cf89c0894d69a1fd77b9d8fbfeb40e51f223a26cd8bceb2cd` | 102,425,619 |
| aarch64-freebsd     | [zig-aarch64-freebsd-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-aarch64-freebsd-0.17.0-dev.1936+5a625d5f3.tar.xz)         | `8f2384487f98bd18108f608d93131fed5d77e2a5732bfeffaed825ee47e5c123` | 52,716,000  |
| arm-freebsd         | [zig-arm-freebsd-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-arm-freebsd-0.17.0-dev.1936+5a625d5f3.tar.xz)                 | `92f33aeac10b70699a3699fd54958a1b90ac6bf24f60a9b69881d794db2be48e` | 54,114,876  |
| powerpc64le-freebsd | [zig-powerpc64le-freebsd-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-powerpc64le-freebsd-0.17.0-dev.1936+5a625d5f3.tar.xz) | `0476b4652882b101705e57e46627dbf890173c7a45e5a55858cdd39f6f13036c` | 56,926,332  |
| riscv64-freebsd     | [zig-riscv64-freebsd-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-riscv64-freebsd-0.17.0-dev.1936+5a625d5f3.tar.xz)         | `306c0d7f137e76547b7198f9d884d14e69ad05d18b4167beedc3faa36dc3b942` | 57,062,216  |
| x86_64-freebsd      | [zig-x86_64-freebsd-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-x86_64-freebsd-0.17.0-dev.1936+5a625d5f3.tar.xz)           | `348b89a69ffb198cdd9c44a5dcedb141d4c543b1914169a67cbe69fb18a6adba` | 57,319,072  |
| aarch64-netbsd      | [zig-aarch64-netbsd-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-aarch64-netbsd-0.17.0-dev.1936+5a625d5f3.tar.xz)           | `b0881d146c3b3b03d3615b277bfa50bd4ca144e1d3b69f059106d4f90c61df2f` | 52,646,264  |
| arm-netbsd          | [zig-arm-netbsd-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-arm-netbsd-0.17.0-dev.1936+5a625d5f3.tar.xz)                   | `f60869628bc6aeb8e2ee641c8d5b1aa554c7fbc80e7ede0451f986011b6d6175` | 55,170,156  |
| riscv64-netbsd      | [zig-riscv64-netbsd-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-riscv64-netbsd-0.17.0-dev.1936+5a625d5f3.tar.xz)           | `c904e7517c47268c4957860a4088a2661dd76589c744d3d39502487759d83722` | 57,017,928  |
| x86-netbsd          | [zig-x86-netbsd-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-x86-netbsd-0.17.0-dev.1936+5a625d5f3.tar.xz)                   | `30107d8a8b2f76df4fd68eab82423f4a8fef255895561f0b2fec2a74b63b697b` | 60,206,440  |
| x86_64-netbsd       | [zig-x86_64-netbsd-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-x86_64-netbsd-0.17.0-dev.1936+5a625d5f3.tar.xz)             | `f9128c4b95cf7b85b11b9c103c1bf4d746ef8970800942c6931450f4db2c2739` | 57,198,088  |
| aarch64-openbsd     | [zig-aarch64-openbsd-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-aarch64-openbsd-0.17.0-dev.1936+5a625d5f3.tar.xz)         | `42e4999b024ba3c0d4610b213e63553e5289d5aa1d6b869342ab7e96ac51d533` | 53,122,472  |
| arm-openbsd         | [zig-arm-openbsd-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-arm-openbsd-0.17.0-dev.1936+5a625d5f3.tar.xz)                 | `87d1dc40d023bf9efd5974341c9b0e654410fe1049afeefb4eace7e16194cd12` | 53,854,092  |
| riscv64-openbsd     | [zig-riscv64-openbsd-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-riscv64-openbsd-0.17.0-dev.1936+5a625d5f3.tar.xz)         | `d7995463ecf4b75bdd6bf79280a47e0442553ed176fc9ff7f1ef87284581c425` | 57,347,404  |
| x86_64-openbsd      | [zig-x86_64-openbsd-0.17.0-dev.1936+5a625d5f3.tar.xz](https://ziglang.org/builds/zig-x86_64-openbsd-0.17.0-dev.1936+5a625d5f3.tar.xz)           | `12523d7da99d1cf20c058c3dc1e60416ff2106049970e54f37bb7bea8e0151f8` | 58,462,348  |

## Versi 0.16.0 (Disarankan)

| Platform            | Tarball                                                                                                            | SHA256                                                             | Ukuran     |
| ------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ | ---------- |
| Source              | [zig-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-0.16.0.tar.xz)                                         | `43186959edc87d5c7a1be7b7d2a25efffd22ce5807c7af99067f86f99641bfdf` | 22,503,260 |
| Bootstrap           | [zig-bootstrap-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-bootstrap-0.16.0.tar.xz)                     | `2a8266a4205772ef40838c8cbdf14875855a515ff3adf89b49c2d2ae93613d10` | 55,245,980 |
| x86_64-macos        | [zig-x86_64-macos-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-x86_64-macos-0.16.0.tar.xz)               | `0387557ed1877bc6a2e1802c8391953baddba76081876301c522f52977b52ba7` | 57,396,836 |
| aarch64-macos       | [zig-aarch64-macos-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-aarch64-macos-0.16.0.tar.xz)             | `b23d70deaa879b5c2d486ed3316f7eaa53e84acf6fc9cc747de152450d401489` | 52,238,004 |
| x86_64-linux        | [zig-x86_64-linux-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-x86_64-linux-0.16.0.tar.xz)               | `70e49664a74374b48b51e6f3fdfbf437f6395d42509050588bd49abe52ba3d00` | 55,478,392 |
| aarch64-linux       | [zig-aarch64-linux-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-aarch64-linux-0.16.0.tar.xz)             | `ea4b09bfb22ec6f6c6ceac57ab63efb6b46e17ab08d21f69f3a48b38e1534f17` | 51,211,944 |
| arm-linux           | [zig-arm-linux-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-arm-linux-0.16.0.tar.xz)                     | `f85116bf2f9189bb6ae280c7f92f03b89c2551a88e17881c0c2df86bf4e42c50` | 52,122,000 |
| riscv64-linux       | [zig-riscv64-linux-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-riscv64-linux-0.16.0.tar.xz)             | `bc069b0f2f568f54bafbdfc1d65b12fd386ed6a652044a37aee6a4f72f14076e` | 55,313,616 |
| powerpc64le-linux   | [zig-powerpc64le-linux-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-powerpc64le-linux-0.16.0.tar.xz)     | `18800b45c08bf40b335ca5ab79aea70aca287ca969036e938155772becaeebeb` | 55,242,728 |
| x86-linux           | [zig-x86-linux-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-x86-linux-0.16.0.tar.xz)                     | `4e34e279a9f856358de420490b531974c3d37f8f3707eef9f0342e92c14c301f` | 58,196,012 |
| loongarch64-linux   | [zig-loongarch64-linux-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-loongarch64-linux-0.16.0.tar.xz)     | `2503be8ecc5965f1f7962471d267d9f83fcb3cc2f7ff78ac34093b9722bbea93` | 52,515,080 |
| s390x-linux         | [zig-s390x-linux-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-s390x-linux-0.16.0.tar.xz)                 | `14db4884b31414bd637879036c1e6e335f3ba44ccac59df104163728a0cab30e` | 54,995,144 |
| x86_64-windows      | [zig-x86_64-windows-0.16.0.zip](https://ziglang.org/download/0.16.0/zig-x86_64-windows-0.16.0.zip)                 | `68659eb5f1e4eb1437a722f1dd889c5a322c9954607f5edcf337bc3684a75a7e` | 97,217,739 |
| aarch64-windows     | [zig-aarch64-windows-0.16.0.zip](https://ziglang.org/download/0.16.0/zig-aarch64-windows-0.16.0.zip)               | `aee38316ee4111717900f45dd3130145c39289e105541d737eb8c5ed653c78ef` | 93,109,828 |
| x86-windows         | [zig-x86-windows-0.16.0.zip](https://ziglang.org/download/0.16.0/zig-x86-windows-0.16.0.zip)                       | `8aee7e8a8deb998ba96cb95d89aa5fcdf32933fdc67de51d280d9e4d7396f1a0` | 99,015,159 |
| aarch64-freebsd     | [zig-aarch64-freebsd-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-aarch64-freebsd-0.16.0.tar.xz)         | `0a441f50696a34cfb9f9a0b3c510fd49a56b18b364e03c26525cb7999959c969` | 51,137,568 |
| arm-freebsd         | [zig-arm-freebsd-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-arm-freebsd-0.16.0.tar.xz)                 | `78b2a7bfa74f504075dd4b5c00418347a21b893f0eae580cf4e56c553cf181f6` | 52,741,336 |
| powerpc64le-freebsd | [zig-powerpc64le-freebsd-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-powerpc64le-freebsd-0.16.0.tar.xz) | `46b3fa0239be42669d86ce8394f8de2d608a4f51e3e65cb8222bfd543b95e310` | 55,232,224 |
| riscv64-freebsd     | [zig-riscv64-freebsd-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-riscv64-freebsd-0.16.0.tar.xz)         | `aefbaea44f32bde07118f5522b7bb21de9967a6d09183e3e37b1f5be2c78f948` | 55,416,052 |
| x86_64-freebsd      | [zig-x86_64-freebsd-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-x86_64-freebsd-0.16.0.tar.xz)           | `390379bfaf6b89b001c6bb4035b8fcbc5c12193fd9fd5048c3a0fe39e5d1cf72` | 55,591,888 |
| aarch64-netbsd      | [zig-aarch64-netbsd-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-aarch64-netbsd-0.16.0.tar.xz)           | `4767425d72c779275ebbc5a6319f5a3c5d109664d3d8c880125d550e87d9d46a` | 51,104,512 |
| arm-netbsd          | [zig-arm-netbsd-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-arm-netbsd-0.16.0.tar.xz)                   | `07aaa403c18e9fa33687a3eb3109bb484a96aece95a4f6792a911d2eefac07c5` | 53,772,868 |
| x86-netbsd          | [zig-x86-netbsd-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-x86-netbsd-0.16.0.tar.xz)                   | `aa36c02caad52d92e6354baec16dd866642e64b7c30e4d515806c8296d65586f` | 58,792,260 |
| x86_64-netbsd       | [zig-x86_64-netbsd-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-x86_64-netbsd-0.16.0.tar.xz)             | `e235ca96f63034a009aca831c69394a1c14498a8e06ff5f358fc3fb4bed73dfb` | 55,533,332 |
| aarch64-openbsd     | [zig-aarch64-openbsd-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-aarch64-openbsd-0.16.0.tar.xz)         | `f3c868ccc1bc30e2d2b68128186b2153d86c3efc41190f4170a43024a3cd7809` | 51,564,888 |
| arm-openbsd         | [zig-arm-openbsd-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-arm-openbsd-0.16.0.tar.xz)                 | `33786d6487aaeca9f300e5a932d5ee5365d9254be0add44b3af8f6db8441ca2f` | 52,301,840 |
| riscv64-openbsd     | [zig-riscv64-openbsd-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-riscv64-openbsd-0.16.0.tar.xz)         | `ffb74aefa8184a4b886f8c0a9105db00ac9562d502330f4e764a7a49171e4f8e` | 55,734,756 |
| x86_64-openbsd      | [zig-x86_64-openbsd-0.16.0.tar.xz](https://ziglang.org/download/0.16.0/zig-x86_64-openbsd-0.16.0.tar.xz)           | `25b72946e8b2dde5c93bc03cbebeb17e4d90eea8040acce8bb78cefdeee97337` | 56,962,688 |

atau check aja di [ziglang.org/download/index.json](https://ziglang.org/download/index.json) dan di [ziglang.org/download/](https://ziglang.org/download/)
