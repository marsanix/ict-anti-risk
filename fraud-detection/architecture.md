# Technical Documentation: AI Fraud Detection System Architecture (Raksana AI)

## 1. System Overview

**Raksana AI (Anti-Scam & Risk Advisor)** adalah sistem deteksi penipuan dan mitigasi risiko transaksi digital yang dirancang untuk melindungi masyarakat umum dan pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) di Indonesia. Sistem ini mengintegrasikan mesin analisis risiko deterministik berbasis aturan (_rule-based pattern matching_) yang dapat dijalankan sebagai modul mandiri, layanan Web Flask, Bot Telegram, maupun ekstensi keahlian (_skill_) pada framework Hermes Agent.

### Filosofi Desain Kunci:
- **Zero LLM Dependency for Scoring**: Penilaian skor risiko (0–20) dan klasifikasi level risiko dihitung secara 100% deterministik tanpa memanggil model bahasa besar (LLM). Hal ini menjamin:
  - **Bebas Halusinasi**: Hasil penilaian tidak akan berubah-ubah antar eksekusi.
  - **Transparansi & Auditabilitas**: Setiap poin (+5, +3, +2) dapat dilacak langsung ke aturan kode sumber.
  - **Efisiensi Sumber Daya**: Waktu respons inferensi instan (<10 milidetik) dan tidak memerlukan GPU atau kuota API berbayar.
- **Privacy by Design & Kepatuhan UU PDP**: Mengimplementasikan sanitasi data sensitif (PII Masking) di awal aliran data sebelum analisis dilakukan, serta mekanisme penyimpanan riwayat murni di sisi peramban pengguna (*client-side local storage*) dengan persetujuan eksplisit (*consent-based*).

---

## 2. Infrastructure Architecture & Multi-Layer Topology

Arsitektur sistem Raksana AI terbagi menjadi 4 lapisan utama:

```
┌───────────────────────────────────────────────────────────────────────────────┐
│                           1. PRESENTATION LAYER                               │
│  ┌────────────────────────┐  ┌────────────────────────┐  ┌──────────────────┐ │
│  │   Web Browser (HTML5)  │  │   Telegram Client Bot  │  │   Hermes CLI     │ │
│  │   (Desktop / Mobile)   │  │   (@RaksanaAiBot)      │  │   (Terminal/Dev) │ │
│  └───────────┬────────────┘  └───────────┬────────────┘  └────────┬─────────┘ │
└──────────────┼───────────────────────────┼────────────────────────┼───────────┘
               │ HTTP / JSON               │ HTTPS Polling/Webhook  │ Python API
┌──────────────┼───────────────────────────┼────────────────────────┼───────────┐
│              ▼                           ▼                        ▼           │
│                           2. SERVICE & ADAPTER LAYER                          │
│  ┌────────────────────────┐  ┌────────────────────────┐  ┌──────────────────┐ │
│  │   Flask Web Server     │  │   Telegram Bot Service │  │  Hermes Gateway  │ │
│  │   (app.py / REST API)  │  │   (telegram_bot.py)    │  │  (Skill Executor)│ │
│  │   - GET /              │  │   - /start, /help      │  │  - CLI Adapter   │ │
│  │   - POST /api/analyze  │  │   - Message filter     │  │  - Session Mgr   │ │
│  │   - GET /api/brands    │  │   - Markdown renderer  │  │                  │ │
│  └───────────┬────────────┘  └───────────┬────────────┘  └────────┬─────────┘ │
└──────────────┼───────────────────────────┼────────────────────────┼───────────┘
               │                           │                        │
               └───────────────────────────┼────────────────────────┘
                                           │ Direct Python Call
┌──────────────────────────────────────────┼────────────────────────────────────┐
│                                          ▼                                    │
│                           3. SKILL & ORCHESTRATION LAYER                      │
│  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  │  fraud-detection Module Directory                                       │  │
│  │  ├── analyze.py        → Fungsi inti analyze() & masking               │  │
│  │  ├── domains.json      → Kamus domain resmi brand Indonesia             │  │
│  │  ├── 30_cases.json     → Dataset uji 30 kasus riil ragam modus          │  │
│  │  ├── SKILL.md          → Kontrak metadata keahlian Hermes Agent         │  │
│  │  └── laporan_proyek.md → Dokumentasi teknis & evaluasi proyek           │  │
│  └───────────────────────────────────────┬─────────────────────────────────┘  │
└──────────────────────────────────────────┼────────────────────────────────────┘
                                           │
┌──────────────────────────────────────────┼────────────────────────────────────┐
│                                          ▼                                    │
│                           4. DETERMINISTIC CORE ENGINE                        │
│  ┌─────────────────────────────────────────────────────────────────────────┐  │
│  │  Alur Evaluasi Aturan Matematis Tetap (Max Skor 20)                     │  │
│  │  ┌───────────────────────────────────────────────────────────────────┐  │  │
│  │  │ [1] PII Masker (Regex): Rekening, HP, Email, OTP, PIN             │  │  │
│  │  ├───────────────────────────────────────────────────────────────────┤  │  │
│  │  │ [2] URL & Domain Extractor (Regex URL Parsing)                    │  │  │
│  │  ├───────────────────────────────────────────────────────────────────┤  │  │
│  │  │ [3] Evaluasi 5 Indikator Risiko:                                   │  │  │
│  │  │     • Permintaan Kredensial Sensitif (OTP/PIN/Password)  -> +5    │  │  │
│  │  │     • Domain Mismatch vs Kamus Brand Resmi              -> +5    │  │  │
│  │  │     • Domain Mencurigakan / TLD Berisiko (.info, .xyz)   -> +3    │  │  │
│  │  │     • Tekanan Waktu / Ancaman Pemblokiran                -> +2    │  │  │
│  │  │     • Manipulasi Urgensi / Tekanan Psikologis            -> +2    │  │  │
│  │  ├───────────────────────────────────────────────────────────────────┤  │  │
│  │  │ [4] Penjumlahan Skor: min(Total, 20)                              │  │  │
│  │  ├───────────────────────────────────────────────────────────────────┤  │  │
│  │  │ [5] Klasifikasi Risiko: RENDAH (0-3) | SEDANG (4-10) | TINGGI (11-20) │  │
│  │  ├───────────────────────────────────────────────────────────────────┤  │  │
│  │  │ [6] Generator Rekomendasi Mitigasi Spesifik                       │  │  │
│  │  └───────────────────────────────────────────────────────────────────┘  │  │
│  └─────────────────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Component Details

### 3.1 Presentation & Client Interfaces
- **Webchat UI (`templates/index.html`, `static/css/style.css`, `static/js/main.js`)**:
  - Antarmuka responsif ramah pengguna (Mobile & Desktop).
  - Dilengkapi fitur *Preset Uji Cepat*, *Visual Risk Meter*, *Masked Preview*, *Daftar Indikator*, *Rekomendasi Aksi*, *Dashboard Edukasi*, *Riwayat Lokal Browser*, dan *Fitur Cetak/Ekspor Lembar Bukti Scam (PDF)*.
- **Telegram Bot (`telegram_bot.py`)**:
  - Berinteraksi langsung melalui protokol HTTP Telegram Bot API tanpa dependensi eksternal berat (menggunakan pustaka standar Python `urllib`).
  - Mengirimkan hasil analisis terformat rapi (Markdown) dan secara cerdas menyaring pesan obrolan umum jika skor risiko = 0.
- **Hermes Agent API Server (Opsional)**:
  - Narasi hasil analisis dapat disusun ulang oleh Hermes Agent melalui API server OpenAI-compatible (`POST /v1/chat/completions`, default port `8642`).
  - Skor, level, indikator, dan rekomendasi **tidak pernah** diubah oleh agen; Hermes hanya memperhalus bahasa.
  - Jika Hermes tidak dikonfigurasi atau tidak tersedia, aplikasi tetap berjalan normal (`narrative: null`).

### 3.2 Service Layer (`app.py` & `narrative.py`)
- Dibangun menggunakan microframework Flask.
- Menyediakan endpoint REST API:
  - `GET /`: Menyajikan antarmuka visual pengguna.
  - `GET /api/health`: Endpoint pemantauan status kesehatan server (termasuk status integrasi Hermes).
  - `GET /api/brands`: Mengembalikan kamus brand resmi terdaftar.
  - `POST /api/analyze`: Menerima payload JSON `{"message": "..."}`, memvalidasi tipe data dan batasan panjang teks (maksimum 5.000 karakter), lalu mengeksekusi fungsi engine `analyze()`.
- `narrative.py` menjadi lapisan opsional yang memanggil Hermes API server dengan **hanya teks yang sudah di-mask** (bukan teks mentah) dan mengembalikan field `narrative`, `narrative_engine`, serta `narrative_model`.

### 3.3 Core Engine (`fraud-detection/analyze.py`)
- Modul mandiri tanpa pustaka pihak ketiga eksternal (murni Python Standard Library: `re`, `json`, `pathlib`).
- Menerapkan fungsi utama:
  1. `mask_pii(text)`: Sanitasi PII sebelum proses analisis.
  2. `extract_domains(text)`: Ekstraksi domain dari teks via regular expression.
  3. `check_suspicious_tld(domain)`: Deteksi TLD berbahaya.
  4. `analyze(message)`: Fungsi orkestrasi pemindaian indikator dan penghitungan skor.
  5. `generate_recommendations(...)`: Pemetaan mitigasi berbasis indikator terpicu.

---

## 4. End-to-End Data Flow

Berikut alur pemrosesan pesan dari input pengguna hingga output laporan mitigasi:

```mermaid
sequenceDiagram
    autonumber
    actor Pengguna as Pengguna / Korban
    participant Interface as Interface (Web / Telegram)
    participant Server as Adapter / Service Layer (Flask / Bot)
    participant Core as Deterministic Engine (analyze.py)
    participant Dict as Brand Dictionary (domains.json)
    participant Hermes as Hermes Agent API (Opsional)

    Pengguna->>Interface: Kirim pesan mencurigakan
    Interface->>Server: Request Analisis (POST / Payload Pesan)
    Note over Server,Core: Validasi input & batasan panjang karakter (<= 5000)
    Server->>Core: analyze(message)
    Core->>Core: [1] mask_pii(message) -> Sensor no rek, HP, OTP, email
    Core->>Core: [2] extract_domains() -> Ekstraksi tautan/domain
    Core->>Dict: [3] Cocokkan domain ekstrak vs brand resmi
    Dict-->>Core: Hasil pencocokan domain
    Core->>Core: [4] Hitung bobot indikator (5 kategori)
    Core->>Core: [5] Hitung total skor (0-20) & tetapkan Risk Level
    Core->>Core: [6] Susun daftar rekomendasi mitigasi
    Core-->>Server: JSON Result (score, level, indicators, recommendations, masked_text)
    opt Narasi AI (HERMES_BASE_URL dikonfigurasi)
        Server->>Hermes: POST /v1/chat/completions (hasil deterministik + masked_text)
        Hermes-->>Server: Teks narasi (skor & indikator tidak diubah)
    end
    Server-->>Interface: HTTP 200 Response
    Interface-->>Pengguna: Tampilkan Skor, Visual Meter, Masked Text, & Tombol Cetak PDF
    opt Simpan Riwayat Lokal (Dengan Persetujuan)
        Interface->>Interface: Simpan di LocalStorage Peramban (UU PDP Compliance)
    end
```

---

## 5. Scoring Matrix & Indicator Rules

Sistem menerapkan sistem pembobotan tetap dengan skor maksimum 20:

| No | Indikator Risiko | Bobot | Dasar Aturan & Pola Pemicu |
|:--:|---|:---:|---|
| **1** | **Permintaan Kredensial Sensitif (OTP / PIN)** | **5** | Kata kunci: `otp`, `password`, `pin`, `kode`, `kredensial`, `verifikasi`. Meminta data autentikasi rahasia yang tidak boleh dibagikan kepada siapapun. |
| **2** | **Domain Mismatch (Bukan Domain Resmi)** | **5** | Terdeteksi tautan yang mengaku dari brand tertentu namun menggunakan domain di luar kamus resmi, atau adanya kata kunci finansial/transaksi tanpa domain resmi. |
| **3** | **Domain Mencurigakan (TLD Jahat)** | **3** | Domain menggunakan Top-Level Domain berbiaya murah yang sering disalahgunakan sindikat penipuan: `.info`, `.xyz`, `.top`, `.club`, `.online`, `.site`, `.space`. |
| **4** | **Tekanan Waktu / Ancaman Pemblokiran** | **2** | Kata kunci: `segera`, `cepat`, `damping`, `10 menit`, `24 jam`, `urgent`, `diberhentikan`. Taktik rekayasa sosial agar korban panik. |
| **5** | **Manipulasi Urgensi / Tekanan Emosional** | **2** | Kata kunci: `harap`, `tolong`, `bangkit`, `darurat`, `critical`, `segera action`. Eksploitasi rasa iba atau situasi krisis. |

### Ambang Batas Klasifikasi Risiko (*Risk Level Thresholds*):
- **0 – 3 poin: RENDAH (Aman)**  
  Pesan tidak menunjukkan pola rekayasa sosial atau ancaman penipuan.
- **4 – 10 poin: SEDANG (Waspada)**  
  Terdeteksi indikasi manipulasi urgensi, ancaman batas waktu, atau klaim rekening non-resmi. Disarankan melakukan verifikasi mandiri sebelum bertransaksi.
- **11 – 20 poin: TINGGI (Bahaya / Scam)**  
  Terdeteksi kombinasi permintaan kredensial rahasia (OTP), phishing domain, dan TLD mencurigakan. Korban dihimbau keras untuk tidak mengklik tautan atau mengirim uang.

---

## 6. Security, Privacy & Kepatuhan UU PDP

Sesuai dengan ketentuan **Undang-Undang No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)**, arsitektur Raksana AI dirancang dengan prinsip *Privacy by Design* & *Privacy by Default*:

1. **Pre-Analysis PII Sanitization (Masking Otomatis)**:
   Sebelum teks pesan dianalisis atau dipetakan ke indikator, mesin secara otomatis menyensor data pribadi spesifik menggunakan regular expression:
   - Nomor Rekening Bank: `\b\d{3,4}-\d{3,4}-\d{3,4}\b` $\rightarrow$ `[NOMOR_REKENING_N]`
   - Nomor Telepon / WhatsApp: `\b\d{2,3} \d{3,3} \d{3,3} \d{3,3}\b` $\rightarrow$ `[NOMOR_HP_N]`
   - Alamat Email: `\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b` $\rightarrow$ `[EMAIL_N]`
   - Kode OTP: `\bOTP\s*\d{4,6}\b` $\rightarrow$ `[OTP_N]`
   - Kode PIN: `\b\d{4}\b` $\rightarrow$ `[PIN_N]`

1b. **Sanitization Before External Calls**:
   Jika narasi AI diaktifkan, yang dikirim ke Hermes Agent hanyalah hasil analisis dan `masked_message`. Teks mentah pengguna tidak pernah dikirim ke layanan eksternal.

2. **Stateless Backend Processing (Zero Server-Side Storage)**:
   Backend Flask dan engine `analyze.py` beroperasi secara *stateless*. Server tidak memiliki basis data penyimpanan riwayat pesan pengguna. Teks yang masuk diproses di memori volatil (RAM) dan langsung dibuang setelah respons JSON terkirim.

3. **Consent-Based Client-Side Storage**:
   Riwayat pemeriksaan pesan disimpan secara eksklusif pada *LocalStorage* peramban pengguna. Pengguna memiliki kendali penuh:
   - Dapat mengaktifkan atau menonaktifkan penyimpanan (*Consent Toggle*).
   - Dapat mengekspor seluruh arsip riwayat pribadi ke format JSON.
   - Dapat menghapus data lokal kapan saja dengan tombol *Bersihkan Semua*.

---

## 7. Kamus Brand Resmi Indonesia (`domains.json`)

Sistem memverifikasi keabsahan domain terhadap 12 brand resmi perbankan, dompet digital, dan lokapasar terkemuka di Indonesia:

```json
{
  "tokopedia": ["tokopedia.com", "tokopedia.co.id"],
  "shopee": ["shopee.com", "shopee.co.id", "shopee.com.my"],
  "blibli": ["blibli.com"],
  "bukalapak": ["bukalapak.com", "buka.lapak.id"],
  "gofood": ["gofood.co.id", "grabfood.id"],
  "gopay": ["gopay.co.id"],
  "ovo": ["ovo.id"],
  "mandiri": ["mandiri.co.id"],
  "bca": ["bca.co.id"],
  "bni": ["bni.co.id"],
  "cimb": ["cimb.com"],
  "bank_central": ["bankcentralasia.com"]
}
```

---

## 8. Deployment & Running Topology

Aplikasi mendukung eksekusi multi-platform (macOS, Linux, dan Windows):

### 8.1 Menjalankan Web Application (Flask)
```bash
# macOS & Linux
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python3 app.py

# Windows (Command Prompt / PowerShell)
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
Aplikasi berjalan secara lokal di `http://127.0.0.1:5000`.

### 8.2 Menjalankan Telegram Bot Mandiri
```bash
# macOS & Linux
export TELEGRAM_BOT_TOKEN="your_bot_token_from_botfather"
python3 telegram_bot.py

# Windows
set TELEGRAM_BOT_TOKEN="your_bot_token_from_botfather"
python telegram_bot.py

# Mode Simulasi / Smoke Test (Tanpa Token)
python telegram_bot.py --demo
```

### 8.3 Menjalankan Suite Uji Otomatis
```bash
# Pengujian Backend API & Router
python test_backend.py

# Pengujian 30 Kasus Riil Ragam Modus Penipuan Indonesia
python fraud-detection/test_all.py
```
