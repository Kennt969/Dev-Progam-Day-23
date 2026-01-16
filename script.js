document.addEventListener('DOMContentLoaded', () => {
    const statusEl = document.getElementById('statustoko');

    const jamsekarang = new Date().getHours();

    if (jamsekarang >= 9 && jamsekarang <= 21) {
        statusEl.textContent = '🟢 Toko Buka';
    } else {
        statusEl.textContent = '🔴 Toko Tutup';
    }
});

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('orderForm');
  const pesan = document.getElementById('pesan');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // hentikan reload

    const nama = document.getElementById('nama').value.trim();
    const produk = document.getElementById('produk').value.trim();
    const jumlah = document.getElementById('jumlah').value.trim();

    if (nama === '' || produk === '' || jumlah === '') {
      pesan.textContent = '❌ Semua field wajib diisi';
      pesan.style.color = 'red';
      return;
    }

    pesan.textContent = `✅ Terima kasih ${nama}, pesanan ${produk} (${jumlah}) diproses.`;
    pesan.style.color = 'green';

    form.reset();
  });
});