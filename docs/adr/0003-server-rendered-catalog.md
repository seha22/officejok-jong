# Katalog & halaman detail produk server-rendered via Next.js App Router

Status: accepted

Prototype adalah SPA murni client-side (React di-mount di browser lewat Babel standalone, tanpa SSR) — search engine kesulitan mengindeks halaman produk dan render awal menunggu JS. Karena SEO organik untuk halaman produk penting bagi bisnis ecommerce ini, kami memutuskan halaman katalog & detail produk di-render di server (SSR/ISR) menggunakan Next.js App Router: data produk diambil dari InsForge di server, HTML lengkap dikirim ke browser sebelum hidrasi. Ini berarti komponen harus dipisah jadi Server Components (data-fetching, konten statis) dan Client Components (interaktivitas: filter, pemilih warna/varian, cart) — bukan migrasi langsung "port semua jadi client component" yang lebih mudah tapi mempertahankan kelemahan SEO prototype.
