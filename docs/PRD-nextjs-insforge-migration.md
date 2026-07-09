# PRD — Migrasi OfficeJok ke Next.js + InsForge

## Problem Statement

OfficeJok saat ini adalah prototype statis: seluruh halaman (`index.html`, `produk.html`, `produk-detail.html`, `keranjang.html`, `checkout.html`, `payment.html`, `admin.html`, dll) adalah React yang di-mount langsung di browser lewat Babel standalone, tanpa build step dan tanpa backend sungguhan. Semua "data" — katalog produk, cart, checkout, order, review, bahkan login admin — hidup di `localStorage` atau array JavaScript hardcoded di setiap file. Akibatnya:

- Tidak ada satu pun order pelanggan yang benar-benar tersimpan atau bisa dilacak tim produksi — data admin (`admin.html`) sepenuhnya terpisah dari alur checkout pelanggan.
- Pembayaran (modal "Snap") 100% palsu — selalu "berhasil" setelah 2 detik tanpa transaksi nyata.
- Ongkir memakai tarif flat per kurir yang tidak mencerminkan berat/jarak sebenarnya, dan daftar wilayah diketik manual.
- Review produk bisa ditulis siapa saja tanpa bukti pembelian.
- Admin adalah satu kredensial hardcoded (`admin`/`officejok2026`) di kode sisi klien — tidak aman dan tidak mendukung banyak staf.
- Halaman tidak server-rendered, sehingga SEO untuk halaman produk (penting untuk trafik organik ecommerce) lemah.

Pemilik bisnis butuh sistem ecommerce yang datanya nyata, pembayarannya nyata, ongkirnya akurat, dan bisa dioperasikan oleh tim (bukan satu orang dengan satu password di kode sumber).

## Solution

Bangun ulang OfficeJok sebagai aplikasi Next.js (App Router) dengan InsForge sebagai backend (database + auth), mempertahankan visual language yang sudah ada (ditulis ulang sebagai komponen React/TypeScript asli, bukan bundle `_ds_bundle.js` eksternal). Katalog & halaman detail produk server-rendered untuk SEO. Order dibuat pada saat checkout (bukan setelah bayar), dengan dua status independen (`payment_status`, `production_status`) yang mengikuti kenyataan bahwa pembayaran dan produksi adalah dua proses berbeda. Pembayaran memakai Midtrans Snap API sungguhan (credential sudah tersedia), ongkir memakai API Komerce sungguhan. Guest checkout tetap didukung; review dibatasi verified-purchase dengan mekanisme link unik agar tamu tanpa akun tetap bisa mereview. Admin panel mendukung multi-staff dengan role.

Model bisnis tetap **made-to-order murni** untuk rilis ini — fitur Barang Retur (stok terbatas dari retur yang dijual ulang) secara sadar **tidak** dibangun sekarang (lihat Out of Scope).

## User Stories

### Katalog & Detail Produk
1. Sebagai pengunjung, saya ingin melihat daftar Produk dengan filter Merek dan Material, sehingga saya bisa menemukan sarung jok yang cocok untuk kendaraan saya.
2. Sebagai pengunjung, saya ingin mencari Produk lewat kata kunci (nama merek/model/material), sehingga saya tidak perlu scroll seluruh katalog.
3. Sebagai pengunjung, saya ingin membuka halaman detail sebuah Produk dan melihat harga, spesifikasi, dan foto/visualnya, sehingga saya bisa memutuskan untuk membeli.
4. Sebagai pengunjung, saya ingin memilih Warna pada halaman detail Produk, sehingga saya tahu tampilan akhir sarung jok saya.
5. Sebagai pengunjung, saya ingin memilih Varian Kursi (kalau Produk punya lebih dari satu opsi jumlah baris kursi) dan melihat harga masing-masing opsi berubah, sehingga saya membayar sesuai konfigurasi kendaraan saya.
6. Sebagai pengunjung, saya ingin halaman katalog & detail produk cepat terindeks Google (server-rendered), sehingga calon pelanggan bisa menemukan OfficeJok lewat pencarian organik.
7. Sebagai pengunjung, saya ingin melihat Produk lain yang relevan di halaman detail, sehingga saya bisa membandingkan pilihan.

### Cart
8. Sebagai pengunjung, saya ingin menambahkan sebuah Item Pesanan (Produk + Warna + Varian Kursi) ke keranjang, sehingga saya bisa mengumpulkan beberapa pesanan sebelum checkout.
9. Sebagai pengunjung, saya ingin mengubah kuantitas atau menghapus Item Pesanan di keranjang, sehingga saya bisa mengoreksi pesanan sebelum checkout.
10. Sebagai pengunjung, saya ingin melihat badge jumlah item di ikon keranjang dari halaman mana pun, sehingga saya tahu status keranjang saya tanpa membukanya.

### Checkout & Order
11. Sebagai pengunjung (tanpa akun), saya ingin bisa checkout sebagai tamu dengan mengisi nama, WhatsApp, email, dan alamat, sehingga saya tidak wajib mendaftar hanya untuk membeli satu kali.
12. Sebagai pelanggan yang login, saya ingin form checkout terisi otomatis dari profil saya, sehingga proses checkout lebih cepat.
13. Sebagai pelanggan, saya ingin memilih kurir dan melihat ongkir aktual berdasarkan alamat tujuan (via API Komerce), sehingga saya tahu total biaya yang akurat sebelum bayar.
14. Sebagai pelanggan, saya ingin Order saya tercatat di sistem begitu saya submit form checkout (sebelum saya menyelesaikan pembayaran), sehingga pesanan saya tidak hilang kalau saya tertunda membayar.
15. Sebagai pelanggan, saya ingin membayar lewat Midtrans Snap (Virtual Account, QRIS, kartu kredit, dsb), sehingga saya punya banyak pilihan metode pembayaran yang familiar.
16. Sebagai pelanggan, saya ingin status pembayaran Order saya (`payment_status`) otomatis ter-update begitu Midtrans mengonfirmasi pembayaran (via webhook), sehingga saya tidak perlu menghubungi admin untuk konfirmasi manual.
17. Sebagai pelanggan, saya ingin melihat halaman konfirmasi setelah pembayaran berhasil, sehingga saya tahu pesanan saya diterima dan sedang diproses.
18. Sebagai pelanggan yang login, saya ingin melihat riwayat Order saya beserta `production_status` masing-masing, sehingga saya bisa memantau progres tanpa bertanya ke admin.

### Produksi & Operasional (Admin)
19. Sebagai Staff (role apa pun), saya ingin login dengan akun saya sendiri (bukan satu kredensial bersama), sehingga aktivitas tiap staf bisa dibedakan.
20. Sebagai Staff dengan role `owner`/`admin`, saya ingin melihat dashboard ringkasan (penjualan bulan ini, jumlah order per `production_status`, grafik mingguan), sehingga saya punya gambaran operasional cepat.
21. Sebagai Staff, saya ingin melihat daftar Order dalam bentuk tabel maupun kanban (dikelompokkan per `production_status`), sehingga saya bisa memilih tampilan yang sesuai kebutuhan.
22. Sebagai Staff, saya ingin memindahkan Order antar kolom `production_status` lewat drag-and-drop di kanban, sehingga update status cepat dilakukan.
23. Sebagai Staff dengan role `produksi`, saya ingin hanya bisa mengubah `production_status` dan nomor resi (bukan akses laporan/pengaturan), sehingga akses dibatasi sesuai tanggung jawab.
24. Sebagai Staff, saya ingin melihat detail sebuah Order (spesifikasi produksi, alamat pengiriman, ringkasan pembayaran) dalam satu panel, sehingga saya tidak perlu berpindah halaman.
25. Sebagai Staff, saya ingin memasukkan nomor resi pengiriman untuk sebuah Order, sehingga status "Siap Dikirim" punya bukti pengiriman.
26. Sebagai Staff, saya ingin mencetak Work Order (tanpa harga, untuk tim produksi) dan Invoice (dengan harga, untuk pelanggan) dari detail Order, sehingga dokumen fisik tersedia saat dibutuhkan.
27. Sebagai Staff, saya ingin tombol yang membuka WhatsApp dengan pesan update status pre-filled ke nomor pelanggan, sehingga saya bisa mengabari pelanggan secara manual tanpa mengetik ulang pesan.
28. Sebagai Staff dengan role `owner`/`admin`, saya ingin mengelola Produk (tambah, edit, nonaktifkan) beserta Warna dan Varian Kursinya, sehingga katalog bisa diperbarui tanpa deploy ulang kode.

### Review
29. Sebagai pelanggan yang Order-nya berstatus `production_status` = `selesai`, saya ingin menerima link review unik (via WhatsApp/email), sehingga saya bisa menulis review tanpa perlu login.
30. Sebagai pelanggan yang membuka link review unik, saya ingin form review yang sudah otomatis terhubung ke Order & Produk saya, sehingga saya tidak perlu mencari produk mana yang harus direview.
31. Sebagai pengunjung, saya ingin melihat rating rata-rata dan daftar review sebuah Produk (dengan badge "Pembelian Terverifikasi"), sehingga saya percaya review tersebut asli.
32. Sebagai sistem, review yang tidak berasal dari link unik yang valid (atau Order yang belum `selesai`) harus ditolak, sehingga tidak ada review palsu yang lolos.

## Implementation Decisions

- **Stack**: Next.js (App Router), InsForge sebagai backend (database + auth). Deployment target belum ditentukan di sesi ini — akan dikonfirmasi terpisah.
- **Produk / Varian**: `Produk` = kombinasi tetap Model Kendaraan + Material (material berbeda = baris katalog terpisah, bukan pilihan varian). `Varian Kursi` opsional per Produk, masing-masing punya harga sendiri yang menggantikan (bukan menambah) harga dasar. `Warna` selalu ada, tidak mempengaruhi harga. Istilah `config`/`configs` dari prototype lama digantikan `Varian Kursi` di seluruh kode & skema baru.
- **Item Pesanan**: Produk + Warna + Varian Kursi (jika ada) + qty + harga di-snapshot pada waktu Order dibuat (tidak mengikuti perubahan harga Produk setelahnya).
- **Order lifecycle**: Order dibuat pada submit form checkout (sebelum redirect ke pembayaran), bukan setelah pembayaran sukses. Lihat [ADR-0001](adr/0001-order-created-before-payment-with-split-status.md).
  - `payment_status`: `menunggu_pembayaran` → `dibayar` | `gagal` | `kedaluwarsa`
  - `production_status`: `baru` → `produksi` → `siap_kirim` → `selesai`, baru mulai bergerak dari `baru` setelah `payment_status` = `dibayar`.
- **Payment**: Midtrans Snap API sungguhan (bukan simulasi) — credential merchant sudah tersedia dari pemilik bisnis. Sandbox dipakai untuk development; Production key dipasang lewat environment variable saat siap live, tanpa perubahan kode. `payment_status` didorong oleh webhook notifikasi Midtrans. Lihat [ADR-0004](adr/0004-midtrans-integration.md).
- **Shipping**: Integrasi API **Komerce** (penerus RajaOngkir Basic) untuk ongkir real-time berdasarkan berat/tujuan dan data wilayah resmi (province/city/district by ID) — menggantikan tarif flat & daftar wilayah manual di prototype. Migrasi provider ongkir di masa depan memerlukan remapping ID wilayah. Lihat [ADR-0002](adr/0002-komerce-shipping-api.md).
- **Customer**: Akun opsional. Guest checkout tetap didukung penuh — Order tidak selalu terhubung ke akun Customer, hanya bila pelanggan login saat checkout.
- **Staff / Admin**: Multi-staff via InsForge Auth dengan role minimal `owner`/`admin` (akses penuh) dan `produksi` (hanya update `production_status` & nomor resi). Menggantikan kredensial hardcoded tunggal di prototype.
- **Review**: Dibatasi verified-purchase — hanya bisa ditulis untuk Order dengan `production_status` = `selesai`. Karena guest checkout diperbolehkan, verifikasi tidak selalu lewat akun: sistem mengirim link review unik per Order (bukan per akun) setelah Order `selesai`; link itu sendiri adalah bukti pembelian sehingga tamu bisa memakainya tanpa login.
- **Notifikasi WhatsApp**: Tetap manual via `wa.me` link berisi pesan pre-filled (update status, link review) — admin yang klik kirim. Bukan WhatsApp Business API otomatis (keputusan sadar untuk menghindari biaya per pesan & proses approval Meta di rilis ini).
- **Rendering**: Katalog & detail Produk server-rendered (SSR/ISR) via App Router untuk SEO. Komponen dipisah Server Components (data-fetching, konten statis) vs Client Components (interaktivitas: filter, pemilih varian, cart). Lihat [ADR-0003](adr/0003-server-rendered-catalog.md).
- **Design system**: Visual language prototype (warna, tipografi, spacing dari token CSS `_ds` dan komponen `_ds_bundle.js`: Button, Badge, FeatureCard, CTABand, LiveryBand, Footer) dipertahankan tapi ditulis ulang sebagai komponen React/TypeScript asli — bukan bundle eksternal yang di-load lewat `<script>` tag.
- **Barang Retur**: Secara eksplisit **belum** dimodelkan di skema data rilis ini — lihat Out of Scope. Jangan berasumsi ada tabel/stok retur.

## Testing Decisions

- Tes berfokus pada perilaku eksternal tiap seam (input → output/side effect yang teramati), bukan detail implementasi internal (mis. bukan menguji struktur komponen React, tapi menguji hasil render/HTML atau data yang tersimpan).
- **Seam 1 — Catalog Read**: Server Component yang mengambil Produk/Varian dari InsForge. Uji: filter Merek/Material menghasilkan daftar Produk yang benar; halaman detail Produk menampilkan harga yang berubah sesuai Varian Kursi/Warna yang dipilih; halaman render dengan konten produk di HTML awal (tanpa perlu JS jalan dulu) untuk memverifikasi SSR sungguhan.
- **Seam 2 — Order Lifecycle**: checkout → Order dibuat (`payment_status = menunggu_pembayaran`) → panggilan Midtrans Snap → webhook simulasikan callback sukses/gagal → verifikasi `payment_status` ter-update dan `production_status` mulai dari `baru` hanya setelah `dibayar` → admin update `production_status` → setelah `selesai`, verifikasi link review unik dibuat dan hanya valid untuk Order tsb. Ini seam paling kritis — uji end-to-end mencakup guest checkout maupun checkout dengan akun.
- **Seam 3 — Shipping Calculation**: pemanggilan API Komerce untuk daftar kurir & ongkir berdasarkan kombinasi asal-tujuan-berat. Uji dengan API Komerce di-mock (bukan API asli) untuk memverifikasi ongkir yang ditampilkan & total Order sesuai respons API, plus penanganan error (API down/timeout) tidak membuat checkout gagal total secara tidak jelas ke pelanggan.
- Tidak ada prior art pengujian di codebase saat ini (prototype tidak punya test suite sama sekali) — pola pengujian akan ditentukan mengikuti konvensi Next.js/InsForge yang dipilih tim saat implementasi dimulai.

## Out of Scope

- **Barang Retur & stok retur** — ditunda ke iterasi berikutnya secara eksplisit; tidak ada tabel/kolom stok di rilis ini.
- **WhatsApp Business API otomatis** — notifikasi tetap manual via `wa.me` link.
- **Deployment/hosting target** — belum dibahas di sesi ini, perlu keputusan terpisah.
- **Desain ulang visual/UX** — visual language prototype dipertahankan, bukan di-redesign.
- **Fitur retur/refund pembayaran** — mengikuti status Out of Scope Barang Retur di atas.

## Further Notes

- PRD ini disusun berdasarkan sesi grilling domain-modeling terhadap prototype statis (`index.html` dan seluruh file terkait: `produk.html`, `produk-detail.html`, `keranjang.html`/`cart-utils.js`, `checkout.html`, `payment.html`, `admin.html`, dll). Glosarium lengkap ada di [`CONTEXT.md`](../CONTEXT.md); keputusan arsitektur yang hard-to-reverse ada di `docs/adr/0001`–`0004`.
- Repo ini belum menjadi git repository dan belum terhubung ke issue tracker mana pun — PRD ini disimpan sebagai file lokal, bukan dipublikasikan ke tracker. Beri tahu jika ada tracker (mis. GitHub Issues, Linear) yang ingin dipakai.
- Tim produksi ("Potong & Jahit" di kanban admin) memakai istilah `production_status` yang sama dengan yang dilihat pelanggan di riwayat Order — pastikan label yang ditampilkan ke pelanggan tetap ramah (mis. "Sedang Diproduksi") walau nilai enum di database pakai istilah admin (`produksi`).
