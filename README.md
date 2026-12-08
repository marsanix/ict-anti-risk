# 🛡️ Raksana AI — Anti-Scam & Risk Advisor

[![Python Version](https://img.shields.io/badge/python-3.8%2B-blue.svg)](https://www.python.org/)
[![Status](https://img.shields.io/badge/status-production--ready-brightgreen.svg)]()
[![Privacy](https://img.shields.io/badge/compliance-UU_PDP_No.27/2022-success.svg)]()
[![Deterministic Engine](https://img.shields.io/badge/engine-deterministic_rule_based-orange.svg)]()
[![Test Suite](https://img.shields.io/badge/tests-30%2F30_passed_(100%25)-brightgreen.svg)]()

> **Raksana AI** adalah sistem pertahanan keamanan digital cerdas yang dirancang untuk melindungi masyarakat, pelaku UMKM, dan pegiat ekonomi digital di Indonesia dari berbagai ancaman penipuan (*scam*), *phishing*, bukti transfer palsu, dan rekayasa sosial (*social engineering*).

---

## 🌟 Keunggulan Utama

1. **⚡ Penilaian Risiko Deterministik (Tanpa Risiko Halusinasi)**
   - Menggunakan sistem pembobotan matematis tetap (skor kumulatif maksimal **20**) berdasarkan 5 indikator utama.
   - Tidak bergantung pada model LLM untuk penentuan skor risiko, sehingga hasil analisis **100% konsisten, transparan, cepat (<10 ms), dan dapat diaudit secara hukum**.
2. **🔒 Kepatuhan Penuh Terhadap UU PDP (Undang-Undang No. 27 Tahun 2022)**
   - **Sanitasi PII Otomatis**: Menyensor nomor rekening bank, nomor ponsel/WhatsApp, email, dan kode OTP sebelum diproses.
   - **Stateless Backend**: Server web dan bot tidak menyimpan teks percakapan pengguna ke basis data manapun.
   - **Penyimpanan Lokal Berbasis Persetujuan**: Riwayat analisis hanya disimpan di *LocalStorage* peramban pengguna atas izin eksplisit (*consent*).
3. **🏢 Kamus 12 Brand Resmi Terkemuka di Indonesia**
   - Memvalidasi domain secara silang terhadap entitas resmi: Tokopedia, Shopee, Blibli, Bukalapak, GoFood/GrabFood, GoPay, OVO, Bank Mandiri, BCA, BNI, CIMB Niaga, dan Bank Central Asia.
4. **📄 Fitur Ekspor Lembar Bukti Laporan Scam (PDF)**
   - Memungkinkan korban mencetak laporan bukti hasil evaluasi keamanan digital lengkap dengan nomor referensi pelaporan untuk diserahkan ke pihak Bank atau Kepolisian (Siber Polri).
5. **🌐 Akses Fleksibel Multi-Kanal**
   - Tersedia via **Antarmuka Web Responsif** (desktop & ponsel), **Bot Telegram Mandiri** (`telegram_bot.py`), dan **Hermes Agent Skill CLI**.

---

## 🧭 Struktur Direktori Proyek

```
ict-anti-risk/
├── app.py                      # Server Backend Flask & REST API (/api/analyze, /api/brands)
├── narrative.py                # Narasi AI opsional via Hermes Agent API (skor tetap deterministik)
├── telegram_bot.py             # Layanan Bot Telegram mandiri (Zero external dependencies)
├── test_backend.py             # Test suite otomatis untuk API Flask & Router HTTP
├── test_narrative.py           # Test integrasi narasi Hermes dengan fake API server
├── .env.example                # Contoh konfigurasi environment (Hermes API server)
├── requirements.txt            # Daftar pustaka Python yang dibutuhkan
├── Dockerfile                  # Resep image production (Gunicorn, non-root, healthcheck)
├── docker-compose.yml          # Konfigurasi menjalankan container dengan satu perintah
├── .dockerignore               # Pengecualian build context (venv, cache, .git, file OS)
├── DOCKER.md                   # Panduan build, run, dan publish image ke Docker Hub
├── README.md                   # Dokumentasi teknis utama (file ini)
├── PANDUAN_DEMO_PRESENTASI.md  # Naskah panduan skenario demo presentasi kelompok
│
├── fraud-detection/            # Core Engine & Hermes Agent Skill Directory
│   ├── analyze.py              # Mesin evaluasi aturan deterministik & PII masking
│   ├── domains.json            # Kamus domain resmi brand Indonesia
│   ├── 30_cases.json           # Dataset uji 30 kasus riil ragam modus penipuan
│   ├── test_all.py             # Script pengujian 30 kasus komprehensif & uji PII masking
│   ├── architecture.md         # Spesifikasi arsitektur teknis lengkap sistem
│   ├── DESCRIPTION.md          # Deskripsi resmi kapabilitas modul
│   ├── SKILL.md                # Kontrak metadata skill integrasi Hermes Agent
│   └── laporan_proyek.md       # Laporan akhir proyek kelompok
│
├── templates/
│   └── index.html              # Template antarmuka web (Analyzer, Dashboard, History, Export PDF)
│
└── static/
    ├── css/
    │   └── style.css           # Desain antarmuka modern & tata letak lembar cetak laporan
    └── js/
        └── main.js             # Logika interaktif Web UI, LocalStorage, dan print report handler
```

---

## 🧮 Rumus & Pembobotan Indikator Risiko

Sistem mengevaluasi 5 pilar indikator dengan bobot tetap:

| Indikator Risiko | Bobot | Kata Kunci & Pola Pemicu |
|---|:---:|---|
| **Permintaan Kredensial Sensitif** | **+5** | `otp`, `password`, `pin`, `kode`, `kredensial`, `verifikasi` |
| **Domain Mismatch (Bukan Resmi)** | **+5** | Domain tidak cocok dengan kamus resmi atau ada klaim rekening/finansial |
| **Domain Mencurigakan (TLD Berisiko)** | **+3** | Ekstensi domain murah: `.info`, `.xyz`, `.top`, `.club`, `.online`, `.site`, `.space` |
| **Tekanan Waktu / Ancaman** | **+2** | `segera`, `cepat`, `damping`, `10 menit`, `24 jam`, `urgent`, `diberhentikan` |
| **Manipulasi Urgensi / Emosional** | **+2** | `harap`, `tolong`, `bangkit`, `darurat`, `critical`, `segera action` |

### Klasifikasi Tingkat Risiko (*Risk Level*):
- **0 – 3 poin**: **RENDAH (Aman)** — Karakteristik penipuan tidak terdeteksi.
- **4 – 10 poin**: **SEDANG (Waspada)** — Terdeteksi indikasi manipulasi urgensi, desakan, atau tautan mencurigakan.
- **11 – 20 poin**: **TINGGI (Bahaya / Scam)** — Terdeteksi upaya pencurian OTP/PIN, manipulasi perbankan, atau phishing.

---

## 🚀 Panduan Instalasi & Eksekusi

### Prasyarat
- Python versi **3.8** atau yang lebih baru.
- Koneksi internet (hanya untuk instalasi awal Flask).

---

### A. Panduan Menjalankan di macOS / Linux

```bash
# 1. Masuk ke direktori proyek
cd ict-anti-risk

# 2. Buat virtual environment
python3 -m venv venv

# 3. Aktifkan virtual environment
source venv/bin/activate

# 4. Pasang dependensi
pip install -r requirements.txt

# 5. Jalankan server web
python3 app.py
```
Buka peramban di: `http://127.0.0.1:5000`

---

### B. Panduan Menjalankan di Windows (Command Prompt / PowerShell)

#### Menggunakan Command Prompt (CMD):
```cmd
:: 1. Masuk ke direktori proyek
cd ict-anti-risk

:: 2. Buat virtual environment
python -m venv venv

:: 3. Aktifkan virtual environment
venv\Scripts\activate.bat

:: 4. Pasang dependensi
pip install -r requirements.txt

:: 5. Jalankan aplikasi web
python app.py
```

#### Menggunakan Windows PowerShell:
```powershell
# 1. Masuk ke direktori proyek
cd ict-anti-risk

# 2. Buat virtual environment
python -m venv venv

# 3. Aktifkan virtual environment
# Jika ada error script execution policy, jalankan: Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate.ps1

# 4. Pasang dependensi
pip install -r requirements.txt

# 5. Jalankan aplikasi web
python app.py
```
Akses di browser: `http://127.0.0.1:5000`

### C. Menjalankan dengan Docker (Direkomendasikan untuk Deploy)

Pastikan Docker Desktop / Docker Engine sudah berjalan.

```bash
# 1. Build image
docker build -t raksana-ai:1.0.0 .

# 2. Jalankan container
docker run -d --name raksana-ai -p 5000:5000 --restart unless-stopped raksana-ai:1.0.0
```

Atau dengan Docker Compose:

```bash
docker compose up -d --build
```

Akses di browser: `http://127.0.0.1:5000` — cek kesehatan layanan di `http://127.0.0.1:5000/api/health`.

Untuk mem-publish image ke Docker Hub, lihat panduan lengkap di **[`DOCKER.md`](DOCKER.md)**.

### D. Integrasi Narasi AI dengan Hermes Agent (Opsional)

Secara default aplikasi berjalan **tanpa AI**: skor, level, indikator, dan rekomendasi berasal dari mesin aturan deterministik. Jika Anda ingin kalimat hasil analisis disusun ulang oleh AI, aplikasi dapat dihubungkan ke **Hermes Agent API server** (OpenAI-compatible). Hermes **tidak** mengubah skor — ia hanya memperhalus bahasanya. Bila Hermes mati/tidak dikonfigurasi, aplikasi tetap berfungsi normal (`narrative: null`).

1. Aktifkan API server di sisi Hermes (port default `8642`):

```bash
export API_SERVER_ENABLED=true
export API_SERVER_HOST=0.0.0.0
export API_SERVER_PORT=8642
export API_SERVER_KEY="rahasia-panjang-anda"
hermes gateway
```

2. Salin `.env.example` menjadi `.env`, lalu isi:

```dotenv
HERMES_BASE_URL=http://host.docker.internal:8642/v1
HERMES_API_KEY=rahasia-panjang-anda
HERMES_MODEL=hermes-agent
```

3. Jalankan ulang aplikasi (Docker: `docker compose up -d --build`). Cek dengan:

```bash
curl http://localhost:5000/api/health   # "hermes_narrative": true
```

Respons `/api/analyze` akan menyertakan field `narrative`, `narrative_engine`, dan `narrative_model`. Detail lengkap ada di **[`DOCKER.md`](DOCKER.md)**.

> 🔒 Hanya teks yang sudah tersanitasi (PII masked) yang dikirim ke Hermes. Teks mentah pengguna tidak pernah meninggalkan server.

---

## 🤖 Menjalankan Telegram Bot Mandiri (`telegram_bot.py`)

Bot Telegram dibangun menggunakan pustaka standar Python (`urllib.request`) sehingga **tidak membutuhkan instalasi modul eksternal tambahan**.

### 1. Menjalankan Mode Live (Terhubung ke Telegram):
Dapatkan token bot dari [@BotFather](https://t.me/BotFather) di Telegram, lalu jalankan:

```bash
# macOS / Linux
export TELEGRAM_BOT_TOKEN="123456789:ABCDefGhIJKlmNoPQRstUVwxyz"
python3 telegram_bot.py

# Windows (Command Prompt)
set TELEGRAM_BOT_TOKEN="123456789:ABCDefGhIJKlmNoPQRstUVwxyz"
python telegram_bot.py

# Windows (PowerShell)
$env:TELEGRAM_BOT_TOKEN="123456789:ABCDefGhIJKlmNoPQRstUVwxyz"
python telegram_bot.py
```

### 2. Menjalankan Mode Demo / Simulasi (Tanpa Perlu Token Bot):
Untuk keperluan demonstrasi di hadapan dosen/penguji tanpa koneksi Telegram aktif:
```bash
python telegram_bot.py --demo
```

---

## 🧪 Menjalankan Pengujian Otomatis (Test Suites)

Proyek ini dilengkapi 3 rangkaian pengujian otomatis independen:

### 1. Uji Backend REST API & Router HTTP
Menguji kepatuhan status code, penolakan input kosong/salah, sanitasi error 500/404, dan konsistensi respon:
```bash
python test_backend.py
```
*(Hasil: 8/8 Pengujian Lolos — 100% SUKSES)*

### 2. Uji 30 Kasus Riil Modus Penipuan Indonesia & Sanitasi PII
Menguji 30 kasus riil (Phishing Bank, Kurir APK, Hadiah E-commerce, Loker Like & Share, Bukti Transfer Palsu UMKM, Pinjol, dan Pesan Normal):
```bash
python fraud-detection/test_all.py
```
*(Hasil: 30/30 Kasus Lolos — Akurasi 100.00% & PII Masking Terverifikasi)*

### 3. Uji Integrasi Narasi Hermes Agent
Menguji pemanggilan Hermes API server, pengiriman Bearer token, pemakaian teks yang sudah di-mask (bukan teks mentah), serta fallback saat Hermes mati — memakai server tiruan lokal sehingga tidak memerlukan Hermes asli:
```bash
python test_narrative.py
```
*(Hasil: Semua pemeriksaan lolos, termasuk skor deterministik yang tidak berubah)*

---

## 📑 Panduan Skenario Presentasi
Panduan lengkap langkah demi langkah demo aplikasi serta *cheat sheet* jawaban pertanyaan teknis dari dosen penguji dapat dibaca pada:  
👉 **[PANDUAN_DEMO_PRESENTASI.md](file:///Users/mafasyafa.annisa/Documents/ict-anti-risk/PANDUAN_DEMO_PRESENTASI.md)**

---

## 📜 Lisensi & Kepatuhan
- **Lisensi**: MIT License
- **Kepatuhan Regulasi**: UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP Republik Indonesia)
