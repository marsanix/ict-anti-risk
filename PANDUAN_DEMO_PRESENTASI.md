# 🎤 Panduan & Skenario Demo Presentasi Kelompok: Raksana AI

**Topik**: AI Detection & Cybersecurity (Anti-Scam & Risk Advisor)  
**Produk**: Raksana AI — Anti-Scam & Risk Advisor untuk UMKM & Ekonomi Digital  
**Target Audiens**: Dosen Penguji / Tim Reviewer Akademik  
**Estimasi Durasi Presentasi**: 10 – 15 Menit  

---

## ⏱️ Susunan Alur Waktu Presentasi

```
┌──────────────┬──────────────────────────────────────────────────────────────┐
│ Waktu        │ Bagian / Agenda Presentasi                                   │
├──────────────┼──────────────────────────────────────────────────────────────┤
│ Menit 00–02  │ Pembukaan & Latar Belakang Masalah (Darurat Scam di Indonesia) │
│ Menit 02–04  │ Filosofi Arsitektur Deterministik & Perlindungan UU PDP     │
│ Menit 04–09  │ Live Demonstration 5 Kasus Kunci (Web + Cetak PDF)          │
│ Menit 09–11  │ Live Demonstration Bot Telegram & Integrasi Hermes          │
│ Menit 11–15  │ Tanya-Jawab (Q&A) Dosen & Kesimpulan Kelompok               │
└──────────────┴──────────────────────────────────────────────────────────────┘
```

---

## 🎬 Naskah & Langkah Demi Langkah Live Demo

Sebelum memulai presentasi, pastikan lingkungan pengujian sudah siap:
1. Jalankan server web: `python app.py` (buka browser di `http://127.0.0.1:5000`)
2. Buka jendela terminal kedua yang siap menjalankan: `python telegram_bot.py --demo` atau `python fraud-detection/test_all.py`.

---

### DEMO 1: Kasus Phishing Kritis & Permintaan OTP (Level TINGGI)

**Tujuan**: Membuktikan bagaimana sistem mendeteksi phishing terencana dengan multi-indikator.

1. **Aksi**:
   - Pada antarmuka Web tab *Deteksi Pesan*, klik tombol preset:  
     `🚨 Phishing Tokopedia & OTP`  
     *(Atau salin teks: "Akun Tokopedia Anda akan diblokir. Klik https://tokopedia-verifikasi.info dan kirim OTP.")*
   - Klik tombol **⚡ Analisis Risiko Sekarang**.

2. **Apa yang Terlihat di Layar**:
   - Banner Merah mencolok: **TINGGI (BERBAHAYA)**
   - Skor Risiko: **13 / 20**
   - Visual Meter terisi merah 65%
   - Terdeteksi 3 Indikator:
     1. *Permintaan Kredensial Sensitif (OTP)* (+5 poin)
     2. *Domain Mencurigakan (.info/.xyz)* (+3 poin)
     3. *Domain Mismatch (Bukan Domain Resmi)* (+5 poin)
   - Rekomendasi Mitigasi darurat: Jangan klik link, jangan beri OTP, lapor kanal resmi.

3. **Narasi Presenter yang Diucapkan**:
   > *"Bapak/Ibu Dosen, pada kasus pertama ini adalah modus paling umum: phishing mengatasnamakan marketplace. Sistem kami secara matematis menghitung bobot tetap: 5 poin karena meminta OTP, 3 poin karena menggunakan domain murah berisiko (.info), dan 5 poin karena domain tokopedia-verifikasi.info tidak terdaftar di kamus 12 brand resmi kami. Total skor adalah 13 dari 20, mengkategorikannya langsung sebagai TINGGI (Bahaya) dalam waktu kurang dari 10 milidetik."*

---

### DEMO 2: Bukti Transfer Palsu & Desakan Waktu (Target Penjual UMKM)

**Tujuan**: Menunjukkan proteksi spesifik terhadap kejahatan manipulasi bukti transaksi yang sering menipu UMKM online.

1. **Aksi**:
   - Klik tombol preset: `⚠️ Bukti Transfer Mendesak`  
     *(Teks: "Customer kirim screenshot bukti transfer. Segera kirim barang tanpa menunggu saldo masuk.")*
   - Klik tombol **⚡ Analisis Risiko Sekarang**.

2. **Apa yang Terlihat di Layar**:
   - Banner Kuning: **SEDANG (WASPADA)**
   - Skor Risiko: **7 / 20**
   - Terdeteksi 2 Indikator:
     1. *Tekanan Waktu / Ancaman Pemblokiran* (+2 poin) — Kata kunci: `segera`
     2. *Domain Mismatch (Bukan Domain Resmi)* (+5 poin) — Pembicaraan finansial tanpa tautan mutasi resmi
   - Rekomendasi: *"Jangan mengirim uang atau barang sebelum verifikasi selesai. Cek mutasi rekening atau status pembayaran melalui akun resmi."*

3. **Narasi Presenter yang Diucapkan**:
   > *"Modus kedua ini sangat sering memakan korban pelaku UMKM. Penipu mengirim bukti struk transfer palsu atau editan, lalu menekan penjual agar segera mengirim barang sebelum bank buka atau saldo dicek. Raksana AI mendeteksi adanya manipulasi urgensi dan klaim transaksi tanpa verifikasi mutasi resmi, menghasilkan level SEDANG dengan peringatan tegas agar menahan pengiriman barang."*

---

### DEMO 3: Kasus Pesan Sah / Normal (Uji False Positive)

**Tujuan**: Membuktikan bahwa sistem tidak sembarangan menandai semua pesan sebagai penipuan (False Positive Rate = 0%).

1. **Aksi**:
   - Klik tombol preset: `🛡️ Pesanan Resmi (Aman)`  
     *(Teks: "Pesanan Tokopedia sudah diterima. Kami akan mengirim nomor resi melalui aplikasi resmi.")*
   - Klik tombol **⚡ Analisis Risiko Sekarang**.

2. **Apa yang Terlihat di Layar**:
   - Banner Hijau: **RENDAH (AMAN)**
   - Skor Risiko: **0 / 20**
   - 0 Indikator terpicu (Tanda centang hijau)
   - Rekomendasi: *"Pesan ini terlihat aman. Lanjutkan dengan alur biasa."*

3. **Narasi Presenter yang Diucapkan**:
   > *"Sebuah sistem keamanan tidak boleh paranoid dan menghasilkan banyak false alarm. Di sini kami menguji pesan notifikasi logistik resmi Tokopedia. Karena tidak mengandung kata pemicu panik, tidak meminta OTP/PIN, dan merujuk ke aplikasi resmi, skor risiko adalah 0 poin (Aman). Dari seluruh 30 dataset uji kami, seluruh 6 pesan normal terdeteksi tepat 0 poin tanpa false positive."*

---

### DEMO 4: Pembuktian Sanitasi Privasi PII & Kepatuhan UU PDP

**Tujuan**: Membuktikan secara nyata bahwa sistem tidak menyebarkan atau menyimpan data pribadi sensitif pengguna.

1. **Aksi**:
   - Masukkan pesan yang memuat data pribadi riil/simulasi pada kolom teks:  
     `"Harap transfer ke rekening 1234-5678-9012 atau hubungi nomor 0812 3456 7890 dan konfirmasi OTP 482910 segera"`
   - Klik tombol **⚡ Analisis Risiko Sekarang**.

2. **Apa yang Ditunjukkan**:
   - Arahkan kursor dosen ke kotak: **🔒 Teks Setelah Sanitasi Data Pribadi (PII Masked)**.
   - Tunjukkan bagaimana teks diubah menjadi:  
     `Harap transfer ke rekening [NOMOR_REKENING_N] atau hubungi nomor [NOMOR_HP_N] dan konfirmasi [OTP_N] segera`

3. **Narasi Presenter yang Diucapkan**:
   > *"Sesuai dengan Undang-Undang No. 27 Tahun 2022 tentang Perlindungan Data Pribadi (UU PDP), privasi data adalah prioritas utama. Sebelum teks dianalisis, modul regex kami secara otomatis menyensor nomor rekening bank, nomor ponsel/WhatsApp, email, dan kode rahasia OTP menjadi token anonim. Selain itu, server kami bersifat stateless tanpa database percakapan, dan riwayat hanya disimpan di LocalStorage peramban atas izin eksplisit pengguna melalui Consent Toggle."*

---

### DEMO 5: Fitur Ekspor Lembar Bukti Laporan Scam (PDF)

**Tujuan**: Menunjukkan nilai guna praktis bagi korban penipuan untuk pelaporan bank atau aparat kepolisian.

1. **Aksi**:
   - Pada hasil analisis kasus berisiko (misal Kasus 1), klik tombol:  
     **📄 Cetak / Simpan Laporan (PDF)** (terletak di kanan atas kartu hasil evaluasi).
   - Dialog cetak peramban (*Print to PDF*) akan muncul secara instan.

2. **Apa yang Ditunjukkan**:
   - Tunjukkan lembar dokumen resmi yang tercetak rapi:
     - Header resmi: *Lembar Bukti Hasil Analisis Risiko Keamanan Siber*
     - Nomor Referensi Bukti: `RAK-20261106-XXXX`
     - Cap Waktu Pemeriksaan (*Timestamp*)
     - Status Kepatuhan UU PDP No. 27/2022
     - Rincian Skor & Indikator Pelanggaran
     - Teks Bukti Tersanitasi
     - Panduan Melapor ke Patroli Siber Polri (`patrolisiber.id`) atau Bank Penerbit.

3. **Narasi Presenter yang Diucapkan**:
   > *"Seringkali korban penipuan bingung saat ingin melapor ke pihak bank atau kepolisian karena tidak memiliki dokumentasi teknis yang terstruktur. Raksana AI menyediakan fitur ekspor bukti laporan ke PDF dengan nomor referensi unik dan teks yang sudah disanitasi PII, sehingga aman dilampirkan sebagai berkas sanggahan transaksi atau pelaporan siber."*

---

### DEMO 6: Demonstrasi Telegram Bot Mandiri (`telegram_bot.py`)

**Tujuan**: Menunjukkan fleksibilitas multi-kanal untuk masyarakat yang hanya memiliki smartphone.

1. **Aksi**:
   - Buka terminal, jalankan perintah:
     ```bash
     python telegram_bot.py --demo
     ```
   - Ketik `/start` untuk melihat panduan bot.
   - Masukkan angka `1` (memilih kasus Phishing Tokopedia).
   - Masukkan pesan obrolan santai biasa: *"Halo apa kabar? Selamat sore."*

2. **Apa yang Ditunjukkan**:
   - Pada kasus scam: bot mengembalikan pesan terformat Telegram Markdown lengkap dengan ikon skor, teks tersanitasi, indikator, dan rekomendasi mitigasi.
   - Pada pesan santai: bot secara cerdas menjelaskan bahwa ia tidak menemukan risiko dan menegaskan perannya khusus untuk deteksi scam.

3. **Narasi Presenter yang Diucapkan**:
   > *"Selain antarmuka web, kami juga mengimplementasikan modul mandiri telegram_bot.py tanpa dependensi pihak ketiga, hanya menggunakan pustaka standar Python. Pengguna di lapangan dapat langsung mem-forward pesan SMS atau chat mencurigakan ke Telegram untuk mendapatkan respon instan."*

---

### DEMO 7: Eksekusi Test Suite 30 Kasus Riil

**Tujuan**: Menutup demo dengan bukti kuantitatif akurasi 100%.

1. **Aksi**:
   - Jalankan script di terminal:
     ```bash
     python fraud-detection/test_all.py
     ```
2. **Apa yang Ditunjukkan**:
   - Tabel 30 kasus uji bergulir di terminal dengan status `PASS ✓` di semua baris.
   - Ringkasan Evaluasi: 30 Kasus, Lolos 30, Akurasi: **100.00%**.
   - Pengujian Sanitasi Privasi: 100% SUKSES.

---

## 🛡️ Cheat Sheet Pertahanan Pertanyaan Dosen (Q&A)

Berikut adalah daftar pertanyaan tersulit yang sering diajukan dosen beserta jawaban terbaiknya:

### Q1: *"Kenapa tidak menggunakan LLM generatif (seperti ChatGPT / Claude) untuk menentukan skor penipuan?"*
> **Jawaban Terbaik**:
> 1. **Deterministik & Keadilan Hukum**: Penentuan skor penipuan menyangkut keputusan krusial. LLM bersifat probabilistik (*non-deterministic*) yang bisa menghasilkan skor berbeda untuk kalimat yang sama di waktu berbeda.
> 2. **Bebas Halusinasi (*Zero Hallucination*)**: Model LLM berisiko mengarang fakta atau salah membaca domain asing.
> 3. **Kecepatan & Ketersediaan (*Latency & Uptime*)**: Mesin deterministik mengevaluasi pesan dalam <10 milidetik secara offline tanpa bergantung pada koneksi internet ke cloud OpenAI/Anthropic atau kuota token berbayar.
> 4. **Privasi Penuh**: Mengirim data teks ke server LLM cloud berpotensi melanggar UU PDP karena data pribadi pengguna keluar dari kendali sistem.

---

### Q2: *"Bagaimana kalian membuktikan bahwa sistem ini mematuhi UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi (UU PDP)?"*
> **Jawaban Terbaik**:
> 1. **Prinsip *Privacy by Design***: Sanitasi data (PII Masking) dilakukan di layer paling depan sebelum teks dianalisis atau disimpan di memori.
> 2. **Arsitektur Stateless**: Server web Flask dan bot Telegram kami tidak memiliki database penyimpan teks pesan (`zero message retention`). Teks yang masuk hanya diproses di RAM dan langsung dibuang setelah respon JSON dikirim.
> 3. **Penyimpanan Berbasis Persetujuan (*Consent-based*)**: Riwayat pemeriksaan disimpan secara eksklusif di *LocalStorage* peramban pengguna, bukan di server. Pengguna memegang kendali penuh untuk menyalakan/mematikan tombol consent, mengekspor JSON, atau menghapus riwayat kapan saja.

---

### Q3: *"Apa kelemahan dari metode rule-based / regex deterministik dan bagaimana rencana pengembangannya ke depan?"*
> **Jawaban Terbaik**:
> *"Kelemahan sistem berbasis aturan adalah kebutuhan memperbarui kamus kata kunci dan domain jika muncul istilah slang baru.  
> Untuk mengatasinya, dalam **Roadmap Tahap 2**, kami merancang arsitektur **Hybrid**:  
> Kami akan menggunakan LLM lokal berbobot ringan (lightweight) semata-mata sebagai *semantic translator* atau *paraphraser* rekomendasi ke dalam bahasa daerah (misalnya Jawa atau Sunda), tetapi **decision gatekeeper** (penentuan skor 0–20 dan level risiko) tetap dipegang 100% oleh engine deterministik kami agar integritas dan konsistensi hukumnya tetap terjaga."*

---

### Q4: *"Bagaimana sistem menangani domain tiruan yang sangat mirip atau typosquatting (misal: `t0kopedia.com` atau `bca-klik.com`)?"*
> **Jawaban Terbaik**:
> *"Sistem kami mengimplementasikan dua lapis verifikasi:  
> Pertama, pengecekan silang terhadap `domains.json` yang berisi domain resmi yang diizinkan (allowlist). Domain seperti `bca-klik.com` tidak ada dalam kamus resmi BCA (`bca.co.id`), sehingga otomatis memicu indikator **Domain Mismatch (+5 poin)**.  
> Kedua, jika domain menggunakan ekstensi TLD murah seperti `.info`, `.xyz`, atau `.top`, sistem memicu tambahan indikator **Domain Mencurigakan (+3 poin)**."*

---

### Q5: *"Berapa banyak dataset yang diuji dan bagaimana hasilnya?"*
> **Jawaban Terbaik**:
> *"Kami menyusun **30 kasus uji nyata** yang merepresentasikan seluruh varian modus penipuan di Indonesia saat ini: Phishing Perbankan, APK Kurir/Surat Tilang, Undian E-commerce, Lowongan Kerja Like-and-Share, Bukti Transfer Palsu UMKM, Pinjol Ilegal, serta 6 kasus kontrol pesan normal.  
> Hasil pengujian otomatis menunjukkan tingkat akurasi **100.00%** (30 dari 30 kasus terklasifikasi tepat sesuai rentang skornya), dengan **0% False Positive** pada pesan normal."*
