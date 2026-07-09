# OfficeJok — Domain Glossary

## Business model

OfficeJok adalah bisnis **made-to-order** (custom manufacturing): sarung jok dibuat setelah pesanan masuk, bukan dijual dari stok gudang. Setiap Order otomatis masuk antrian produksi.

Ada satu pengecualian: **Barang Retur** — unit yang telah diproduksi lalu dikembalikan pelanggan, dan dijual ulang sebagai stok terbatas (semacam produk obralan/clearance). Ini satu-satunya sumber "stok" dalam sistem.

**Status: Retur & Stok Retur ditunda ke iterasi berikutnya.** Fokus tahap awal adalah alur made-to-order inti (katalog → cart → order → payment → produksi admin). Model retur akan didefinisikan setelah alur inti solid — jangan berasumsi ada tabel/stok retur di skema awal.

## Terms

### Produk
Satu baris katalog, didefinisikan sebagai kombinasi tetap **Model Kendaraan + Material**. Material tidak bisa diganti-ganti oleh pelanggan — jika OfficeJok ingin menjual model kendaraan yang sama dalam material berbeda (mis. Avanza dalam PU Leather *dan* Nappa Leather), itu adalah **dua Produk terpisah** di katalog, masing-masing dengan variannya sendiri.

Contoh: "Toyota Avanza/Veloz — PU Leather" adalah satu Produk.

### Varian Kursi
Opsi jumlah baris kursi untuk sebuah Produk (mis. "5-Seater (2 Baris)" vs "7-Seater (3 Baris)"). **Opsional** — hanya Produk untuk kendaraan dengan beberapa versi baris kursi yang punya Varian Kursi (mis. Avanza/Veloz, Fortuner/Rush, Terios/Xenia). Setiap Varian Kursi punya harganya sendiri (menggantikan harga dasar Produk, bukan menambahnya).

Catatan istilah lama: disebut `config`/`configs` di kode prototype — istilah ini digantikan oleh "Varian Kursi".

### Warna
Opsi warna untuk sebuah Produk. Selalu ada (tidak opsional), tidak mempengaruhi harga.

### Item Pesanan
Satu baris di dalam Order = Produk + Warna + Varian Kursi (jika ada) + kuantitas + harga pada saat pemesanan (harga di-snapshot, tidak mengikuti perubahan harga Produk setelahnya).

### Order
Dibuat pada saat pelanggan submit form checkout (sebelum pembayaran) — bukan setelah pembayaran sukses. Punya dua field status independen:

- **payment_status**: `menunggu_pembayaran` → `dibayar` | `gagal` | `kedaluwarsa`
- **production_status**: `baru` → `produksi` → `siap_kirim` → `selesai` (baru mulai bergerak dari `baru` setelah `payment_status` = `dibayar`)

Lihat [ADR-0001](docs/adr/0001-order-created-before-payment-with-split-status.md) untuk alasan pemisahan ini.

### Customer
Pelanggan yang checkout. **Akun opsional** — checkout sebagai tamu (guest) tetap diperbolehkan tanpa akun; login/daftar hanya untuk menyimpan riwayat pesanan & mempercepat checkout berikutnya. Order tidak selalu terhubung ke akun Customer — hanya jika pelanggan login saat checkout.

### Staff
Pengguna internal (bukan Customer) yang mengakses admin panel. Multi-akun dengan peran (role), minimal `owner`/`admin` (akses penuh) dan `produksi` (hanya update status produksi & resi). Bukan lagi satu kredensial hardcoded seperti prototype.

### Review
Terikat ke **verified purchase** — hanya bisa ditulis untuk Order dengan `production_status` = `selesai`. Karena guest checkout diperbolehkan (lihat term Customer), verifikasi tidak selalu lewat akun: begitu Order `selesai`, sistem mengirim **link review unik** (via WhatsApp/email) yang terhubung langsung ke Order tsb — pelanggan tamu bisa memakainya tanpa login, karena link itu sendiri adalah bukti pembelian.

## Business model — status catatan

Made-to-order murni untuk tahap ini. Konsep **Barang Retur** (stok terbatas dari retur yang dijual ulang) sudah diidentifikasi sebagai bagian nyata dari bisnis, tapi modelnya **ditunda ke iterasi berikutnya** — lihat bagian "Business model" di atas.
