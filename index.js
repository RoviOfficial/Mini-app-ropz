<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Ropz Mini App</title>
<style>
  body {
    font-family: 'Poppins', sans-serif;
    background: linear-gradient(135deg, #1f1c2c, #928dab);
    color: #fff;
    text-align: center;
    padding: 20px;
    margin: 0;
  }
  h1 { font-size: 28px; margin-top: 10px; }
  .menu {
    display: grid;
    grid-template-columns: 1fr;
    gap: 15px;
    margin-top: 40px;
  }
  button {
    background: #2d2a3f;
    color: #fff;
    padding: 15px;
    border: none;
    border-radius: 12px;
    font-size: 18px;
    cursor: pointer;
    transition: 0.3s;
  }
  button:hover { background: #433d60; }
  .content {
    margin-top: 30px;
    background: #2a263a;
    padding: 20px;
    border-radius: 12px;
  }
  input {
    width: 80%;
    padding: 10px;
    border-radius: 8px;
    border: none;
    margin-top: 10px;
  }
  a { color: #ffd369; }
  footer {
    margin-top: 40px;
    font-size: 13px;
    opacity: 0.7;
  }
  pre {
    text-align: left;
    background: #1f1b2e;
    padding: 10px;
    border-radius: 10px;
    overflow-x: auto;
  }
</style>
</head>
<body>
  <h1>🌟 Ropz Mini App</h1>
  <p>Pilih menu fitur yang ingin digunakan</p>

  <div class="menu">
    <button onclick="showSection('anime')">🎨 Ubah Foto Jadi Anime</button>
    <button onclick="showSection('iqc')">💬 Quoted iPhone</button>
    <button onclick="showSection('html')">🌐 Ambil HTML</button>
    <button onclick="showSection('ig')">📸 Download Instagram</button>
    <button onclick="showSection('idch')">🟢 Cek ID Channel WhatsApp</button>
    <button onclick="showSection('trackip')">📍 Lacak IP Address</button>
    <button onclick="showSection('khodam')">🪬 Cek Khodam</button>
    <button onclick="showSection('info')">ℹ️ Tentang</button>
  </div>

  <div id="content" class="content"></div>

  <footer>© 2025 Ropz Project | HTML Only Mini Panel</footer>

  <script>
    async function showSection(menu) {
      const content = document.getElementById('content');

      if (menu === 'anime') {
        content.innerHTML = `
          <h2>🎨 Ubah Foto Jadi Anime</h2>
          <p>Gunakan perintah di bot Telegram kamu:</p>
          <pre>/toanime atau /jadianime</pre>
          <p>Kirim foto dan bot akan mengubahnya menjadi gaya anime.</p>`;
      }

      else if (menu === 'iqc') {
        content.innerHTML = `
          <h2>💬 Quoted iPhone</h2>
          <p>Buat pesan iPhone aesthetic:</p>
          <pre>/iqc jam|batre|provider|pesan</pre>
          <p>Contoh: <code>/iqc 18:00|90|Telkomsel|Halo bro!</code></p>`;
      }

      else if (menu === 'html') {
        content.innerHTML = `
          <h2>🌐 Ambil HTML</h2>
          <p>Gunakan perintah di bot:</p>
          <pre>/gethtml https://example.com</pre>`;
      }

      else if (menu === 'ig') {
        content.innerHTML = `
          <h2>📸 Download Instagram</h2>
          <p>Unduh Reel, Post, Story dari Instagram:</p>
          <pre>/ig https://www.instagram.com/reel/xxxxx/</pre>`;
      }

      else if (menu === 'idch') {
        content.innerHTML = `
          <h2>🟢 Cek ID Channel WhatsApp</h2>
          <p>Gunakan format:</p>
          <pre>/idch https://whatsapp.com/channel/xxxxxx</pre>`;
      }

      else if (menu === 'trackip') {
        content.innerHTML = `
          <h2>📍 Lacak IP Address</h2>
          <p>Masukkan IP untuk dilacak:</p>
          <input id="ipInput" type="text" placeholder="Contoh: 8.8.8.8">
          <button onclick="trackIP()">Lacak Sekarang</button>
          <div id="ipResult" style="margin-top:20px;"></div>
        `;
      }

      else if (menu === 'khodam') {
        content.innerHTML = `
          <h2>🪬 Cek Khodam</h2>
          <p>Masukkan nama kamu untuk melihat khodam random:</p>
          <input id="namaInput" type="text" placeholder="Contoh: Rovi">
          <button onclick="cekKhodam()">Cek Sekarang</button>
          <div id="khodamResult" style="margin-top:20px;"></div>
        `;
      }

      else if (menu === 'info') {
        content.innerHTML = `
          <h2>ℹ️ Tentang</h2>
          <p><b>Ropz Project</b> Mini Panel</p>
          <p>Fitur: Anime, Quoted iPhone, HTML Grabber, Instagram DL, Cek Channel WA, IP Tracker, Cek Khodam.</p>
          <p><b>Bot Telegram:</b> @Addtssoken_bot</p>
          <p><b>Versi:</b> 1.4</p>`;
      }
    }

    async function trackIP() {
      const ip = document.getElementById('ipInput').value.trim();
      const resultDiv = document.getElementById('ipResult');
      if (!ip) return resultDiv.innerHTML = "⚠️ Masukkan IP terlebih dahulu!";
      resultDiv.innerHTML = "🔍 Melacak IP...";
      try {
        const res = await fetch(`https://ipwhois.app/json/${ip}`);
        const data = await res.json();
        if (!data || data.success === false) {
          resultDiv.innerHTML = "❌ IP tidak valid atau gagal dilacak.";
          return;
        }
        resultDiv.innerHTML = `
          <pre>
🌐 IP: ${data.ip}
🏳️ Negara: ${data.country}
📍 Region: ${data.region}
🏙️ Kota: ${data.city}
📮 ZIP: ${data.postal}
🕒 Zona: ${data.timezone_gmt}
💻 ISP: ${data.isp}
🏢 Org: ${data.org}
🔢 ASN: ${data.asn}
📡 Koordinat: ${data.latitude}, ${data.longitude}
<a href="https://www.google.com/maps/search/?api=1&query=${data.latitude},${data.longitude}" target="_blank">🌍 Lihat di Google Maps</a>
          </pre>`;
      } catch (err) {
        resultDiv.innerHTML = "❌ Gagal mengambil data IP.";
      }
    }

    function cekKhodam() {
      const nama = document.getElementById('namaInput').value.trim();
      const resultDiv = document.getElementById('khodamResult');
      if (!nama) return resultDiv.innerHTML = "😑 Namanya mana donk?";
      const khodamList = [
        'Roger Sumatra', 'Rayap Besi', 'Amel Guncangan Promax', 'Iwan Knalpot',
        'Zaki Fiz R', 'Dimas Kretek', 'Batok Supra', 'Ambaruwo', 'Fuad Karbohidrat',
        'Sabung Bolong', 'Dimas Blukutuk²', 'Adit Gesek²', 'Laba² Sunda', 'Kebab',
        'Kepiting Jawa', 'Rendang', 'Iwan Rotasi', 'Agus Flicker', 'Biji Salak',
        'Kanjut Badag', 'Netanyahu Berkicau', 'Jajang Mercury', 'Denis Krypto',
        'Kulkas 2 Pintu', 'Maung', 'Rizki Kelomang', 'Jembut Pink', 'Pantat Hytam',
        'Jembut Sahroni', 'Sempak Kuda', 'Sabun Colek', 'Musang Jawir', 'Sempak Rusdi',
        'Dildo Mas Gatot'
      ];
      const hasil = khodamList[Math.floor(Math.random() * khodamList.length)];
      resultDiv.innerHTML = `
        <pre>
✯ HASIL CEK KHODAM ✯
───────────────────
🧍 Nama: ${nama}
🪬 Khodamnya: ${hasil}
───────────────────
Ngeri bet jir khodamnya 😱
        </pre>`;
    }
  </script>
</body>
</html>
