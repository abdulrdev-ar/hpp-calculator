# 💰 Kalkulator HPP UMKM

<div align=\"center\">
  
![Kalkulator HPP Preview](https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1200&auto=format&fit=crop)

**Hitung Harga Pokok Produksi & Harga Jual dengan Akurat, Cepat, dan Gratis.**  
Modern • Open Source • Production-Ready • Mobile-First

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Built with React](https://img.shields.io/badge/Built%20with-React-blueviolet)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Powered%20by-Vite-646CFF)](https://vitejs.dev/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED)](https://www.docker.com/)

</div>

---

## 📖 Apa Ini?

**Kalkulator HPP UMKM** adalah aplikasi web modern yang dirancang khusus untuk membantu pelaku usaha mikro, kecil, dan menengah menghitung **Harga Pokok Produksi (HPP)** serta menentukan **harga jual yang ideal** secara real-time.

Aplikasi ini dibangun dengan arsitektur yang bersih, performa tinggi, dan antarmuka yang premium. Tidak ada template generik, tidak ada iklan, dan tidak ada data yang dikirim ke server manapun. Semua perhitungan berjalan 100% di browser Anda.

### ✨ Fitur Utama
- 🔢 **Kalkulasi Real-Time** → Input biaya, lihat HPP & harga jual langsung update
- 📦 **Kategori Modular** → Bahan Baku, Tenaga Kerja, Overhead (bisa ditambah/hapus sesuai kebutuhan)
- 📊 **Simulasi Markup & Diskon** → Lihat dampak promo terhadap profit & margin
- 🌐 **SEO-Optimized** → Siap di-deploy sebagai tool publik atau landing page bisnis
- 📱 **Mobile-First & Responsive** → Nyaman dipakai di laptop, tablet, maupun smartphone
- 🐳 **Docker-Ready** → Tinggal `docker compose up`, langsung jalan di mana saja

---

## 🎯 Tujuan & Target Pengguna

| Aspek | Penjelasan |
|-------|------------|
| **🎯 Tujuan** | Menghilangkan kebingungan UMKM dalam menghitung biaya produksi yang sebenarnya, mencegah *underpricing* (jual rugi), dan memberikan landasan data untuk penetapan harga yang sehat & berkelanjutan. |
| **👥 Untuk Siapa?** | - Pemilik usaha kuliner & F&B<br>- Penjahit, konveksi, & apparel<br>- Pengrajin, kerajinan tangan, & produk handmade<br>- Manufaktur ringan & produk fisik<br>- Freelancer yang menjual produk nyata |

---

## 📐 Basis Rumus & Validitas

Rumus yang digunakan **bukan rumus custom**, melainkan mengadopsi standar akuntansi biaya internasional yang diakui secara global, lalu disederhanakan agar mudah dipahami UMKM Indonesia.

| Komponen | Definisi Akuntansi | Sumber Resmi |
|----------|-------------------|--------------|
| **HPP = Bahan Baku Langsung + Tenaga Kerja Langsung + Overhead Pabrik** | Standar pencatatan biaya produksi (Product Costing) | [IAS 2 (IFRS) - Inventories](https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/)<br>[US GAAP ASC 330 - Inventory](https://www.fasb.org/us-gaap/current/asc/330) |
| **HPP per Unit = Total HPP ÷ Jumlah Produksi** | Normalisasi biaya agregat ke satuan produk | Horngren's Cost Accounting, Ch. 3 |
| **Harga Jual = HPP × (1 + Markup %)** | Strategi pricing untuk menutup OPEX & target laba | OJK Panduan Harga Jual UMKM |
| **Margin Laba = (Profit ÷ Harga Jual) × 100%** | Metrik efisiensi penjualan vs biaya produksi | Garrison & Noreen, Managerial Accounting |

> ✅ **Catatan:** Kalkulator ini menghitung **Gross Profit (Laba Kotor)**. Untuk Net Profit, biaya operasional bisnis (marketing, gaji admin, sewa kantor, pajak) harus dipisah di pembukuan utama. Pemisahan ini disengaja agar analisis efisiensi produksi tidak terdistorsi.

---

## 🛠️ Requirements

Sebelum menjalankan proyek ini, pastikan lingkungan Anda memenuhi:

| Requirement | Versi Minimal | Keterangan |
|-------------|---------------|------------|
| 🟢 Node.js | `v22.x` atau lebih baru | Runtime JavaScript |
| 🟣 pnpm | `v9.x` atau lebih baru | Package manager (lebih cepat & hemat disk) |
| 🐳 Docker & Docker Compose | `v20.x`+ & `v2.x`+ | Opsional, untuk deployment instan |
| 🌐 Browser Modern | Chrome 100+, Firefox 100+, Safari 15+ | Mendukung ES6+ & Tailwind |

---

## 🚀 Cara Menjalankan

### 📦 Persiapan Awal (Wajib)
```bash
# 1. Clone repository
git clone https://github.com/username/hpp-calculator.git
cd hpp-calculator

# 2. Generate lockfile (Docker butuh ini untuk build deterministik)
pnpm install

# 3. Siapkan environment (opsional, tapi disarankan untuk SEO/canonical)
cp .env.example .env
# Edit VITE_BASE_URL sesuai domain atau localhost yang Anda gunakan
```

---

### 🐳 Via Docker (Recommended)
Cocok untuk deployment, testing cross-environment, atau sharing ke tim tanpa install dependencies lokal.

```bash
# Build & jalankan container
docker compose up --build -d

# Aplikasi siap diakses di:
# 🌐 http://localhost:8080

# Stop & bersihkan
docker compose down
```
> 💡 `pnpm install` tetap wajib dijalankan sekali di awal agar `pnpm-lock.yaml` tersedia. Docker akan menggunakan file ini untuk menginstall dependencies secara konsisten di dalam container.

---

### 💻 Via Manual Development
Cocok untuk pengembangan fitur, debugging, atau modifikasi langsung.

```bash
# Install dependencies (jika belum)
pnpm install

# Jalankan development server di port 8080
pnpm dev

# Aplikasi siap diakses di:
# 🌐 http://localhost:8080

# Untuk build production lokal:
pnpm build
pnpm preview --port 8080
```

---

## ⚙️ Environment Variables

| Variabel | Default | Fungsi |
|----------|---------|--------|
| `VITE_BASE_URL` | `http://localhost:8080` | Basis URL untuk SEO, canonical link, Open Graph, & JSON-LD |

> 🔒 Tidak ada secret key atau API key yang dibutuhkan. Aplikasi ini 100% client-side.

---

## 🤝 Open Source & Respect

Proyek ini dirilis dengan lisensi **MIT** agar dapat digunakan, dimodifikasi, dan didistribusikan secara bebas oleh siapa saja. Namun, sebagai sesama developer dan pendiri usaha, saya meminta sedikit **respect & good practice**:

- 🌟 Berikan **star** jika proyek ini membantu Anda atau tim Anda
- 📝 Jika menggunakan di produk/komersial, cantumkan credit kecil ke repo asli
- 🐛 Jumpa bug atau ingin tambah fitur? Silakan buka **Issue** atau submit **Pull Request**
- 🚫 Jangan menghapus lisensi, author credit, atau atribusi di file inti
- 💬 Diskusi sehat & constructive feedback selalu diterima dengan baik

Open source tumbuh dari rasa saling menghargai. Mari jaga ekosistem ini tetap sehat.

---

## Lisensi

MIT © Kalkulator HPP Kontributor