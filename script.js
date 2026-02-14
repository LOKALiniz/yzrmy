const loadingScreen = document.getElementById('loading-screen');
const warningScreen = document.getElementById('warning-screen');
const terminal = document.getElementById('terminal');
const output = document.getElementById('output');
const inputArea = document.getElementById('input-area');
const userInput = document.getElementById('userInput');
const surprise = document.getElementById('final-surprise');
const denied = document.getElementById('access-denied');
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

const dogruTarih = "02.01.2026"; 
const baslangicTarihi = new Date("2026-01-02T00:00:00");
let hak = 0;

// --- MATRIX EFEKTİ ---
let characters = "0104022026LOVE❤️HACKEDSYSTEMERROR99X";
characters = characters.split("");
let fontSize = 16;
let columns, drops;

function initMatrix() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = canvas.width / fontSize;
    drops = Array(Math.floor(columns)).fill(1);
}

function drawMatrix() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ff0000"; 
    ctx.font = fontSize + "px monospace";
    for (let i = 0; i < drops.length; i++) {
        const text = characters[Math.floor(Math.random() * characters.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    }
}

// --- AKIŞ SENARYOSU ---
window.addEventListener('load', () => {
    initMatrix();
    window.addEventListener('resize', initMatrix);

    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        warningScreen.classList.remove('hidden');
        canvas.classList.remove('hidden');
        let matrixInterval = setInterval(drawMatrix, 35);
        
        // Matrix süresini 8 saniyeye çıkardım
        setTimeout(() => {
            clearInterval(matrixInterval);
            canvas.classList.add('hidden');
            warningScreen.classList.add('hidden');
            terminal.classList.remove('hidden');
            typeLine(); 
        }, 8000); 
    }, 2000);
});

// --- TERİMLERLE DOLU UZUN LOGLAR ---
const lines = [
    "[    0.000000] Initializing Linux Kernel 5.15.0-74-generic...",
    "[    0.120542] CPU0: Checking for hardware vulnerabilities: Vulnerable",
    "[    0.450912] Running nmap -sV -p- 192.168.1.104...",
    "[    1.102391] Scanning ports: 22, 80, 443, 3306, 8080... [FOUND]",
    "[    1.892301] Attaching exploit/multi/handler to remote host...",
    "[    2.450122] Injecting malicious payload: 'love_letter.exe'...",
    "[    3.102312] Status: 0xc0000005 - Access Violation? No, BYPASSING...",
    "[    3.672101] Escalating privileges: User -> Root [SUCCESS]",
    "[    4.210239] systemd[1]: Mounting /dev/sda1 to /mnt/memories...",
    "[    4.892102] SSH brute-force attack starting: 104 passwords/sec",
    "[    5.410239] HASH CRACKED: $2y$10$vE.S.G.I.L.I.M... [MATCHED]",
    "[    6.102391] Decrypting AES-256-CBC encrypted partition...",
    "[    6.892102] bypassing heart-firewall v2.0... OK",
    "[    7.340192] Downloading remote assets: 100% [###############]",
    "[    8.102391] Opening backdoor to /home/sevgilim/ozel_mesaj/",
    "[    8.902102] Remote socket established. Handshake verified. ❤️",
    "-------------------------------------------------------------",
    "[!] UYARI: BU DİZİNE ERİŞMEK İÇİN SON BİR ANAHTAR GEREKLİ.",
    "[!] SİSTEME GİRİŞ İÇİN BAŞLANGIÇ TARİHİMİZİ DOĞRULAYIN:",
];

let i = 0;
function typeLine() {
    if (i < lines.length) {
        let p = document.createElement('p');
        p.textContent = "> " + lines[i];

        // Renklendirme efektleri
        if(lines[i].includes("[SUCCESS]") || lines[i].includes("OK")) p.style.color = "#00ff41";
        if(lines[i].includes("FAILED") || lines[i].includes("ALERT") || lines[i].includes("Vulnerable")) p.style.color = "#ff0000";
        if(lines[i].includes("BYPASSING") || lines[i].includes("CRACKED")) p.style.color = "yellow";

        output.appendChild(p);
        i++;
        window.scrollTo(0, document.body.scrollHeight);
        
        // Gerçekçi düzensiz yazma hızı
        let speed = Math.random() * 500 + 100;
        if (i > 15) speed = 1000; // Son satırlarda iyice yavaşla (heyecan artsın)
        
        setTimeout(typeLine, speed);
    } else {
        inputArea.classList.remove('hidden');
        userInput.focus();
    }
}

// Giriş Kontrolü
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        if (userInput.value === dogruTarih) {
            terminal.classList.add('hidden');
            surprise.classList.remove('hidden');
            document.body.style.backgroundColor = "#fff0f3";
            createHearts();
            setInterval(updateCounter, 1000);
        } else {
            hak++;
            if (hak >= 3) {
                terminal.classList.add('hidden');
                denied.classList.remove('hidden');
            } else {
                let p = document.createElement('p');
                p.textContent = ">>> [CRITICAL ERROR]: Yanlış Anahtar! Kalan Hak: " + (3 - hak);
                p.style.color = "#ff0000";
                output.appendChild(p);
                userInput.value = "";
            }
        }
    }
});

function updateCounter() {
    const diff = new Date() - baslangicTarihi;
    document.getElementById('days').innerText = Math.floor(diff / 86400000);
    document.getElementById('hours').innerText = Math.floor((diff / 3600000) % 24);
    document.getElementById('mins').innerText = Math.floor((diff / 60000) % 60);
    document.getElementById('secs').innerText = Math.floor((diff / 1000) % 60);
}

function createHearts() {
    setInterval(() => {
        const h = document.createElement('div');
        h.classList.add('heart-drop');
        h.innerHTML = '❤️';
        h.style.left = Math.random() * 100 + 'vw';
        h.style.animationDuration = (Math.random() * 3 + 2) + 's';
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 5000);
    }, 300);
}