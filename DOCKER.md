# 🐳 Menjalankan & Publish Raksana AI sebagai Docker Image

Panduan ini menjelaskan cara mem-build aplikasi **Raksana AI — Anti-Scam & Risk Advisor** menjadi Docker image dan mem-publish-nya ke **Docker Hub**.

---

## 📋 Prasyarat

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Windows/macOS) atau Docker Engine (Linux) — versi 20.10+
- Akun [Docker Hub](https://hub.docker.com/) (gratis) untuk publish
- Docker daemon sudah berjalan (ikon Docker Desktop berstatus **Running**)

Verifikasi:

```bash
docker --version
docker info
```

---

## 📁 File Docker yang Tersedia

| File                   | Fungsi                                                                                     |
| ---------------------- | ------------------------------------------------------------------------------------------ |
| `Dockerfile`         | Resep image production (Python 3.12-slim + Gunicorn, user non-root, healthcheck)           |
| `.dockerignore`      | Mengecualikan `venv/`, `__pycache__/`, `.git/`, file OS & dokumen dari build context |
| `docker-compose.yml` | Menjalankan image dengan satu perintah                                                     |
| `requirements.txt`   | Dependensi aplikasi (`Flask`)                                                            |

> Catatan: `gunicorn` di-install di dalam Dockerfile (bukan di `requirements.txt`) karena Gunicorn tidak berjalan di Windows untuk pengembangan lokal.

---

## 1️⃣ Build Image Secara Lokal

```bash
# Dari root folder proyek (folder yang berisi Dockerfile)
docker build -t raksana-ai:1.0.0 .
```

Cek hasilnya:

```bash
docker images raksana-ai
```

---

## 2️⃣ Jalankan Container

```bash
docker run -d \
  --name raksana-ai \
  -p 5000:5000 \
  --restart unless-stopped \
  raksana-ai:1.0.0
```

Buka **http://localhost:5000**.

Uji endpoint kesehatan & API:

```bash
curl http://localhost:5000/api/health

curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d "{\"message\":\"Akun BCA Anda diblokir, klik https://bca-verifikasi.com dan kirim OTP\"}"
```

### Menggunakan Docker Compose (alternatif)

```bash
docker compose up -d --build
docker compose logs -f
docker compose down
```

---

## ⚙️ Konfigurasi Container

Dapat diubah lewat variabel environment (`-e` atau blok `environment:` di compose):

| Variabel             | Default          | Keterangan                                                                                        |
| -------------------- | ---------------- | ------------------------------------------------------------------------------------------------- |
| `PORT`             | `5000`         | Port internal aplikasi                                                                            |
| `WEB_CONCURRENCY`  | `4`            | Jumlah worker Gunicorn                                                                            |
| `HOST`             | `0.0.0.0`      | Bind address                                                                                      |
| `HERMES_BASE_URL`  | *(kosong)*     | Base URL Hermes API server, mis. `http://host.docker.internal:8642/v1`. Kosong = narasi AI mati |
| `HERMES_API_KEY`   | *(kosong)*     | Bearer token, harus sama dengan `API_SERVER_KEY` di Hermes                                      |
| `HERMES_MODEL`     | `hermes-agent` | Nama model yang diumumkan Hermes (`GET /v1/models`)                                             |
| `HERMES_TIMEOUT`   | `25`           | Batas waktu panggilan ke Hermes (detik)                                                           |
| `HERMES_NARRATIVE` | `1`            | Set `0` untuk mematikan narasi walau URL diisi                                                  |

Contoh mengubah port host menjadi 8080:

```bash
docker run -d -p 8080:5000 -e WEB_CONCURRENCY=2 raksana-ai:1.0.0
```

Healthcheck container dapat dilihat dengan:

```bash
docker inspect --format='{{json .State.Health}}' raksana-ai
```

---

## 3️⃣ Publish ke Docker Hub

### a. Login

```bash
docker login
```

Masukkan **Docker ID** (username, bukan email) dan password/token.

> Disarankan memakai **Personal Access Token** (Docker Hub → Account Settings → Security → New Access Token) alih-alih password akun.

### b. Beri tag sesuai format `USERNAME/NAMA-IMAGE:TAG`

```bash
# Ganti <username> dengan Docker Hub ID Anda
docker tag raksana-ai:1.0.0 <username>/raksana-ai:1.0.0
docker tag raksana-ai:1.0.0 <username>/raksana-ai:latest
```

### c. Push

```bash
docker push <username>/raksana-ai:1.0.0
docker push <username>/raksana-ai:latest
```

Image akan tersedia di `https://hub.docker.com/r/<username>/raksana-ai`.

### d. (Opsional) Build multi-arsitektur

Agar image bisa dipakai di server AMD64 maupun Apple Silicon/Mac ARM:

```bash
docker buildx create --use --name multiarch 2>/dev/null || docker buildx use multiarch

docker buildx build \
  --platform linux/amd64,linux/arm64 \
  -t <username>/raksana-ai:1.0.0 \
  -t <username>/raksana-ai:latest \
  --push .
```

---

## 4️⃣ Menjalankan Image dari Docker Hub (di mesin/server lain)

```bash
docker pull <username>/raksana-ai:1.0.0
docker run -d -p 5000:5000 --name raksana-ai <username>/raksana-ai:1.0.0
```

---

## 🤖 Integrasi Narasi AI dengan Hermes Agent (Opsional)

Skor risiko, level, indikator, dan rekomendasi **selalu** dihitung oleh mesin deterministik (`fraud-detection/analyze.py`). Hermes Agent hanya dipakai untuk **menyusun ulang bahasanya** agar lebih mudah dipahami. Jika Hermes tidak tersedia, aplikasi tetap berjalan dan `narrative` bernilai `null`.

### a. Aktifkan API server di sisi Hermes

Hermes menyediakan API server OpenAI-compatible pada port `8642`:

```bash
export API_SERVER_ENABLED=true
export API_SERVER_HOST=0.0.0.0      # wajib + API_SERVER_KEY jika diakses dari luar localhost
export API_SERVER_PORT=8642
export API_SERVER_KEY="rahasia-panjang-anda"

hermes gateway    # jalankan API server (sesuai instalasi Hermes Anda)
```

Pastikan provider model sudah dikonfigurasi di Hermes (`hermes model`) karena Hermes hanya meneruskan permintaan ke provider LLM.

Verifikasi dari mesin web:

```bash
curl http://host.docker.internal:8642/v1/models \
  -H "Authorization: Bearer rahasia-panjang-anda"
```

### b. Arahkan aplikasi web ke Hermes

Salin `.env.example` menjadi `.env` lalu isi:

```bash
cp .env.example .env
```

```dotenv
HERMES_BASE_URL=http://host.docker.internal:8642/v1
HERMES_API_KEY=rahasia-panjang-anda
HERMES_MODEL=hermes-agent
```

Lalu jalankan ulang:

```bash
docker compose up -d --build
```

`docker-compose.yml` sudah menambahkan `host.docker.internal:host-gateway` sehingga container bisa menjangkau Hermes di host (Docker Desktop maupun Linux).

Jika Hermes berada di **container lain**, letakkan keduanya di network Docker yang sama dan gunakan `HERMES_BASE_URL=http://<nama-service>:8642/v1`.

### c. Cek hasilnya

```bash
curl http://localhost:5000/api/health
# "hermes_narrative": true
```

Respons `/api/analyze` akan memiliki field tambahan:

```json
{
  "narrative": "Pesan ini mengandung permintaan OTP ... (penjelasan dari AI)",
  "narrative_engine": "hermes",
  "narrative_model": "hermes-agent"
}
```

> ⚠️ **Keamanan:** jangan mengekspos API server Hermes langsung ke internet. Gunakan jaringan privat atau reverse proxy dengan TLS. Kunci `API_SERVER_KEY` hanya dikirim sebagai header Bearer dari container web.

---

## 🔒 Ringkasan Desain Image

- **Base image kecil**: `python:3.12-slim`
- **Production server**: Gunicorn (bukan Flask dev server), `4` worker × `2` thread
- **Non-root user** (`uid 1001`) sehingga container aman dijalankan di platform seperti Kubernetes/OpenShift
- **Healthcheck** otomatis ke `/api/health`
- **Layer caching**: `requirements.txt` di-copy lebih dulu sebelum source code
- **Build context bersih**: `venv/`, cache Python, `.git`, `.DS_Store`, `__MACOSX` tidak ikut terkirim

---

## 🧰 Troubleshooting

| Masalah                                                | Solusi                                                                                       |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| `error during connect ... docker_engine`             | Docker Desktop belum berjalan. Jalankan Docker Desktop lalu tunggu status **Running**. |
| `port is already allocated`                          | Port 5000 dipakai proses lain (di macOS sering AirPlay Receiver). Gunakan `-p 8080:5000`.  |
| Build terasa lambat                                    | Pertama kali build mengunduh base image. Build berikutnya memakai cache.                     |
| `denied: requested access to the resource is denied` | Pastikan sudah `docker login` dan tag berformat `<username>/<nama>`.                     |
| Container langsung berhenti                            | Lihat log: `docker logs raksana-ai`.                                                       |
| Ubah kode tidak berpengaruh                            | Rebuild: `docker compose up -d --build` atau `docker build -t raksana-ai:1.0.0 .`        |

---

## 📌 Perintah Cepat (Cheat Sheet)

```bash
docker build -t raksana-ai:1.0.0 .                 # build
docker run -d -p 5000:5000 --name raksana-ai raksana-ai:1.0.0
docker ps                                          # container berjalan
docker logs -f raksana-ai                          # lihat log
docker exec -it raksana-ai sh                      # masuk ke container
docker stop raksana-ai && docker rm raksana-ai     # hentikan & hapus
```
