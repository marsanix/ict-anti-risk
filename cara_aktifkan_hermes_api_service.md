
Belum aktif. Yang jalan sekarang cuma gateway Hermes (di port 59815) dan dashboard (8089) — itu web UI, bukan API. API serv     er OpenAI-compatible-nya belum di-enable dan tidak listen sama sekali; port 8642 tertutup. Tidak ada variabel API_SERVER_*      di environment gateway, dan blok gateway.api_server di config.yaml baru punya max_concurrent_runs dan batas output history      — tanpa enabled dan tanpa key.

Soal base_url dan api_key:

- base_url default: http://127.0.0.1:8642/v1 (port bisa diganti lewat API_SERVER_PORT).
- api_key: tidak ada yang sudah diterbitkan. API_SERVER_KEY adalah kunci yang kamu tentukan sendiri, wajib diisi. Cara pali     ng gampang di ~/.hermes/.env:

  API_SERVER_ENABLED=true
  API_SERVER_KEY=<kunci acak panjang></kunci>

  Generate kuncinya: openssl rand -hex 32. Alternatifnya gateway.api_server.key di config.yaml, tapi env lebih praktis dan      env menutupi nilai config.

Langkahnya:

1. Tambah dua baris tersebut ke ~/.hermes/.env.
2. Restart gateway (hermes gateway, atau service yang memprosesnya).
3. Tes: curl -s http://127.0.0.1:8642/v1/models -H "Authorization: Bearer <API_SERVER_KEY>".

Untuk klien OpenAI-compatible, isi OPENAI_API_KEY dengan nilai API_SERVER_KEY yang sama, dan OPENAI_API_BASE_URL dengan htt     p://127.0.0.1:8642/v1.

Catatan keamanan: API server default bind 127.0.0.1, dan ia punya full toolset termasuk terminal — siapa pun yang menyimpan      key bisa menjalankan perintah di mesin ini. Jangan terbuka ke internet tanpa key kuat dan reverse proxy/autentikasi.

Mau saya aktifkan sekarang? Saya bisa generate key, simpan di .env, restart gateway, lalu tes /v1/models dan /v1/chat/compl     etions. Tapi restart gateway bisa membuat sesi singkat putus, jadi saya konfirmasi dulu.


Menjalankan container dengan otomatis membuat file .env:


docker run -d
  --name hermes-app
  -v /path/di/host/.env:/app/.env:ro
  nama-image:tag


docker run -d --name raksana-ai -v .env:/app/.env:ro raksana-ai:latest


Masuk ke container dengan root: docker exec -u 0 -it raksana-ai /bin/bash
