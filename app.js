const batas = {
  lemak: 17,         // gram
  lemak_jenuh: 5,    // gram
  gula: 10           // gram
};

let dataMakanan = [];

// Ambil data dari JSON
fetch('makanan.json')
  .then(res => res.json())
  .then(data => dataMakanan = data);

// Saat pengguna mengetik
document.getElementById('searchInput').addEventListener('input', e => {
  const kunci = e.target.value.toLowerCase();
  if (!kunci) {
    document.getElementById('sehatList').innerHTML = '';
    document.getElementById('tidakSehatList').innerHTML = '';
    return;
  }
  tampilkanTabel(kunci);
});

// Rekomendasi konsumsi & waktu
function buatRekomendasi(m) {
  const rekomendasi = [];

  // Gula
  if (parseFloat(m.Gula) > 15) {
    rekomendasi.push("⚠️ Gula tinggi, batasi konsumsi terutama bagi penderita diabetes.");
  } else if (parseFloat(m.Gula) > 10) {
    rekomendasi.push("⚠️ Gula cukup tinggi, konsumsi sewajarnya.");
  }

  // Lemak
  if (parseFloat(m.Lemak) > 17) {
    rekomendasi.push("⚠️ Lemak tinggi, kurangi konsumsi bagi penderita kolesterol.");
  }

  // Serat
  if (parseFloat(m.Serat) > 2) {
    rekomendasi.push("✅ Sumber serat yang baik.");
  }

  // Protein
  if (parseFloat(m.Protein) > 20) {
    rekomendasi.push("✅ Tinggi protein, bagus untuk pembentukan otot.");
  }

  // Default
  if (rekomendasi.length === 0) {
    rekomendasi.push("✅ Aman dikonsumsi dalam jumlah wajar.");
  }

  // Waktu konsumsi
  const waktu = waktuKonsumsi(m);
  rekomendasi.push(`🕒 Waktu konsumsi disarankan: <strong>${waktu}</strong>.`);

  return rekomendasi.join(" ");
}

// Fungsi menentukan waktu konsumsi yang disarankan
function waktuKonsumsi(m) {
  const kalori = parseFloat(m.Kalori);
  const gula = parseFloat(m.Gula);
  const lemak = parseFloat(m.Lemak);

  if (kalori > 300 || gula > 15 || lemak > 12) {
    return "Siang hari atau sebelum aktivitas berat";
  } else if (kalori < 100 && gula <= 10 && lemak <= 3) {
    return "Pagi hari atau sebagai camilan";
  } else {
    return "Saat makan utama (pagi/siang/malam)";
  }
}

function tampilkanTabel(kunci) {
  const sehatRows = [];
  const tidakSehatRows = [];

  dataMakanan.forEach(m => {
    if (!m.Nama_Makanan.toLowerCase().includes(kunci)) return;

    const rekomendasi = buatRekomendasi(m);

    const row = `
      <tr>
        <td>${m.Nama_Makanan}</td>
        <td>${m.Kalori} kkal</td>
        <td>${m.Protein} g</td>
        <td>${m.Lemak} g</td>
        <td>${m.Lemak_Jenuh} g</td>
        <td>${m.Gula} g</td>
        <td>${m.Serat} g</td>
        <td><em>${rekomendasi}</em></td>
      </tr>
    `;

    const isTidakSehat =
      parseFloat(m.Lemak) > batas.lemak ||
      parseFloat(m.Lemak_Jenuh) > batas.lemak_jenuh ||
      parseFloat(m.Gula) > batas.gula;

    (isTidakSehat ? tidakSehatRows : sehatRows).push(row);
  });

  const renderTabel = (rows) => `
    <table class="tabel">
      <thead>
        <tr>
          <th>Nama</th>
          <th>Kalori</th>
          <th>Protein</th>
          <th>Lemak</th>
          <th>Lemak Jenuh</th>
          <th>Gula</th>
          <th>Serat</th>
          <th>Rekomendasi</th>
        </tr>
      </thead>
      <tbody>${rows.join('')}</tbody>
    </table>
  `;

  document.getElementById('sehatList').innerHTML = sehatRows.length > 0 ? renderTabel(sehatRows) : '';
  document.getElementById('tidakSehatList').innerHTML = tidakSehatRows.length > 0 ? renderTabel(tidakSehatRows) : '';
}
