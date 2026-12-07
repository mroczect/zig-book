# Sign, Exponent, dan Significand

[← Kembali ke Fundamentals](index.md)

Floating-point biner umumnya membagi bit menjadi tiga bagian konseptual:

1. **Sign**: tanda positif atau negatif.
2. **Exponent**: menentukan skala atau pangkat basis.
3. **Significand**: menyimpan digit signifikan dari nilai.

## Sign bit

Sign bit membedakan nilai positif dan negatif.

Secara konseptual:

- `0` menandakan positif;
- `1` menandakan negatif.

Terdapat detail penting: floating-point dapat memiliki positive zero dan negative zero. Keduanya membandingkan sama dengan `==`, tetapi bit sign-nya berbeda.

Lihat [Signed zero](../special-values/signed-zero.md).

## Exponent

Exponent menentukan skala nilai. Exponent memungkinkan format yang sama merepresentasikan nilai sangat kecil maupun sangat besar.

Exponent dalam format IEEE umumnya menggunakan bias, bukan menyimpan pangkat signed secara langsung.

Jangan menyamakan jumlah bit exponent dengan jumlah digit desimal yang akurat. Keduanya mengatur aspek berbeda.

## Significand

Significand menentukan precision atau jumlah digit biner signifikan.

Pada format binary16, binary32, binary64, dan binary128, leading bit untuk bilangan normal bersifat implicit. Karena itu, jumlah precision efektif satu bit lebih banyak daripada jumlah fraction bits yang terlihat.

## Model konseptual

Untuk bilangan normal, gambaran sederhananya:

\[
(-1)^s \times 1.fraction \times 2^{exponent-bias}
\]

Rumus detail khusus format memiliki aturan tersendiri untuk exponent khusus, subnormal, nol, infinity, dan NaN.

## Mengapa penting?

- Bit sign berkaitan dengan tanda dan signed zero.
- Exponent berkaitan dengan range.
- Significand berkaitan dengan precision.

Perbedaan ini menjelaskan mengapa dua float dapat memiliki range mirip tetapi precision berbeda, atau precision sama tetapi range berbeda.
