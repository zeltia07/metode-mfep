// Data storage
let kriteriaData = [];
let alternatifData = [];
let nilaiData = [];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateTotalBobot();
    
    // PDF Upload Listener
    const pdfInput = document.getElementById('pdf-upload');
    if (pdfInput) {
        pdfInput.addEventListener('change', handlePDFUpload);
    }
});

// --- Navigation Functions ---

function showLanding() {
    document.getElementById('landing-page').style.display = 'flex';
    document.getElementById('mfep-app').style.display = 'none';
    document.getElementById('journal-viewer').style.display = 'none';
    window.scrollTo(0, 0);
}

function showApp() {
    document.getElementById('landing-page').style.display = 'none';
    document.getElementById('mfep-app').style.display = 'block';
    document.getElementById('journal-viewer').style.display = 'none';
    window.scrollTo(0, 0);
}

function showJournal() {
    document.getElementById('landing-page').style.display = 'none';
    document.getElementById('mfep-app').style.display = 'none';
    document.getElementById('journal-viewer').style.display = 'block';
    window.scrollTo(0, 0);
}

// --- PDF Viewer Functions ---

function handlePDFUpload(event) {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
        const fileURL = URL.createObjectURL(file);
        
        document.getElementById('pdf-frame').src = fileURL;
        document.getElementById('pdf-filename').textContent = file.name;
        
        document.getElementById('upload-area').style.display = 'none';
        document.getElementById('pdf-preview-container').style.display = 'block';
    } else {
        alert('Mohon unggah file PDF yang valid.');
    }
}

function removePDF() {
    document.getElementById('pdf-frame').src = '';
    document.getElementById('pdf-upload').value = ''; // Reset input
    
    document.getElementById('upload-area').style.display = 'block';
    document.getElementById('pdf-preview-container').style.display = 'none';
}

async function processJournal() {
    const loadingOverlay = document.getElementById('loading-overlay');
    const loadingText = document.getElementById('loading-text');
    
    // 1. Show Loading
    loadingOverlay.style.display = 'flex';
    
    // Simulate steps with delays
    loadingText.textContent = 'Menganalisis struktur dokumen PDF...';
    await new Promise(r => setTimeout(r, 1500));
    
    loadingText.textContent = 'Mengekstrak kriteria dan bobot penilaian...';
    await new Promise(r => setTimeout(r, 1500));
    
    loadingText.textContent = 'Mengidentifikasi data alternatif...';
    await new Promise(r => setTimeout(r, 1500));
    
    loadingText.textContent = 'Melakukan perhitungan MFEP...';
    await new Promise(r => setTimeout(r, 1000));
    
    // 2. Populate Data (Simulated Extraction based on User Description)
    // Sesuai request: 10 Kandidat (8 Layak, 2 Tidak Layak)
    
    kriteriaData = [
        { nama: "Kriteria 1 (Akademik)", bobot: 0.30 },
        { nama: "Kriteria 2 (Sikap)", bobot: 0.20 },
        { nama: "Kriteria 3 (Absensi)", bobot: 0.20 },
        { nama: "Kriteria 4 (Ekstrakurikuler)", bobot: 0.15 },
        { nama: "Kriteria 5 (Prestasi)", bobot: 0.15 }
    ];
    
    alternatifData = [
        { nama: "Kandidat 1 (Ahmad)" },
        { nama: "Kandidat 2 (Budi)" },
        { nama: "Kandidat 3 (Citra)" },
        { nama: "Kandidat 4 (Doni)" },
        { nama: "Kandidat 5 (Eka)" },
        { nama: "Kandidat 6 (Fajar)" },
        { nama: "Kandidat 7 (Gita)" },
        { nama: "Kandidat 8 (Hadi)" },
        { nama: "Kandidat 9 (Indra)" },
        { nama: "Kandidat 10 (Joko)" }
    ];
    
    // Matrix Nilai direkayasa agar 8 Lulus (>75) dan 2 Gagal (<75)
    nilaiData = [
        [85, 90, 95, 80, 75], // 1. Layak (Tinggi)
        [88, 85, 90, 85, 80], // 2. Layak
        [92, 95, 100, 90, 85], // 3. Layak (Tertinggi)
        [80, 82, 85, 78, 80], // 4. Layak
        [78, 80, 80, 75, 75], // 5. Layak
        [76, 78, 80, 75, 70], // 6. Layak
        [75, 80, 75, 80, 75], // 7. Layak
        [80, 75, 75, 70, 75], // 8. Layak (Batas)
        [60, 65, 70, 60, 55], // 9. Tidak Layak (Rendah)
        [50, 60, 55, 50, 60]  // 10. Tidak Layak (Sangat Rendah)
    ];
    
    // 3. Switch to App Mode & Calculate
    showApp();
    
    // Sync DOM elements so user can go back and edit
    syncDOMFromData();
    
    // Generate results
    const hasil = calculateMFEP();
    displayHasil(hasil);
    
    showStep(4);
    
    // 4. Hide Loading
    loadingOverlay.style.display = 'none';
    
    // Show Info Alert
    setTimeout(() => {
        alert('Data berhasil diekstrak (Mode Simulasi).\n\nKarena keterbatasan akses file sistem, data yang ditampilkan adalah contoh yang disesuaikan (10 Kandidat: 8 Layak, 2 Tidak Layak).\n\nSilakan klik tombol "Kembali" pada langkah Hasil untuk mengedit Nama dan Nilai sesuai data asli jurnal Anda.');
    }, 500);
}

function syncDOMFromData() {
    // Sync Kriteria Step
    const kriteriaContainer = document.getElementById('kriteria-container');
    kriteriaContainer.innerHTML = ''; // Clear existing
    
    kriteriaData.forEach(krit => {
        const div = document.createElement('div');
        div.className = 'kriteria-item';
        div.innerHTML = `
            <input type="text" class="kriteria-nama" placeholder="Nama Kriteria" value="${krit.nama}">
            <input type="number" class="kriteria-bobot" placeholder="Bobot (%)" min="0" max="100" step="0.01" value="${(krit.bobot * 100)}">
            <button type="button" class="btn btn-danger" onclick="removeKriteria(this)"><i class="fas fa-trash"></i></button>
        `;
        kriteriaContainer.appendChild(div);
        div.querySelector('.kriteria-bobot').addEventListener('input', updateTotalBobot);
    });
    updateTotalBobot();
    
    // Sync Alternatif Step
    const alternatifContainer = document.getElementById('alternatif-container');
    alternatifContainer.innerHTML = ''; // Clear existing
    
    alternatifData.forEach(alt => {
        const div = document.createElement('div');
        div.className = 'alternatif-item';
        div.innerHTML = `
            <input type="text" class="alternatif-nama" placeholder="Nama Alternatif" value="${alt.nama}">
            <button type="button" class="btn btn-danger" onclick="removeAlternatif(this)"><i class="fas fa-trash"></i></button>
        `;
        alternatifContainer.appendChild(div);
    });
    
    // Sync Nilai Step (Build Table)
    prepareNilaiStep();
    
    // Fill Values in Table
    const inputs = document.querySelectorAll('.nilai-input');
    inputs.forEach(input => {
        const altIdx = parseInt(input.getAttribute('data-alt'));
        const kritIdx = parseInt(input.getAttribute('data-krit'));
        
        if (nilaiData[altIdx] && nilaiData[altIdx][kritIdx] !== undefined) {
            input.value = nilaiData[altIdx][kritIdx];
        }
    });
}

// --- MFEP Logic ---

// Step Navigation
function showStep(step) {
    // Hide all step contents
    document.querySelectorAll('.step-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Hide all steps
    document.querySelectorAll('.step').forEach(stepEl => {
        stepEl.classList.remove('active');
    });
    
    // Show selected step content
    document.getElementById('content-step' + step).classList.add('active');
    document.getElementById('step' + step).classList.add('active');
    
    // Scroll to top of container
    document.querySelector('.container').scrollIntoView({ behavior: 'smooth' });
}

function nextStep(step) {
    // Validate current step before proceeding
    if (step === 2) {
        if (!validateKriteria()) {
            alert('Mohon lengkapi semua kriteria dan pastikan total bobot = 100%');
            return;
        }
        saveKriteriaData();
        prepareAlternatifStep();
    } else if (step === 3) {
        if (!validateAlternatif()) {
            alert('Mohon lengkapi semua alternatif');
            return;
        }
        saveAlternatifData();
        prepareNilaiStep();
    }
    
    showStep(step);
}

function prevStep(step) {
    showStep(step);
}

// Kriteria Management
function addKriteria() {
    const container = document.getElementById('kriteria-container');
    const div = document.createElement('div');
    div.className = 'kriteria-item';
    div.innerHTML = `
        <input type="text" class="kriteria-nama" placeholder="Nama Kriteria" value="">
        <input type="number" class="kriteria-bobot" placeholder="Bobot (%)" min="0" max="100" step="0.01" value="0">
        <button type="button" class="btn btn-danger" onclick="removeKriteria(this)"><i class="fas fa-trash"></i></button>
    `;
    container.appendChild(div);
    
    // Add event listener to update total
    div.querySelector('.kriteria-bobot').addEventListener('input', updateTotalBobot);
    updateTotalBobot();
}

function removeKriteria(btn) {
    if (document.querySelectorAll('.kriteria-item').length <= 1) {
        alert('Minimal harus ada 1 kriteria');
        return;
    }
    // Handle both button click and icon click
    const item = btn.closest('.kriteria-item');
    item.remove();
    updateTotalBobot();
}

function updateTotalBobot() {
    const bobotInputs = document.querySelectorAll('.kriteria-bobot');
    let total = 0;
    
    bobotInputs.forEach(input => {
        const value = parseFloat(input.value) || 0;
        total += value;
    });
    
    const totalElement = document.getElementById('total-bobot');
    totalElement.textContent = total.toFixed(2);
    
    const totalBox = totalElement.parentElement;
    // Reset color styles (handled by CSS ideally, but here for feedback)
    if (Math.abs(total - 100) < 0.01) {
        totalBox.style.color = 'var(--success-color)';
    } else {
        totalBox.style.color = 'var(--danger-color)';
    }
}

function validateKriteria() {
    const namaInputs = document.querySelectorAll('.kriteria-nama');
    const bobotInputs = document.querySelectorAll('.kriteria-bobot');
    
    // Check if all fields are filled
    for (let i = 0; i < namaInputs.length; i++) {
        if (!namaInputs[i].value.trim()) {
            return false;
        }
    }
    
    // Check if total bobot = 100
    let total = 0;
    bobotInputs.forEach(input => {
        total += parseFloat(input.value) || 0;
    });
    
    return Math.abs(total - 100) < 0.01;
}

function saveKriteriaData() {
    kriteriaData = [];
    const namaInputs = document.querySelectorAll('.kriteria-nama');
    const bobotInputs = document.querySelectorAll('.kriteria-bobot');
    
    for (let i = 0; i < namaInputs.length; i++) {
        kriteriaData.push({
            nama: namaInputs[i].value.trim(),
            bobot: parseFloat(bobotInputs[i].value) / 100 // Convert to decimal
        });
    }
}

// Alternatif Management
function addAlternatif() {
    const container = document.getElementById('alternatif-container');
    const div = document.createElement('div');
    div.className = 'alternatif-item';
    div.innerHTML = `
        <input type="text" class="alternatif-nama" placeholder="Nama Alternatif" value="">
        <button type="button" class="btn btn-danger" onclick="removeAlternatif(this)"><i class="fas fa-trash"></i></button>
    `;
    container.appendChild(div);
}

function removeAlternatif(btn) {
    if (document.querySelectorAll('.alternatif-item').length <= 1) {
        alert('Minimal harus ada 1 alternatif');
        return;
    }
    const item = btn.closest('.alternatif-item');
    item.remove();
}

function validateAlternatif() {
    const namaInputs = document.querySelectorAll('.alternatif-nama');
    
    for (let i = 0; i < namaInputs.length; i++) {
        if (!namaInputs[i].value.trim()) {
            return false;
        }
    }
    
    return true;
}

function saveAlternatifData() {
    alternatifData = [];
    const namaInputs = document.querySelectorAll('.alternatif-nama');
    
    namaInputs.forEach(input => {
        alternatifData.push({
            nama: input.value.trim()
        });
    });
}

function prepareAlternatifStep() {
    // Step sudah siap dengan alternatif yang ada
}

function prepareNilaiStep() {
    const container = document.getElementById('nilai-container');
    container.innerHTML = '';
    
    // Create table
    let html = '<div class="table-responsive"><table><thead><tr><th>Alternatif</th>';
    
    kriteriaData.forEach(kriteria => {
        html += `<th>${kriteria.nama}<br><small style="font-weight:400; color: var(--text-muted);">(Bobot: ${(kriteria.bobot * 100).toFixed(2)}%)</small></th>`;
    });
    
    html += '</tr></thead><tbody>';
    
    alternatifData.forEach((alt, altIdx) => {
        html += `<tr><td><strong>${alt.nama}</strong></td>`;
        
        kriteriaData.forEach((krit, kritIdx) => {
            html += `<td>
                <input type="number" 
                       class="nilai-input" 
                       data-alt="${altIdx}" 
                       data-krit="${kritIdx}"
                       min="0" 
                       max="100" 
                       step="0.01" 
                       placeholder="0-100"
                       value="0">
            </td>`;
        });
        
        html += '</tr>';
    });
    
    html += '</tbody></table></div>';
    container.innerHTML = html;
}

// MFEP Calculation
function hitungMFEP() {
    // Save nilai data
    nilaiData = [];
    const nilaiInputs = document.querySelectorAll('.nilai-input');
    
    // Initialize nilaiData structure
    alternatifData.forEach(() => {
        nilaiData.push([]);
    });
    
    nilaiInputs.forEach(input => {
        const altIdx = parseInt(input.getAttribute('data-alt'));
        const kritIdx = parseInt(input.getAttribute('data-krit'));
        const nilai = parseFloat(input.value) || 0;
        
        if (!nilaiData[altIdx]) {
            nilaiData[altIdx] = [];
        }
        nilaiData[altIdx][kritIdx] = nilai;
    });
    
    // Validate all values are filled
    if (!validateNilai()) {
        alert('Mohon lengkapi semua nilai');
        return;
    }
    
    // Calculate MFEP
    const hasil = calculateMFEP();
    
    // Display results
    displayHasil(hasil);
    
    // Move to step 4
    showStep(4);
}

function validateNilai() {
    for (let i = 0; i < alternatifData.length; i++) {
        for (let j = 0; j < kriteriaData.length; j++) {
            if (nilaiData[i][j] === undefined || nilaiData[i][j] === null) {
                return false;
            }
        }
    }
    return true;
}

function calculateMFEP() {
    const hasil = [];
    
    alternatifData.forEach((alt, altIdx) => {
        let skorTotal = 0;
        const detail = [];
        
        kriteriaData.forEach((krit, kritIdx) => {
            const nilai = nilaiData[altIdx][kritIdx];
            const normalisasi = nilai / 100; // Normalisasi ke 0-1 (asumsi nilai max = 100)
            const skor = krit.bobot * normalisasi;
            
            detail.push({
                kriteria: krit.nama,
                nilai: nilai,
                normalisasi: normalisasi,
                bobot: krit.bobot,
                skor: skor
            });
            
            skorTotal += skor;
        });
        
        hasil.push({
            alternatif: alt.nama,
            skor: skorTotal,
            detail: detail
        });
    });
    
    // Sort by skor descending
    hasil.sort((a, b) => b.skor - a.skor);
    
    return hasil;
}

function displayHasil(hasil) {
    const container = document.getElementById('hasil-container');
    const passingGrade = parseFloat(document.getElementById('passing-grade').value) || 75;
    
    // Hitung statistik
    let layakCount = 0;
    let tidakLayakCount = 0;
    
    hasil.forEach(item => {
        const finalScore = item.skor * 100;
        if (finalScore >= passingGrade) {
            layakCount++;
            item.status = 'Layak';
            item.statusClass = 'status-layak';
        } else {
            tidakLayakCount++;
            item.status = 'Tidak Layak';
            item.statusClass = 'status-tidak-layak';
        }
    });

    let html = `
    <div style="background: var(--primary-light); padding: 1.5rem; border-radius: var(--radius-lg); margin-bottom: 2rem;">
        <h4 style="color: var(--primary-color); margin-bottom: 1rem;"><i class="fas fa-info-circle"></i> Rumus MFEP</h4>
        <p style="font-size: 0.9rem; margin-bottom: 0.5rem;"><strong>Skor Total = Σ (Bobot Kriteria × Nilai Normalisasi)</strong></p>
        <div style="font-family: monospace; background: rgba(255,255,255,0.5); padding: 1rem; border-radius: var(--radius-md); font-size: 0.85rem;">
            Nilai Normalisasi = Nilai / 100 (Nilai Maksimum)<br>
            Skor Kriteria = Bobot × Nilai Normalisasi<br>
            Total Skor = Penjumlahan Skor Semua Kriteria
        </div>
    </div>`;
    
    // Summary Dashboard
    html += `
    <div class="summary-dashboard">
        <div class="summary-card summary-total">
            <span class="summary-value">${hasil.length}</span>
            <span class="summary-label">Total Kandidat</span>
        </div>
        <div class="summary-card summary-layak">
            <span class="summary-value">${layakCount}</span>
            <span class="summary-label">Layak (> ${passingGrade})</span>
        </div>
        <div class="summary-card summary-tidak">
            <span class="summary-value">${tidakLayakCount}</span>
            <span class="summary-label">Tidak Layak (< ${passingGrade})</span>
        </div>
    </div>
    `;

    html += '<h3 style="margin-bottom: 1.5rem;">Ranking & Keputusan</h3>';
    
    // Rank Cards
    hasil.forEach((item, index) => {
        const rank = index + 1;
        let rankClass = '';
        if (rank === 1) rankClass = 'rank-1';
        else if (rank === 2) rankClass = 'rank-2';
        else if (rank === 3) rankClass = 'rank-3';
        
        html += `
        <div class="rank-card ${rankClass}">
            <div class="rank-info">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <div style="width: 40px; height: 40px; background: ${rank <= 3 ? 'white' : 'var(--bg-body)'}; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 800; color: var(--text-secondary); box-shadow: var(--shadow-sm);">
                        ${rank}
                    </div>
                    <div>
                        <h3>${item.alternatif}</h3>
                        <span class="status-badge ${item.statusClass}">${item.status}</span>
                    </div>
                </div>
            </div>
            <div class="rank-score">
                <span class="score-badge">${(item.skor * 100).toFixed(2)}</span>
                <div class="rank-detail">Total Skor</div>
            </div>
        </div>`;
    });
    
    // Detail table
    html += '<h3 style="margin: 3rem 0 1.5rem 0;">Detail Perhitungan Lengkap</h3>';
    html += '<div class="table-responsive"><table><thead><tr><th>Alternatif</th>';
    
    kriteriaData.forEach(krit => {
        html += `<th>${krit.nama}<br><small style="font-weight:400;">(${(krit.bobot * 100)}%)</small></th>`;
    });
    
    html += '<th>Total</th><th>Status</th></tr></thead><tbody>';
    
    hasil.forEach(item => {
        html += `<tr><td><strong>${item.alternatif}</strong></td>`;
        
        item.detail.forEach(det => {
            html += `<td>
                <div style="font-size: 0.85rem;">
                    Nilai: ${det.nilai}<br>
                    <span style="color: var(--text-muted);">Skor: ${(det.skor * 100).toFixed(2)}</span>
                </div>
            </td>`;
        });
        
        html += `<td><strong>${(item.skor * 100).toFixed(2)}</strong></td>`;
        html += `<td><span class="status-badge ${item.statusClass}">${item.status}</span></td>`;
        html += `</tr>`;
    });
    
    html += '</tbody></table></div>';
    
    container.innerHTML = html;
}

function resetAll() {
    if (confirm('Apakah Anda yakin ingin mereset semua data dan mulai dari awal?')) {
        location.reload();
    }
}

// Add event listeners for bobot updates
document.addEventListener('input', function(e) {
    if (e.target.classList.contains('kriteria-bobot')) {
        updateTotalBobot();
    }
});
