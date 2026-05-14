// ================= LOAD DATA SAAT HALAMAN SIAP =================
document.addEventListener("DOMContentLoaded", function () {

  // ================= TAMPILKAN DATA PENGGUNA =================
  var penggunaDiv = document.getElementById("pengguna");

  dataPengguna.forEach(function (user) {
    penggunaDiv.innerHTML += `
      <div class="card">
        <strong>${user.nama}</strong><br>
        Email: ${user.email}<br>
        Role: ${user.role}<br>
        Lokasi: ${user.lokasi}
      </div>
    `;
  });

  // ================= TAMPILKAN DATA BAHAN AJAR =================
  var bahanDiv = document.getElementById("bahanAjar");

  dataBahanAjar.forEach(function (item) {
    bahanDiv.innerHTML += `
      <div class="card">
        <strong>${item.namaBarang}</strong><br>
        Kode: ${item.kodeBarang}<br>
        Edisi: ${item.edisi}<br>
        Stok: ${item.stok}
      </div>
    `;
  });

});


// ================= FUNCTION CEK TRACKING =================
function cekTracking() {
  var input = document.getElementById("inputResi").value.trim();
  var hasil = document.getElementById("tracking");

  // ❌ VALIDASI INPUT KOSONG
  if (input === "") {
    hasil.innerHTML = `<p class="error">Nomor DO tidak boleh kosong</p>`;
    return;
  }

  var data = dataTracking[input];

  // ❌ JIKA TIDAK DITEMUKAN
  if (!data) {
    hasil.innerHTML = `
      <div class="card error">
        ❌ Nomor DO <b>${input}</b> tidak ditemukan
      </div>
    `;
    return;
  }

  // ✅ JIKA DITEMUKAN
  var html = `
    <div class="card success">
      <h3>${data.nama}</h3>
      <p><b>Nomor DO:</b> ${data.nomorDO}</p>
      <p><b>Status:</b> ${data.status}</p>
      <p><b>Ekspedisi:</b> ${data.ekspedisi}</p>
      <h4>Riwayat Perjalanan:</h4>
  `;

  data.perjalanan.forEach(function (p) {
    html += `<p>${p.waktu} - ${p.keterangan}</p>`;
  });

  html += `</div>`;

  hasil.innerHTML = html;
}


// ================= SUPPORT TEKAN ENTER =================
document.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    cekTracking();
  }
});