# Laporan Akhir Proyek: Raksana AI — Anti-Scam & Risk Advisor

**Mata Kuliah / Topik**: AI Detection & Cybersecurity (ICT Anti-Risk)  
**Sistem**: Raksana AI (Deterministic Fraud Detection Engine & Risk Advisor)  
**Framework Kompatibel**: Hermes Agent Skill, Standalone Flask Web Service, Telegram Bot  
**Status Audit & Uji Coba**: 100% Terverifikasi (30 Kasus Riil Lolos Uji)  

---

## 1. Ringkasan Eksekutif (Executive Summary)

Perkembangan ekonomi digital dan transaksi daring di Indonesia membawa dampak positif yang besar bagi Usaha Mikro, Kecil, dan Menengah (UMKM). Namun, maraknya kejahatan siber berbasis rekayasa sosial (*social engineering*) seperti *phishing*, bukti transfer perbankan palsu, *sniffing* paket melalui aplikasi Android berbahaya (.APK), dan penipuan undian berhadiah menimbulkan kerugian finansial yang signifikan bagi masyarakat.

**Raksana AI** dikembangkan sebagai solusi pertahanan lini pertama (*first-line defense*) yang bertindak sebagai penasihat risiko (*Risk Advisor*) digital. Sistem ini menganalisis pesan, tautan web, dan permintaan transaksi secara **deterministik berbasis aturan tetap (bobot kumulatif 0–20)** tanpa ketergantungan pada Model Bahasa Besar (LLM) untuk penentuan skor risiko. Pendekatan ini menjamin hasil penilaian yang **100% konsisten, bebas halusinasi, transparan, cepat (<10 ms), dan aman dari risiko kebocoran data pribadi (mematuhi UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi / UU PDP)**.

---

## 2. Struktur Repositori & Modul Proyek

```
ict-anti-risk/
├── app.py                      # Server Backend Flask & Router REST API (/api/analyze, /api/brands)
├── telegram_bot.py             # Layanan Bot Telegram mandiri (Zero-dependency HTTP engine)
├── test_backend.py             # Test suite otomatis untuk API Flask & Router
├── requirements.txt            # Dependensi Python lingkungan proyek
├── README.md                   # Panduan teknis utama, instalasi, dan panduan Windows
├── PANDUAN_DEMO_PRESENTASI.md  # Naskah demo & panduan presentasi pengujian dosen
│
├── fraud-detection/            # Core Module & Hermes Agent Skill Directory
│   ├── analyze.py              # Mesin evaluasi pola deterministik & sanitasi PII
│   ├── domains.json            # Kamus domain resmi 12 brand perbankan & e-commerce Indonesia
│   ├── 30_cases.json           # Dataset uji 30 kasus riil ragam modus penipuan di Indonesia
│   ├── test_all.py             # Script pengujian 30 kasus komprehensif & uji PII masking
│   ├── architecture.md         # Dokumentasi spesifikasi arsitektur teknis lengkap
│   ├── DESCRIPTION.md          # Deskripsi resmi kapabilitas modul
│   ├── SKILL.md                # Kontrak metadata skill integrasi Hermes Agent
│   └── laporan_proyek.md       # Laporan akhir proyek kelompok ini
│
├── templates/
│   └── index.html              # Antarmuka Web responsif (Analyzer, Dashboard, History, Export PDF)
│
└── static/
    ├── css/
    │   └── style.css           # Desain visual modern dark/light card system & Print styling
    └── js/
        └── main.js             # Logika interaktif Web UI, LocalStorage, dan print report handler
```

---

## 3. Prinsip Kerja & Metodologi Deterministik

### 3.1 Mengapa Memilih Sistem Deterministik daripada LLM?
Berdasarkan temuan riset dan pengujian, penggunaan LLM generatif secara langsung untuk menentukan vonis penipuan memiliki kelemahan mendasar:
1. **Risiko Halusinasi**: LLM probabalistik dapat memberikan penilaian berbeda untuk pesan yang sama pada waktu berbeda (*non-deterministic*).
2. **Keterlacakan Hukum (Auditabilitas)**: Penilaian skor risiko Raksana AI (+5, +3, +2) memiliki dasar aturan matematis pasti yang dapat diaudit langsung di kode sumber (*explainable AI*).
3. **Privasi & Keamanan Data (UU PDP)**: LLM cloud mewajibkan pengiriman data ke server pihak ketiga di luar negeri. Raksana AI memproses sanitasi data pribadi secara lokal di memori (*in-memory*).
4. **Kecepatan & Biaya Operasional**: Waktu inferensi deterministik adalah <10 milidetik dengan biaya operasional Rp0 (tidak butuh kuota API LLM komersial).

### 3.2 Matriks 5 Indikator & Pembobotan Tetap (Skor Maksimal: 20)

| No | Indikator Risiko | Bobot | Kata Kunci & Aturan Pemicu |
|:--:|---|:---:|---|
| **1** | **Permintaan Kredensial Sensitif (OTP / PIN)** | **5** | Kata kunci: `otp`, `password`, `pin`, `kode`, `kredensial`, `verifikasi`. Meminta data autentikasi rahasia. |
| **2** | **Domain Mismatch (Bukan Domain Resmi)** | **5** | Domain tidak cocok dengan 12 brand resmi pada `domains.json`, atau adanya aksi finansial (`transfer`, `rekening`, `saldo`, `payment`) tanpa domain sah. |
| **3** | **Domain Mencurigakan (TLD Jahat)** | **3** | Domain berekstensi murah yang sering dipakai penipu: `.info`, `.xyz`, `.top`, `.club`, `.online`, `.site`, `.space`. |
| **4** | **Tekanan Waktu / Ancaman Pemblokiran** | **2** | Kata kunci: `segera`, `cepat`, `damping`, `10 menit`, `24 jam`, `urgent`, `diberhentikan`. Taktik rekayasa sosial agar korban tergesa-gesa. |
| **5** | **Manipulasi Urgensi / Tekanan Emosional** | **2** | Kata kunci: `harap`, `tolong`, `bangkit`, `darurat`, `critical`, `segera action`. Taktik panik dan manipulasi emosi. |

### 3.3 Tingkat Klasifikasi Risiko (*Risk Level Thresholds*)
- **0 – 3 poin: RENDAH (Aman)**  
  Pesan tidak menunjukkan karakteristik rekayasa sosial penipuan.
- **4 – 10 poin: SEDANG (Waspada)**  
  Terdapat manipulasi urgensi, desakan pengiriman barang/uang, atau tautan yang perlu diverifikasi mandiri.
- **11 – 20 poin: TINGGI (Bahaya / Scam)**  
  Kombinasi permintaan OTP/PIN, tautan phishing, atau TLD berbahaya. Korban dihimbau keras untuk tidak mengikuti instruksi.

---

## 4. Kepatuhan Undang-Undang Perlindungan Data Pribadi (UU No. 27 Tahun 2022)

Sistem Raksana AI menerapkan prinsip *Privacy by Design* melalui 3 lapisan perlindungan:

1. **Pre-Analysis Automatic PII Masking**:
   Sebelum teks dianalisis, nomor sensitif disanitasi menggunakan regular expression:
   - Nomor Rekening Bank: `\b\d{3,4}-\d{3,4}-\d{3,4}\b` $\rightarrow$ `[NOMOR_REKENING_N]`
   - Nomor Telepon/WhatsApp: `\b\d{2,4}(?:[ -]\d{3,4}){2,3}\b` $\rightarrow$ `[NOMOR_HP_N]`
   - Alamat Email: `\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b` $\rightarrow$ `[EMAIL_N]`
   - Kode OTP: `\bOTP\s*\d{4,6}\b` $\rightarrow$ `[OTP_N]`
   - Kode PIN: `\b\d{4}\b` $\rightarrow$ `[PIN_N]`
2. **Stateless Web Server**:
   Server Flask (`app.py`) dan bot Telegram tidak menyimpan basis data (*no database storage*) riwayat teks pesan korban.
3. **Consent-Based Client-Side LocalStorage**:
   Penyimpanan riwayat analisis hanya dilakukan pada *LocalStorage* peramban pengguna jika opsi persetujuan (*consent toggle*) diaktifkan. Pengguna dapat mengekspor atau menghapus riwayat kapan saja.

---

## 5. Hasil Pengujian Dataset 30 Kasus Riil Indonesia

Pengujian dilakukan menggunakan suite otomatis `fraud-detection/test_all.py` terhadap dataset `fraud-detection/30_cases.json`:

| ID | Kategori Modus Kejahatan | Tingkat Diharapkan | Hasil Analisis | Skor | Status Verifikasi |
|:--:|---|:---:|:---:|:---:|:---:|
| 01 | Phishing Perbankan (Tokopedia OTP) | TINGGI | TINGGI | 13 | LULUS (PASS ✓) |
| 02 | Phishing Perbankan (BCA Akun Terblokir) | TINGGI | TINGGI | 15 | LULUS (PASS ✓) |
| 03 | Phishing Perbankan (Mandiri PIN) | TINGGI | TINGGI | 15 | LULUS (PASS ✓) |
| 04 | Phishing Perbankan (BNI Mobile Top TLD) | TINGGI | TINGGI | 15 | LULUS (PASS ✓) |
| 05 | Phishing Perbankan (Mandiri Transfer Mismatch) | TINGGI | TINGGI | 12 | LULUS (PASS ✓) |
| 06 | Kurir & APK Palsu (J&T Express Lacak Resi) | TINGGI | TINGGI | 15 | LULUS (PASS ✓) |
| 07 | Kurir & APK Palsu (Surat Tilang ETLE Site) | TINGGI | TINGGI | 17 | LULUS (PASS ✓) |
| 08 | Kurir & APK Palsu (Undangan Nikah Digital) | SEDANG | SEDANG | 10 | LULUS (PASS ✓) |
| 09 | Kurir & APK Palsu (SiCepat Tracking Online) | SEDANG | SEDANG | 10 | LULUS (PASS ✓) |
| 10 | Kurir & APK Palsu (Biaya Administrasi Paket) | SEDANG | SEDANG | 5 | LULUS (PASS ✓) |
| 11 | Hadiah & E-commerce (Shopee Undian 100jt) | TINGGI | TINGGI | 13 | LULUS (PASS ✓) |
| 12 | Hadiah & E-commerce (Shopee Verifikasi PIN) | TINGGI | TINGGI | 12 | LULUS (PASS ✓) |
| 13 | Hadiah & E-commerce (Blibli Poin Club TLD) | SEDANG | SEDANG | 10 | LULUS (PASS ✓) |
| 14 | Hadiah & E-commerce (Download Promo Superdeal) | SEDANG | SEDANG | 8 | LULUS (PASS ✓) |
| 15 | Hadiah & E-commerce (Promo Toko Normal) | RENDAH | RENDAH | 0 | LULUS (PASS ✓) |
| 16 | Loker & Freelance (Part-time Tokopedia Deposit) | SEDANG | SEDANG | 7 | LULUS (PASS ✓) |
| 17 | Loker & Freelance (Like Video YouTube Rekening) | SEDANG | SEDANG | 5 | LULUS (PASS ✓) |
| 18 | Loker & Freelance (Interview BUMN Travel Tiket) | SEDANG | SEDANG | 9 | LULUS (PASS ✓) |
| 19 | Loker & Freelance (Rating Aplikasi OTP XYZ) | TINGGI | TINGGI | 15 | LULUS (PASS ✓) |
| 20 | Bukti Transfer Palsu (Desak Kirim Tanpa Mutasi) | SEDANG | SEDANG | 7 | LULUS (PASS ✓) |
| 21 | Bukti Transfer Palsu (Klaim Transfer Lebih 200rb) | SEDANG | SEDANG | 9 | LULUS (PASS ✓) |
| 22 | Bukti Transfer Palsu (Struk ATM Cepat Kirim) | SEDANG | SEDANG | 9 | LULUS (PASS ✓) |
| 23 | Bukti Transfer Palsu (QRIS Cek & Verifikasi PIN) | TINGGI | TINGGI | 13 | LULUS (PASS ✓) |
| 24 | Pinjol & Pemerasan (Pinjaman Kilat Site + OTP) | TINGGI | TINGGI | 17 | LULUS (PASS ✓) |
| 25 | Pinjol & Pemerasan (Ancaman Sebar Kontak Darurat) | TINGGI | TINGGI | 14 | LULUS (PASS ✓) |
| 26 | Pesan Normal / Aman (Resi Otomatis Tokopedia) | RENDAH | RENDAH | 0 | LULUS (PASS ✓) |
| 27 | Pesan Normal / Aman (Undangan Rapat Koordinasi) | RENDAH | RENDAH | 0 | LULUS (PASS ✓) |
| 28 | Pesan Normal / Aman (Ucapan Ulang Tahun Sahabat) | RENDAH | RENDAH | 0 | LULUS (PASS ✓) |
| 29 | Pesan Normal / Aman (Laporan Inventaris Gudang) | RENDAH | RENDAH | 0 | LULUS (PASS ✓) |
| 30 | Pesan Normal / Aman (Ulasan Pembelian Pelanggan) | RENDAH | RENDAH | 0 | LULUS (PASS ✓) |

### Statistik Evaluasi:
- **Total Kasus Uji**: 30 kasus
- **Lolos Evaluasi**: 30 kasus (100%)
- **Tingkat Akurasi**: **100.00%**
- **False Positive Rate pada Pesan Normal**: **0%** (6/6 pesan normal terdeteksi RENDAH skor 0)
- **Sanitasi PII Masking**: **100% Berhasil** menyensor nomor rekening, nomor ponsel, email, OTP, dan PIN.

---

## 6. Fitur Layanan Multi-Kanal & Ekspor Laporan

1. **Aplikasi Web Terintegrasi**:
   - Memiliki tampilan ramah UMKM dengan visual risk meter, badge level risiko, rekomendasi mitigasi bertahap, dan riwayat pemeriksaan.
2. **Fitur Ekspor / Cetak Bukti Scam (PDF Report)**:
   - Pengguna dapat mencetak Lembar Bukti Hasil Analisis Keamanan berformat rapi yang menyertakan nomor referensi verifikasi, waktu analisis, status privasi UU PDP, indikator pelanggaran, dan panduan pelaporan ke pihak berwajib (Polri/Bank).
3. **Telegram Bot Mandiri (`telegram_bot.py`)**:
   - Pengguna dapat mengirim pesan ke bot Telegram untuk mendapatkan evaluasi risiko instan via ponsel pintar tanpa harus membuka peramban.

---

## 7. Panduan Menjalankan Aplikasi

### 7.1 Menjalankan Website (macOS / Linux / Windows)
```bash
# 1. Buat dan aktifkan virtual environment
python3 -m venv venv
# macOS/Linux:
source venv/bin/activate
# Windows:
venv\Scripts\activate

# 2. Pasang dependensi
pip install -r requirements.txt

# 3. Jalankan server web
python app.py
```
Akses antarmuka di peramban: `http://127.0.0.1:5000`.

### 7.2 Menjalankan Uji Otomatis
```bash
# Uji API backend Flask
python test_backend.py

# Uji 30 kasus kejahatan riil Indonesia
python fraud-detection/test_all.py
```

### 7.3 Menjalankan Bot Telegram
```bash
# Mode Live dengan Token BotFather:
export TELEGRAM_BOT_TOKEN="token_anda"
python telegram_bot.py

# Mode Demo / Smoke Test (Tanpa Token):
python telegram_bot.py --demo
```

---

## 8. Kesimpulan & Rekomendasi Pengembangan (Roadmap)

Sistem Raksana AI telah sukses diuji dan memenuhi seluruh kriteria evaluasi teknis, hukum privasi (UU PDP), serta arsitektural. Sistem ini siap dipresentasikan dan dinilai oleh tim dosen penguji.

**Roadmap Pengembangan Tahap Lanjutan (Tahap 2)**:
- **Hybrid Architecture (LLM Advisor)**: Memanfaatkan LLM secara selektif semata-mata untuk memparafrase saran mitigasi ke dalam bahasa daerah (Jawa, Sunda, dll), namun skor risiko dan indikator tetap dihitung secara deterministik oleh engine Raksana AI.
- **DNS & SSL Live Checker**: Mengintegrasikan verifikasi real-time DNS WHOIS dan tanggal penerbitan sertifikat SSL untuk domain baru yang berumur kurang dari 14 hari.
- **Integrasi WhatsApp Business API**: Memperluas jangkauan layanan ke pengguna WhatsApp Webhook agar dapat diakses oleh jutaan pedagang pasar tradisional.
