document.addEventListener('DOMContentLoaded', () => {
    
    const generateBtn = document.getElementById('generateBtn');
    const promptInput = document.getElementById('promptInput');
    const outputText = document.getElementById('outputText');
    const actionBar = document.getElementById('actionBar');
    const loadingIndicator = document.getElementById('loadingIndicator');

    // --- Simulasi Database Puisi untuk demo ---
    const placeholderResponses = {
        melankolis: "Di ruang hampa ini,\nSuaramu merambat pelan,\nSeperti gerimis di kaca jendela yang retak.",
        semangat: "Bangkitlah dari abu!\nListrik di nadimu adalah kode,\nUntuk meretas masa depan.",
        misterius: "Bayangan berpesta di balik algoritma,\nRahasia tersimpan dalam biner,\nSiapa yang mendengar detak jantung mesin?",
        romantis: "Pixel demi pixel aku merangkai wajahmu,\nDalam database hatiku,\nKau adalah fungsi yang tak pernah berhenti kembali."
    };

    // --- Fungsi Utama: Generate ---
    generateBtn.addEventListener('click', () => {
        const prompt = promptInput.value;
        const mood = document.getElementById('moodSelect').value;
        const type = document.getElementById('typeSelect').value;

        if (!prompt) {
            alert("Silahkan masukkan ide terlebih dahulu!");
            return;
        }

        // Interaksi: Loading
        outputText.classList.add('hidden');
        actionBar.classList.add('hidden');
        loadingIndicator.classList.remove('hidden');                

        // Simulasi delay AI (1.5 detik)
        setTimeout(() => {
            loadingIndicator.classList.add('hidden');                
            
            // Ambil respons berdasarkan mood
            let response = placeholderResponses[mood] || placeholderResponses['misterius'];
            
            // Tampilkan hasil dengan efek mengetik sederhana
            outputText.innerHTML = `<h3>${prompt} (${type})</h3><br>${response}`;                
            
            outputText.classList.remove('hidden');                
            actionBar.classList.remove('hidden');                
        }, 1500);
    });

    // --- Interaksi Fitur Unik ---

    // 1. Fitur Suka
    let likes = 0;
    const likeBtn = actionBar.querySelector('button[title="Suka"]');
    likeBtn.addEventListener('click', () => {
        likes++;
        document.getElementById('likeCount').innerText = likes;
        likeBtn.style.color = 'var(--accent)';
    });

    // 2. Fitur Visualisasi (Interaktif Tinggi)
    document.getElementById('visualizeBtn').addEventListener('click', () => {
        alert("Fitur Unik: AI sedang membuat gambar latar belakang berdasarkan puisi ini... (Simulasi)");
        document.querySelector('.result-card').style.backgroundImage = "url('asset/bg-effect.svg')";
        document.querySelector('.result-card').style.backgroundSize = "cover";
    });

    // 3. Fitur AI Critique
    document.getElementById('critiqueBtn').addEventListener('click', () => {
        alert("Fitur Unik: Analisis AI\n\n- Penggunaan metafora: Kuat\n- Irama: Sinkopasi modern\n- Saran: Tambahkan kata benda konkret untuk memperkuat suasana.");
    });
});