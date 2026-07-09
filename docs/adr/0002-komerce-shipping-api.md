# Ongkir & data wilayah pakai Komerce, bukan RajaOngkir lama atau data statis

Status: accepted

Prototype punya ongkir flat per kurir dan daftar provinsi/kota hardcoded manual — tidak akurat untuk perhitungan berat/jarak sebenarnya. Kami memutuskan mengintegrasikan **Komerce** (penerus RajaOngkir Basic) untuk ongkir real-time dan data wilayah resmi (province/city/district by ID), alih-alih tetap pakai data statis atau RajaOngkir versi lama yang sudah digantikan. Ini berarti ID wilayah pengiriman mengikuti skema Komerce, bukan nama provinsi/kota bebas seperti di prototype — migrasi ke provider ongkir lain nantinya perlu remapping ID wilayah.
