require('dotenv').config();
const express = require('express');
const os = require('os');
const info = require('./data/info.json');

const app = express();
require('./lib/auth')(app, { brand: 'PT Nusantara Logistik', warna: '#9a3412', slogan: 'Kelola CV pelamar dan hasil wawancara dalam satu portal.', loginBg: '', aksi: {} });
app.use(express.static(__dirname + '/public'));
const PORT = process.env.HR_PORT || 5003;
const HOST = process.env.HR_HOST || '0.0.0.0';
const NC = (process.env.NEXTCLOUD_URL || '').replace(/\/$/, '');
const FOLDER = [process.env.FOLDER_1, process.env.FOLDER_2];
const link = f => `${NC}/index.php/apps/files/?dir=/${encodeURIComponent(f || '')}`;

app.get('/', (req, res) => {
  const baris = info.rak.map(r => `<tr><td><b>${r.nama}</b><br><span style="color:#666;font-size:12px">${r.isi}</span></td>
    <td>${r.akses}</td><td><a href="${link(FOLDER[r.folder])}" target="_blank">Buka folder</a></td></tr>`).join('');
  const news = info.berita.map(b => `<li><span class="d">${b[0]}</span><b>${b[1]}</b>${b[2]}</li>`).join('');
  res.send(`<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>PT Nusantara Logistik</title><link rel="stylesheet" href="/style.css"></head><body>
    <div class="head"><div class="in"><div class="logo">PT Nusantara Logistik<small>Portal Rekrutmen HRD</small></div>
    <div class="tabs"><a class="on" href="/">Beranda</a><a href="${NC}" target="_blank">Dokumen</a><a href="/health">Status</a></div></div></div><section class="hero"><div class="hin"><div><h2>Rekrutmen 2026</h2><p>Kelola CV pelamar dan hasil wawancara dalam satu portal.</p><div class="chips"><span>3 lowongan aktif</span><span>128 pelamar</span><span>Batas berkas 20 Des</span></div></div><svg viewBox="0 0 150 150"><rect x="35" y="15" width="80" height="115" rx="8"/><circle cx="75" cy="58" r="18" fill="rgba(0,0,0,.25)"/><rect x="52" y="88" width="46" height="8" rx="4" fill="rgba(0,0,0,.25)"/><rect x="60" y="103" width="30" height="6" rx="3" fill="rgba(0,0,0,.25)"/></svg></div></section>
    <div class="wrap"><div>
      <div class="box"><h3>Berkas Rekrutmen</h3><table><tr><th>Folder</th><th>Akses</th><th></th></tr>${baris}</table></div>
      <div class="box"><h3>Pengumuman</h3><ul class="news">${news}</ul></div></div>
    <div><div class="box"><h3>Akses Dokumen</h3><div class="bd">Gunakan akun HRD.
      <p><a href="${NC}" target="_blank">Buka Nextcloud &rarr;</a></p>
      <p style="font-size:12px">Alamat server: <span class="url">${NC || '<span class="warn">NEXTCLOUD_URL belum diatur</span>'}</span></p></div></div>
      <div class="box"><h3>Kontak</h3><div class="bd">hrd@nusantaralog.co.id</div></div></div></div>
    <div class="foot">Server ${os.hostname()} &middot; Akses melalui jaringan privat.</div></body></html>`);
});

app.get('/health', (req, res) => res.json({ status: 'ok', nextcloud: NC }));
app.listen(PORT, HOST, () => console.log(`PT Nusantara Logistik berjalan di http://${HOST}:${PORT}`));
