// Ambil elemen form dan container hasil
const form = document.getElementById('biodataForm');
const hasilUlasan = document.getElementById('hasilUlasan');

// Event listener untuk submit form
form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Ambil semua nilai dari form
    const nama = document.getElementById('namaLengkap').value;
    const alamat = document.getElementById('alamat').value;
    const tempatLahir = document.getElementById('tempatLahir').value;
    const tanggalLahir = document.getElementById('tanggalLahir').value;
    const nohp = document.getElementById('noHp').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const agama = document.getElementById('agama').value;
    
    // Ambil nilai jenis kelamin (radio button)
    let jk = '';
    const radioJk = document.querySelectorAll('input[name="jk"]');
    for (let i = 0; i < radioJk.length; i++) {
        if (radioJk[i].checked) {
            jk = radioJk[i].value;
            break;
        }
    }
    
    // Ambil nilai hobi (checkbox)
    let hobi = [];
    const checkboxes = document.querySelectorAll('input[name="hobi"]:checked');
    checkboxes.forEach((checkbox) => {
        hobi.push(checkbox.value);
    });
    
    const pesan = document.getElementById('pesan').value;

    // Validasi jenis kelamin
    if (!jk) {
        alert('❌ Silakan pilih jenis kelamin!');
        return;
    }

    // Notifikasi berhasil
    alert('✅ Anda sudah berhasil mengisi biodata!');

    // Tampilkan hasil biodata
    const hasilDiv = document.createElement('div');
    hasilDiv.className = 'hasil-card';
    hasilDiv.innerHTML = `
        <h3>📋 Data Biodata</h3>
        <p><strong>Nama Lengkap:</strong> ${nama}</p>
        <p><strong>Alamat:</strong> ${alamat}</p>
        <p><strong>Tempat Lahir:</strong> ${tempatLahir}</p>
        <p><strong>Tanggal Lahir:</strong> ${tanggalLahir}</p>
        <p><strong>No HP:</strong> ${nohp}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Password:</strong> ${'*'.repeat(password.length)}</p>
        <p><strong>Agama:</strong> ${agama}</p>
        <p><strong>Jenis Kelamin:</strong> ${jk}</p>
        <p><strong>Hobi:</strong> ${hobi.length > 0 ? hobi.join(', ') : 'Tidak ada hobi dipilih'}</p>
        <p><strong>Pesan:</strong> ${pesan}</p>
    `;
    
    // Tambahkan ke awal hasil (biar yang terbaru di atas)
    hasilUlasan.insertBefore(hasilDiv, hasilUlasan.firstChild);

    // Reset form setelah submit
    form.reset();
});

// Smooth scroll untuk navigasi
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Smooth scroll untuk tombol "Hubungi Saya"
const btnHubungi = document.querySelector('.btn');
if (btnHubungi) {
    btnHubungi.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector('#biodata');
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}