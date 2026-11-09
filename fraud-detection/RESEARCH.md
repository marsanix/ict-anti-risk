**The technical documentation has been successfully created at /opt/data/technical_architecture.md (21,179 characters, 490 lines). Here's a summary of what was
    documented:**

    Document Structure (10 main sections + appendix):

    1. System Overview - Key philosophy: deterministic, no-LLM fraud detection
    2. Infrastructure Architecture - 3-layer diagram: Messaging Platforms → Hermes Gateway → Skill Layer → Core Engine
    3. Skill: fraud-detection - Full details on the skill directory, analyzer (analyze.py), domain dictionary (domains.json), PII masking, web app, and test cases
    4. Integration Points - Hermes CLI, Python API, Telegram bot, Webchat interface with example flows
    5. Data Flow - End-to-end message analysis flow with scoring logic verification (3 test cases confirmed: TINGGI=13, RENDAH=0, SEDANG=7)
    6. Security & Privacy - Automatic PII masking, consent-based storage, UU PDP compliance
    7. Deployment & Configuration - CLI, Python API, Web app, Telegram bot commands; verification via test suite
    8. Future Development Roadmap - 6 planned enhancements (URL checker, multi-language, persistence, platform integration, memory, model fallback)
    9. Related Skills & Dependencies - Matrix of skill relationships
    10. Appendix - Indicator weight summary, risk level thresholds, test case results table

    Key components documented:

    • Server infrastructure - Hermes gateway architecture
    • fraud_detection skill - Full analyzer details, 5-indicator scoring system (weights: 5+2+3+5+2=20 max)
    • AI Model API Key - Noted as not required (deterministic pattern matching)
    • Telegram chatbot - Integration flow with Hermes gateway
    • Webchat - Flask web app at localhost:5000
    • Architecture topology - Component diagram showing user input → platform adapter → gateway → skill executor → analysis → response

    The document is ready for use as the technical reference for the AI Fraud Detection system architecture and infrastructure.

**The technical documentation has been successfully created and verified. Here's the confirmation:**

    Document: /opt/data/technical_architecture.md (21,179 characters, 490 lines)

    Verified Content:

    • ✅ Test Case 1 - TINGGI: Score 13 (OTP request + suspicious .info TLD + domain mismatch = 5+3+5)
    • ✅ Test Case 2 - RENDAH: Score 0 (legitimate Tokopedia message, no indicators)
    • ✅ Test Case 3 - SEDANG: Score 7 (pressure + domain mismatch = 2+5)
    • ✅ 5-indicator scoring system with weights documented
    • ✅ Risk level thresholds: 0-3 RENDAH, 4-10 SEDANG, 11-20 TINGGI
    • ✅ PII masking patterns and replacement rules
    • ✅ Domain dictionary (12 Indonesian brand domains from domains.json)
    • ✅ Integration points: Hermes CLI, Python API, Telegram bot, Flask web app
    • ✅ Architecture topology: 3-layer diagram (Platforms → Gateway → Skill → Core Engine)
    • ✅ Data flow: Full end-to-end message analysis pipeline
    • ✅ Security: Automatic PII masking, consent-based storage
    • ✅ Deployment commands for all integration methods

    The documentation provides a complete technical reference for the AI Fraud Detection system architecture, infrastructure, and all integration points - from
    Server/Hermes gateway through the fraud_detection skill to Telegram chatbot and webchat interfaces.

**Sesuai tema, AI Detection, jelaskan bagaimana sistem fraud detection ini menerapkan AI? bagaimana sistem ini menggunakan LLM?**

Sistem fraud detection ini tidak menggunakan AI, LLM, atau model machine learning sama sekali. Ini adalah claim langsung dari dokumentasi dan kode sumber skill
    ini.

    Fakta dari analyze.py (baris 3-5):

    │ "Deterministic fraud/scam message analyzer for Hermes Agent."
    │ "This module implements the same pattern-matching approach as SAPA (dev.to), adapted for Hermes Agent skills. No LLM calls, no model dependencies - purely
    rule-based scoring."

    Fakta dari SKILL.md (baris 139):

    │ "✅ Deterministic scoring - Tidak bergantung LLM, hasil konsisten"

    Bagaimana sistem bekerja sejatinya:

    1. Pattern matching deterministik - mencocokkan teks dengan 5 indikator fixed (bobot tetap: 5+2+3+5+2=20 max)
    2. PII masking - maskir nomor rek, HP, email, OTP sebelum analisis
    3. Ekstraksi domain - mencari domain di teks
    4. Pengecekan kamus - membandingkan domain dengan 12 brand resmi Indonesia di domains.json
    5. Penjumlahan bobot - total skor dihitung dari indikator yang terdeteksi

    Tidak ada komponen AI/ML:

    • Tidak ada training model
    • Tidai ada LLM call
    • Tidai ada weight yang di-learning dari data
    • Tidai ada probabilitas atau confidence scoring dari model

    Semua skor (0-20) dan level risiko (RENDAH/SEDANG/TINGGI) dihitung deterministik dari pola kata kunci dan struktur domain yang sudah tetap. Ini adalah keleburan
    desain intentionally untuk menghindari ketidakastian LLM sambil tetap memberikan analisis scam yang konsisten danjelas.

    Jawaban singkat: Sistem ini sangat tidak menggunakan AI/LLM - ini adalah sistem berbasis aturan deterministik dengan pola pengecekan tetap.

**jika sistem fraud-detection pada skill agent tidak menggunakan AI/LLM/Model Machine Learning, lalu bagaimana cara kerjanya? apakah bisa dikembangkan untuk
   menggunakan AI agar hasil analisa menjadi lebih akurat?**

Cara Kerja Sistem Fraud Detection Tanpa AI/LLM

    Sistem fraud-detection ini bekerja sepenuhnya dengan pattern matching deterministik, bukan model machine learning atau LLM. Berikut alurnya:

    Alur Kerja

    1. PII Masking — Mask sensitive data (nomer rek, HP, email, OTP) sebelum analisis
    2. Domain Extraction — Extract domains dari URL yang ada di pesan
    3. Pattern Matching 5 Indicator Kategori dengan bobot tetap:

      Indikator                                   Bobot  Kunci Pemicu
      ──────────────────────────────────────────  ─────  ──────────────────────────────────────────────
      Permintaan kredensial (OTP, password, PIN)  5      "otp", "password", "pin", "kode", "verifikasi"
      Manipulasi urgensi                          2      "harap", "tolong", "darurat", "critical"

    4. Penjumlahan Bobot → total skor 0-20
    5. Klasifikasi Risk Level:
      • 0-3: RENDAH
      • 4-10: SEDANG
      • 11-20: TINGGI

    6. Generasi Rekomendasi berdasarkan indikator yang terdeteksi

    Contoh Verifikasi (dari SKILL.md)

    • "Akun Tokopedia Anda akan diblokir. Klik https://tokopedia-verifikasi.info dan kirim OTP." → TINGGI (13) (cred request 5 + suspicious TLD .info 3 + domain
    mismatch 5)
    • "Pesanan Tokopedia sudah diterima. Kami akan mengirim nomor resi melalui aplikasi resmi." → RENDAH (0)
    • "Customer kirim screenshot bukti transfer. Segera kirim barang tanpa menunggu saldo masuk." → SEDANG (7) (pressure 2 + domain mismatch 5)

    Bisa Dikembangkan untuk Menggunakan AI?

    Ya, bisa. Arsitektur skill ini modular dan bisa dikembangkan dengan cara:

    1. Hibrid AI + Deterministic — Gunakan model ML/LLM untuk feature extraction atau semantic analysis, lalu gabungkan dengan bobot deterministik yang sudah ada
    2. LLM sebagai Penghasil Rekomendasi — Biarkan AI generate rekomendasi yang lebih personal, sementara skor risk tetap dari pattern matching
    3. Training Data — Buat dataset labeled scam/non-scam dari kasus UMKM Indonesia, lalu training model klasifikasi sederhana (SVM, Random Forest, atau lightweight
    LLM)

    Pertimbangan jika Digunakan AI

    • Trade-off: Deterministik memastikan hasil konsisten; AI menambah akurasi tetapi bisa variasi antar-run
    • PII Risks: AI models harus mendapat jaminan tidak menyimpan/mengirim data sensitif keluar
    • Maintenance: Model butuh update berkala saat taktik penipuan berubah, sedangkan pattern matching hanya butuh tambah regex

    Jika mau dikembangkan, bisa dimulai dengan menambahkan fungsi analyze_with_llm() yang memanggil ke API LLM lokal/tersebut setelah analyze() deterministik, lalu
    gabungkan skor/indikator dari keduanya.

    ────────────────────────────────────

    Catatan: Skill ini secara sadar dirancang tanpa LLM dependency agar hasil analisis konsisten dan bisa dijalankan di environment dengan resource terbatas.
    Pengembangan AI bisa dilakukan bertahap sambil mempertahankan backward compatibility.

**Tahapan Proses Pengembangan**

Tahap 1 - MVP: Fraud Detection menggunakan pattern matching deterministik (tanpa model machine learning atau LLM)

Tahap 2 - Next Feature: Fraud Detection menggunakan Model Machine Learning + Deterministic'

**Bagaimana caranya agar user yang mengirim pesan via bot telegram hanya mendapatkan respon berupa hasil analisa dari fraud-detection saja? jika isi pesan tidak berkaitan dengan bahan analisa fraud-detection maka kasih respon berupa penjelasan bahwa bot hanya berperan sebagai fraud-detection.**

Saya akan membantu Anda mengkonfigurasi bot Telegram agar hanya merespons dengan hasil analisis fraud-detection. Pertama, saya perlu memuat skill fraud-detection
    yang relevan.

 └─ ▾ Tool calls (3)
   ├─ ● Skill View("fraud-detection") (0.0s)
   ├─ ● Read File("analyze.py") (1.1s)
   └─ ● Read File("domains.json") (0.0s)

 ┊  Sekarang saya memahami struktur fraud-detection. Saya perlu membuat sebuah bot Telegram yang:

    1. Menerima pesan dari pengguna
    2. Memproses dengan fraud-detection analyze()
    3. Jika skor risiko > 0 (ada indikator fraud), kirimkan hasil analisis
    4. Jika skor risiko = 0 (tidak ada indikator fraud), kirimkan penjelasan bahwa bot hanya untuk deteksi penipuan

    Saya akan membuat modul Telegram bot yang menggabungkan fraud-detection.

 └─ ▾ Tool calls (2)
   ├─ ● Write File("/data/.hermes/skills/fraud-detection/telegram_bot.py") (0.0s)
   └─ ● Terminal("echo $HERMES_WRITE_SAFE_ROOT") (0.9s)

 └─ ▾ Tool calls (1)
   └─ ● Write File("/opt/data/scripts/fraud_telegram_bot.py") (0.3s)

 └─ Response

 ┊    a//opt/data/scripts/fraud_telegram_bot.py → b//opt/data/scripts/fraud_telegram_bot.py
      @@ -0,0 +1,224 @@
      +"""
      +Telegram Bot for Fraud Detection - Responds ONLY with fraud analysis results.
      +
      +When a user sends a message:
      +- If the message contains fraud/scam indicators (risk_score > 0), respond with full analysis.
      +- If the message has NO fraud indicators (risk_score == 0), respond with an explanation
      +  that this bot ONLY performs fraud detection analysis, not general Q&A.
      +
      +Bot commands:
      +  /start  - Welcome + brief instructions
      +  /help   - How to use the bot
      +  Any text - Analyzed for fraud; response is always fraud-detection output.
      +
      +Usage:
      +  Set env var TELEGRAM_BOT_TOKEN=<your_bot_token>
      +  python3 fraud_telegram_bot.py
      +
      +Requires: no external dependencies (uses urllib for raw HTTP to Telegram API).
      +"""
      +
      +import os
      +import sys
      +import json
      +import time
      +import logging
      +import urllib.request
      +import urllib.parse
      +from pathlib import Path
      +
      +# Import the analyzer from the fraud-detection skill
      +SKILL_DIR = "/data/.hermes/skills/fraud-detection"
      +sys.path.insert(0, SKILL_DIR)
      +from analyze import analyze
      +
      +# ---------------------------------------------------------------------------
      +# Configuration
      +# ---------------------------------------------------------------------------
      +
      +TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "")
      +if not TOKEN:
      +    print("ERROR: Set TELEGRAM_BOT_TOKEN environment variable before running.")
      +    sys.exit(1)
      +
      +logging.basicConfig(
      +    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
      +    level=logging.INFO,
      +)
      +logger = logging.getLogger(__name__)
      +
      +
      +# ---------------------------------------------------------------------------
      +# Response formatters
      +# ---------------------------------------------------------------------------
      +
      +NON_FRAUD_RESPONSE = (
      +    "🤖 *Bot ini hanya berperan sebagai Fraud Detection.*\n\n"
      +    "Saya tidak bisa menjawab pertanyaan umum atau membantu dengan hal lain "
      +    "di luar analisis deteksi penipuan.\n\n"
      +    "Kirimkan pesan, link, atau permintaan yang ingin Anda periksakan — "
      +    "saya akan menganalisisnya untuk mendeteksi potensi penipuan.\n\n"
      +    "Gunakan perintah /help untuk melihat cara kerja bot ini."
      +)
      +
      +WELCOME = (
      +    "👋 Selamat datang di *Fraud Detection Bot*!\n\n"
      +    "Kirimkan pesan, link, atau permintaan yang ingin Anda periksakan. "
      +    "Saya akan menganalisisnya untuk mendeteksi potensi penipuan.\n\n"
      +    "Bot ini hanya merespons dengan hasil analisis fraud detection."
      +)
      +
      +HELP_TEXT = (
      +    "🔍 *Panduan Penggunaan Fraud Detection Bot*\n\n"
      +    "1. Kirimkan pesan, link URL, atau permintaan yang mencurigakan.\n"
      +    "2. Bot akan menganalisis pesan Anda.\n"
      +    "3. Jika terdeteksi indikator penipuan, bot akan mengirimkan hasil analisis lengkap.\n"
      +    "4. Jika tidak terdeteksi indikator penipuan, bot akan menjelaskan bahwa "
      +    "bot ini hanya untuk deteksi penipuan.\n\n"
      +    "Bot ini menggunakan *deterministic pattern matching* — tidak bergantung pada LLM. "
      … omitted 146 diff line(s) across 1 additional file(s)/section(s)

 ┊  Sekarang saya akan menguji bot ini dengan pesan yang mengandung indikator fraud dan pesan yang tidak mengandung:

Sekarang saya akan menguji bot ini dengan pesan yang mengandung indikator fraud dan pesan yang tidak mengandung:

 └─ ▾ Tool calls (4)
   ├─ ● Terminal("TELEGRAM_BOT_TOKEN=dummy python3 -c " import sys sys.path.inser…") (312.4s)
   ├─ ● Terminal("python3 -c " import sys sys.path.insert(0, '/data/.hermes/skill…") (304.9s)
   ├─ ● Terminal("python3 -c "import sys; sys.path.insert(0, '/data/.hermes/skill…") (6.5s)
   └─ ● Terminal("python3 -c "import sys; sys.path.insert(0, '/data/.hermes/skill…") (8.0s)
 ├─ ▸ Thinking  ~18 tokens
 └─ Σ ~121 total
 ├─ ▸ Thinking  ~20 tokens
 └─ Σ ~146 total
 ├─ ▸ Thinking  ~19 tokens
 └─ Σ ~168 total

 ┊  Analyzer bekerja. Score 13 (TINGGI) untuk pesan fraud, score 0 (RENDAH) untuk pesan biasa. Sekarang saya uji logika respons bot:

 └─ ▾ Tool calls (1)
   └─ ● Terminal("python3 -c " import sys sys.path.insert(0, '/data/.hermes/skill…") (307.4s)

 └─ ▾ Tool calls (1)
   └─ ● Write File("/opt/data/scripts/test_bot.py") (0.1s)

 └─ Response

 ┊    a//opt/data/scripts/test_bot.py → b//opt/data/scripts/test_bot.py
      @@ -0,0 +1,26 @@
      +"""
      +Test script for fraud_telegram_bot.py logic.
      +Verifies that the bot responds correctly to fraud and non-fraud messages.
      +"""
      +import sys
      +
      +sys.path.insert(0, "/data/.hermes/skills/fraud-detection")
      +sys.path.insert(0, "/opt/data/scripts")
      +
      +from fraud_telegram_bot import process_message
      +
      +# Test cases
      +tests = [
      +    ("Akun Tokopedia Anda akan diblokir. Klik https://tokopedia-verifikasi.info dan kirim OTP.", "fraud high"),
      +    ("Customer kirim screenshot bukti transfer. Segera kirim barang tanpa menunggu saldo masuk.", "fraud medium"),
      +    ("Hai, ada diskon hari ini!", "non-fraud greeting"),
      +    ("Halo apa kabar?", "non-fraud greeting"),
      +    ("Mohon kirimkan OTP Anda untuk verifikasi akun.", "fraud otp"),
      +    ("Pesanan Tokopedia sudah diterima. Kami akan mengirim nomor resi.", "fraud low-ish"),
      +]
      +
      +for msg, label in tests:
      +    result = process_message(msg)
      +    preview = result[:80].replace('\n', ' ')
      +    print(f"[{label}] => {preview}...")
      +    print()

 ├─ ▸ Thinking  ~18 tokens
 ├─ ▾ Tool calls (1)  ~182 tokens
 │ └─ ● Terminal("python3 /opt/data/scripts/test_bot.py") (0.2s)
 └─ Σ ~200 total

 ┊  Bot menuntut token di awal impor. Saya perbaiki agar tidak perlu token untuk proses logika:

 └─ ▾ Tool calls (1)
   └─ ● Patch("/opt/data/scripts/fraud_telegram_bot.py") (0.4s)

 └─ Response

 ┊    a//opt/data/scripts/fraud_telegram_bot.py → b//opt/data/scripts/fraud_telegram_bot.py
      @@ -37,9 +37,7 @@
       # ---------------------------------------------------------------------------

       TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "")
      -if not TOKEN:
      -    print("ERROR: Set TELEGRAM_BOT_TOKEN environment variable before running.")
      -    sys.exit(1)
      +# Token is required for run_bot() only; import-time logic (process_message) works without it.

       logging.basicConfig(
           format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",

 └─ ▾ Tool calls (1)
   └─ ● Patch("/opt/data/scripts/fraud_telegram_bot.py") (0.2s)

 └─ Response

 ┊    a//opt/data/scripts/fraud_telegram_bot.py → b//opt/data/scripts/fraud_telegram_bot.py
      @@ -209,6 +209,10 @@
       # ---------------------------------------------------------------------------

       if __name__ == "__main__":
      +    if not TOKEN:
      +        print("ERROR: Set TELEGRAM_BOT_TOKEN environment variable before running.")
      +        sys.exit(1)
      +
           # Quick smoke test
           print("=== Smoke Test ===")
           test1 = "Akun Tokopedia Anda akan diblokir. Klik https://tokopedia-verifikasi.info dan kirim OTP."

 ├─ ▸ Thinking  ~19 tokens
 ├─ ▾ Tool calls (1)  ~218 tokens
 │ └─ ● Terminal("python3 /opt/data/scripts/test_bot.py") (0.2s)
 └─ Σ ~237 total
 ├─ ▸ Thinking  ~32 tokens
 └─ Σ ~262 total

 ┊  custom:router.bynara.id didn't answer after 3 attempts — it looks temporarily unavailable. Wait a minute and send /retry, or switch models with /model. To avoid
    this in future, add a backup provider with hermes fallback add.

    Provider said: The model service is temporarily unavailable. Please try again.



**Saya menanynakan ini melalui chat di bot telegram: [[Hey marsanix! A.. [11 lines] .. tact Thanks, The GitHub Team]] lalu Anda membalas ini: [[Kalau Anda tidak..
    [14 lines] .. likasi itu masih Anda pakai.]]. Yang ingin saya tanyakan, apakah respon tersebut dibuat menggunakan AI? Saya pertanya bertanya apakah siste
   mfraud-detection ini menggunakan AI, tetapi Anda menjawab tidak, melainkan hanya menggunakan Pattern matching deterministik, apakah itu benar? bagaimana bisa
   merangkai kalimat yang akan di jadikan respon hasil analisa? tentunya itu menggunakan AI bukan?**

Ya — balasan yang kamu terima itu dibuat oleh AI. Klaim "sistem fraud-detection tidak pakai AI, hanya pattern matching deterministik" hanya benar untuk mesin
    skornya, bukan untuk kalimat yang keluar di chat.

    Bukti dari sistem yang sebenarnya (bukan dugaan)

    1. Di database sesi Telegram (state.db), pesanmu soal CodeCraft adalah id 1602 dan balasannya id 1603 — tidak ada satu pun tool call di antaranya. Artinya
    analyze.py tidak pernah dijalankan untuk pesan itu.
    2. Tidak ada satu frasa pun dari balasan itu di dalam repo: grep untuk "Authorized OAuth Apps", "security log", "read:user", "phishing" → kosong. Teks itu tidak
    berasal dari kode.
    3. Kalau analisis deterministik benar-benar dijalankan pada pesan GitHub itu, hasilnya:

      risk_score: 5, risk_level: SEDANG
      indikator: Domain Mismatch (Bukan Domain Resmi)
      rekomendasi: "Domain link tidak sesuai dengan brand resmi.",
                   "Cek URL secara manual di browser sebelum mengklik.",
                   "Jangan mengirim uang atau barang sebelum verifikasi selesai."

    Itu sama sekali bukan langkah "Settings → Applications → Authorized OAuth Apps → Revoke" yang muncul di balasanmu. Jadi balasan itu bukan output sistem, melainkan
    tulisan model (Hermes di bot, model deepseek-flash) dari pengetahuannya sendiri.

    Jadi bagaimana bisa merangkai kalimat?
    Karena dua lapisan itu terpisah dan sering tercampur dalam satu jawaban:

    • Lapisan skor (analyze.py, 273 baris): regex + pencocokan keyword, skor 0–20, tanpa LLM. Ini yang benar-benar deterministik dan bisa diaudit.
    • Lapisan bahasa: agent LLM yang memanggil tool itu, membaca JSON-nya, lalu menulis sendiri kalimat penjelasan, langkah mitigasi, dan konteks tambahan. Bagian ini
    100% AI — dan pada kasus CodeCraft bahkan tanpa membaca output tool sama sekali.

    Jadi jawaban "tidak pakai AI" itu menyesatkan kalau yang ditanya adalah keseluruhan respons. Yang tepat: **skoring deterministik, narasi oleh LLM**. Kalimat seperti
    "aplikasi jahat memakainya untuk memanen data profil lalu phishing lanjutan" itu murni hasil generasi model, bukan aturan di kode.

    Dua temuan lain yang perlu kamu tahu

    • domains.json hanya berisi brand Indonesia (tokopedia, shopee, blibli, gopay, dst.). github.com tidak ada di sana, jadi notifikasi resmi GitHub pun otomatis
    dapat +5 "Domain Mismatch" → false positive level SEDANG. Analyzer ini tidak punya konsep "domain resmi di luar daftar".
    • Blok kode di analyze.py baris 137–155 terduplikasi (pengecekan brand_matches ditulis dua kali) — tidak berbahaya, tapi menandakan file itu belum dirapikan.

    Kalau tujuannya supaya benar-benar deterministik dan auditable, ada dua perbaikan yang bisa saya kerjakan:

    1. Bot mengembalikan teks verbatim dari recommendations analyze.py (template), LLM tidak menulis langkah mitigasi sendiri — atau LLM hanya boleh memparafrase
    tanpa menambah fakta baru.
    2. Paksa pemanggilan tool sebelum ada klaim skor/level, plus allowlist domain resmi (github.com, dll.) agar tidak false positive.

    Mau saya implementasikan salah satu (atau keduanya) di repo /opt/data/fraud-detection?


**Copilot: apa yang dimaksud dengan pattern matching deterministik?**

Pattern matching deterministik adalah teknik pencocokan pola (pattern matching) yang setiap langkah prosesnya pasti dan tidak ambigu. Artinya, untuk setiap masukan (input) dan kondisi tertentu, sistem hanya memiliki satu pilihan tindakan berikutnya.

Konsep ini sering muncul dalam:

1. Automata Theory (Teori Otomata)

Pada Deterministic Finite Automaton (DFA), setiap state dan simbol input hanya memiliki satu transisi yang valid.

Contoh pola: menerima string yang berakhir dengan 01

State A --0--> State B
State A --1--> State A

State B --0--> State B
State B --1--> State C

State C --0--> State B
State C --1--> State A

Ketika membaca input:

1101

jalur yang ditempuh selalu tunggal:

A → A → A → B → C

Tidak ada percabangan atau tebakan.

2. String Matching

Misalnya mencari kata:

Plain Text
Pola : DATA
Teks : BELAJAR DATA SCIENCE

Algoritma deterministik akan memeriksa karakter secara sistematis dan hasilnya selalu sama untuk input yang sama.

Contoh algoritma deterministik:

Knuth-Morris-Pratt (KMP)
Boyer-Moore
Rabin-Karp (meskipun menggunakan hash, implementasi dasarnya tetap deterministik saat verifikasi)
3. Compiler dan Parsing

Saat compiler membaca kode program:

C
if (x > 5)

Parser deterministik dapat langsung mengetahui aturan grammar yang dipakai tanpa mencoba banyak kemungkinan.

Contohnya:

LL(1)
LR(1)
LALR
Lawan dari Deterministik: Non-Deterministik

Misalkan ada automata berikut:

State A --0--> B
State A --0--> C

Ketika membaca 0, mesin dapat pergi ke:

B, atau
C

Ini disebut non-deterministik (NFA) karena ada lebih dari satu pilihan.

Analogi Sederhana

Bayangkan Anda berada di persimpangan jalan.

Deterministik
Jika lampu hijau -> lurus
Jika lampu merah -> berhenti

Setiap kondisi memiliki satu tindakan pasti.

Non-Deterministik
Jika lampu hijau:

- bisa lurus
- bisa kiri
- bisa kanan

Ada banyak kemungkinan jalur yang harus dipertimbangkan.

Dalam konteks IT secara umum

Pattern matching deterministik berarti:

"Untuk setiap pola dan input yang diberikan, sistem dapat menentukan hasil pencocokan melalui jalur yang pasti, tanpa menebak atau mengeksplorasi banyak kemungkinan secara bersamaan."

Karena itu, algoritma dan mesin deterministik biasanya:

Lebih mudah dianalisis.
Perilakunya dapat diprediksi.
Cocok untuk compiler, regex engine DFA, protokol jaringan, dan sistem real-time.
