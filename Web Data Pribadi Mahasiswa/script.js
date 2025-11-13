document.addEventListener('DOMContentLoaded', () => {
    const showMessageBtn = document.getElementById('show-message-btn');
    const changeThemeBtn = document.getElementById('change-theme-btn');
    const studentName = "I Wayan Rio Darmawan";
    const body = document.body;

    // Fitur "Tampilkan Pesan"
    if (showMessageBtn) {
        showMessageBtn.addEventListener('click', () => {
            alert(`Halo, saya ${studentName}, selamat datang di website saya, saya dari program studi ilmu komputer angkatan 23, asal asli saya dari baturiti, bedugul, tabanan, bali`);
        });
    }

    // Fitur "Ubah Tema Warna"
    if (changeThemeBtn) {
        changeThemeBtn.addEventListener('click', () => {
            body.classList.toggle('dark-theme');
            
            // Mengubah teks tombol agar lebih informatif
            if (body.classList.contains('dark-theme')) {
                changeThemeBtn.textContent = 'Ubah ke Tema Terang';
            } else {
                changeThemeBtn.textContent = 'Ubah ke Tema Gelap';
            }
        });
    }
});