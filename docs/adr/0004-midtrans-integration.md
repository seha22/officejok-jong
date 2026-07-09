# Integrasi Midtrans Snap sungguhan (bukan simulasi), mulai dari Sandbox

Status: accepted

Awalnya kami merencanakan `payment_status` disimulasikan dulu tanpa API gateway sungguhan. Keputusan ini direvisi: pemilik bisnis sudah punya credential Midtrans, jadi integrasi Midtrans Snap API dipasang langsung — bukan simulasi. Development & testing memakai credential **Sandbox**; credential **Production** dipasang terpisah lewat environment variable saat siap live, tanpa perubahan kode. Transisi `payment_status` (`menunggu_pembayaran`→`dibayar`/`gagal`/`kedaluwarsa`, lihat [ADR-0001](0001-order-created-before-payment-with-split-status.md)) didorong oleh webhook notifikasi Midtrans, bukan tombol simulasi.
