// Data Diamond untuk berbagai Game
const diamondData = {
    freefire: [
        { diamond: 12, price: 3000 },
        { diamond: 70, price: 10000 },
        { diamond: 140, price: 20000 },
        { diamond: 355, price: 50000 },
        { diamond: 720, price: 100000 }
    ],
    roblox: [
        { diamond: 80, price: 15000 },
        { diamond: 400, price: 75000 },
        { diamond: 800, price: 150000 },
        { diamond: 1700, price: 300000 }
    ],
    pubg: [
        { diamond: 60, price: 15000 },
        { diamond: 300, price: 75000 },
        { diamond: 600, price: 150000 },
        { diamond: 1500, price: 375000 }
    ],
    hok: [
        { diamond: 50, price: 12000 },
        { diamond: 250, price: 60000 },
        { diamond: 500, price: 120000 },
        { diamond: 1000, price: 240000 }
    ],
    mlbb: [
        { diamond: 11, price: 3000 },
        { diamond: 59, price: 15000 },
        { diamond: 296, price: 75000 },
        { diamond: 592, price: 150000 }
    ]
};

const diamondOptionsDiv = document.getElementById('diamond-options');
const gameButtons = document.querySelectorAll('.game-btn');
let activeGame = 'freefire'; // Game default

// Fungsi untuk memformat angka menjadi mata uang Rupiah
function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
}

// Fungsi untuk membuat tampilan Diamond dalam bentuk CARD
function renderDiamondCards(gameName) {
    const data = diamondData[gameName];
    if (!data) {
        diamondOptionsDiv.innerHTML = '<p style="text-align:center;">Data diamond untuk game ini belum tersedia.</p>';
        return;
    }

    const gameTitle = gameName.toUpperCase().replace('MLBB', 'Mobile Legends').replace('HOK', 'Honor of Kings');
    
    let htmlContent = `
        <h3>Pilih Jumlah Diamond yang Anda Inginkan (${gameTitle})</h3>
        <div class="diamond-grid">
    `;

    data.forEach(item => {
        htmlContent += `
            <div class="diamond-card">
                <div class="diamond-amount">${item.diamond}<small> Diamond</small></div>
                <div class="diamond-price">${formatRupiah(item.price)}</div>
                <button class="buy-button" onclick="buyDiamond('${gameTitle}', ${item.diamond}, ${item.price})">Beli Diamond</button>
            </div>
        `;
    });

    htmlContent += `
        </div>
    `;

    diamondOptionsDiv.innerHTML = htmlContent;
}

// Fungsi yang dipanggil saat tombol Beli ditekan
function buyDiamond(game, amount, price) {
    alert(`Anda memilih ${amount} Diamond untuk game ${game}. Harga: ${formatRupiah(price)}. Lanjutkan ke halaman pembayaran!`);
    // Di sini Anda akan menambahkan fungsionalitas lanjutan seperti formulir ID pemain.
}

// Event listener untuk tombol game
gameButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Hapus class 'active' dari semua tombol
        gameButtons.forEach(btn => btn.classList.remove('active'));

        // Tambahkan class 'active' ke tombol yang baru diklik
        this.classList.add('active');

        // Dapatkan nama game dan render ulang kartu
        activeGame = this.getAttribute('data-game');
        renderDiamondCards(activeGame);
    });
});

// Panggil fungsi render saat halaman pertama kali dimuat
document.addEventListener('DOMContentLoaded', () => {
    renderDiamondCards(activeGame);
});