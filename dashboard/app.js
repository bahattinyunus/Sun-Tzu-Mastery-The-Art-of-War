// --- INITIAL STATE ---
let simState = {
    tao: 50,
    shi: 50,
    resource: 100,
    xu: 0,
    turn: 1,
    active: true
};

// --- DOM ELEMENTS ---
const simLog = document.getElementById("sim-log");

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
    if (typeof loadState === 'function') loadState();
    renderDoctrines();
    calculateResource();
    calculateVictory();
    calculateFaults();
});

// --- RENDER 13 DOCTRINES ---
function renderDoctrines() {
    const container = document.getElementById("doctrines-container");
    container.innerHTML = "";

    DOCTRINES_DATA.forEach(doc => {
        const docItem = document.createElement("div");
        docItem.className = "doctrine-item";
        docItem.id = `doc-item-${doc.id}`;

        // Header
        const header = document.createElement("div");
        header.className = "doctrine-row-header";
        header.onclick = () => toggleDoctrine(doc.id);

        const titleDiv = document.createElement("div");
        titleDiv.className = "doctrine-row-title";
        titleDiv.innerHTML = `<span class="doc-num">${doc.id.toString().padStart(2, '0')}</span> ${doc.title}`;

        const toggleIcon = document.createElement("div");
        toggleIcon.className = "doctrine-toggle-icon";
        toggleIcon.innerHTML = `<i class="fa-solid fa-chevron-down"></i>`;

        header.appendChild(titleDiv);
        header.appendChild(toggleIcon);
        docItem.appendChild(header);

        // Content
        const content = document.createElement("div");
        content.className = "doctrine-content";

        const meta = document.createElement("div");
        meta.className = "doc-meta";
        meta.innerHTML = `
            <div class="meta-box">
                <div class="meta-box-title">Orijinal İsim</div>
                <div class="meta-box-val">${doc.original}</div>
            </div>
            <div class="meta-box">
                <div class="meta-box-title">Kişisel Gelişim Karşılığı</div>
                <div class="meta-box-val"><strong>${doc.meaning}</strong></div>
            </div>
            <div class="meta-box" style="grid-column: span 2;">
                <div class="meta-box-title">Temel Kazanım</div>
                <div class="meta-box-val">${doc.benefit}</div>
            </div>
        `;
        content.appendChild(meta);

        // Checklist
        const checklist = document.createElement("div");
        checklist.className = "doc-checklist";
        checklist.innerHTML = `<div class="checklist-title">Stratejik Uygulama Planı:</div>`;

        const listItems = document.createElement("div");
        listItems.className = "checklist-items";

        doc.tasks.forEach((task, idx) => {
            const taskKey = `suntzu_doc_${doc.id}_task_${idx}`;
            const isChecked = localStorage.getItem(taskKey) === "true";

            const label = document.createElement("label");
            label.className = "check-item";
            
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = isChecked;
            checkbox.onchange = (e) => {
                localStorage.setItem(taskKey, e.target.checked);
            };

            const span = document.createElement("span");
            span.textContent = task;

            label.appendChild(checkbox);
            label.appendChild(span);
            listItems.appendChild(label);
        });

        checklist.appendChild(listItems);
        content.appendChild(checklist);
        docItem.appendChild(content);
        container.appendChild(docItem);
    });
}

function toggleDoctrine(id) {
    const item = document.getElementById(`doc-item-${id}`);
    const isActive = item.classList.contains("active");
    
    // Close other active doctrines
    document.querySelectorAll(".doctrine-item").forEach(el => {
        el.classList.remove("active");
    });

    if (!isActive) {
        item.classList.add("active");
    }
}

// --- MASTERY SIMULATOR v3.0 LOGIC ---
function addLog(msg, type = "info") {
    const line = document.createElement("div");
    line.className = `log-line text-${type}`;
    line.textContent = msg;
    simLog.appendChild(line);
    simLog.scrollTop = simLog.scrollHeight;
}

function updateSimBars() {
    // Clamp stats
    simState.tao = Math.max(0, Math.min(100, simState.tao));
    simState.shi = Math.max(0, Math.min(100, simState.shi));
    simState.resource = Math.max(0, Math.min(100, simState.resource));
    simState.xu = Math.max(0, Math.min(100, simState.xu));

    // Update numbers
    document.getElementById("val-tao").textContent = simState.tao;
    document.getElementById("val-shi").textContent = simState.shi;
    document.getElementById("val-resource").textContent = simState.resource;
    document.getElementById("val-xu").textContent = simState.xu;

    // Update progress bars
    document.getElementById("bar-tao").style.width = `${simState.tao}%`;
    document.getElementById("bar-shi").style.width = `${simState.shi}%`;
    document.getElementById("bar-resource").style.width = `${simState.resource}%`;
    document.getElementById("bar-xu").style.width = `${simState.xu}%`;
}

function simulate(choice) {
    if (!simState.active) return;

    addLog(`\n--- Tur ${simState.turn} ---`, "warning");

    if (choice === 1) {
        // Qi / Asymmetric Innovation
        addLog("[🏮 MASTER] Asimetrik saldırı başlatılıyor (Doktrin V)...", "info");
        simState.shi += 20;
        simState.resource -= 30;
        simState.xu += 10;
        addLog(">> Momentum (SHI) +20 | Lojistik (RESOURCE) -30 | Rakip Zaafiyeti (XU) +10", "success");
    } else if (choice === 2) {
        // System Hardening / Defense
        addLog("[🏮 MASTER] Sistem sertleştirme yapılıyor (Doktrin IV)...", "info");
        simState.tao += 15;
        simState.resource -= 10;
        simState.shi -= 5;
        addLog(">> Vizyon Birliği (TAO) +15 | Lojistik (RESOURCE) -10 | Momentum (SHI) -5", "success");
    } else if (choice === 3) {
        // Intelligence / Spies
        addLog("[🏮 MASTER] İstihbarat toplanıyor (Doktrin XIII)...", "info");
        simState.xu += 30;
        simState.tao -= 5;
        addLog(">> Rakip Zaafiyeti (XU) +30 | Vizyon Birliği (TAO) -5", "success");
    }

    simState.turn += 1;
    updateSimBars();

    // Check conditions
    if (simState.resource <= 0) {
        addLog("[⚠️ KRİTİK] Lojistik tükendi! Geri çekilme emri (Doktrin II). MAĞLUBİYET.", "error");
        simState.active = false;
        disableControls();
    } else if (simState.shi >= 90 && simState.xu >= 50) {
        addLog("[🏮 ZAFER] Harika! Savaşmadan fethedildi (Doktrin III).", "success");
        simState.active = false;
        disableControls();
    } else {
        addLog("[🏮 MASTER] Kararınızı bekliyorum...", "warning");
    }
}

function disableControls() {
    document.querySelectorAll(".simulator-controls .btn:not(.btn-reset)").forEach(btn => {
        btn.disabled = true;
    });
}

function resetSim() {
    simState = {
        tao: 50,
        shi: 50,
        resource: 100,
        xu: 0,
        turn: 1,
        active: true
    };
    simLog.innerHTML = "";
    addLog("[🏮 MASTER] Simülasyon sıfırlandı. Proje Adı: Strategic_OS_Main", "info");
    addLog("[🏮 MASTER] Kararınızı bekliyorum...", "warning");
    updateSimBars();
    
    document.querySelectorAll(".simulator-controls .btn").forEach(btn => {
        btn.disabled = false;
    });
}

// --- RESOURCE OPTIMIZATION CALCULATOR ---
function calculateResource() {
    const velocity = parseFloat(document.getElementById("input-velocity").value);
    const cloud = parseFloat(document.getElementById("input-cloud").value);
    const burn = parseFloat(document.getElementById("input-burn").value);

    // Displays
    document.getElementById("disp-velocity").textContent = velocity;
    document.getElementById("disp-cloud").textContent = `$${cloud.toLocaleString()}`;
    document.getElementById("disp-burn").textContent = `$${burn.toLocaleString()}`;

    // Calculations
    const total = (cloud + burn) * 12;
    const eff = velocity / (total / 1000);

    // Update Outputs
    document.getElementById("res-total").textContent = `$${total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    document.getElementById("res-eff").textContent = eff.toFixed(4);

    // Advice
    const adviceText = document.getElementById("resource-advice-text");
    const adviceBox = document.getElementById("resource-advice");
    
    if (eff > 0.5) {
        adviceText.textContent = ">>> Sürat, maliyeti domine ediyor. 'Becerikli Hız' prensibi devrede (Doktrin II). Büyümeye devam edin.";
        adviceBox.style.borderLeftColor = "var(--jade)";
    } else if (eff > 0.2) {
        adviceText.textContent = ">>> Denge durumu. Uzun süren savaş (proje) kaynakları tüketebilir. Kaynak verimliliğini artırmayı planlayın.";
        adviceBox.style.borderLeftColor = "var(--sky)";
    } else {
        adviceText.textContent = ">>> KRİTİK: Kaynak tüketimi sürati aşıyor. Lojistik yetersizliği operasyonu bitirebilir. Maliyetleri düşürün veya süreci otomatikleştirin.";
        adviceBox.style.borderLeftColor = "var(--crimson)";
    }
}

// --- STRATEGIC VICTORY CALCULATOR ---
function calculateVictory() {
    const tao = parseFloat(document.getElementById("v-tao").value);
    const commander = parseFloat(document.getElementById("v-commander").value);
    const heaven = parseFloat(document.getElementById("v-heaven").value);
    const discipline = parseFloat(document.getElementById("v-discipline").value);
    const logistics = parseFloat(document.getElementById("v-logistics").value);
    const training = parseFloat(document.getElementById("v-training").value);

    // Displays
    document.getElementById("disp-v-tao").textContent = tao.toFixed(1);
    document.getElementById("disp-v-commander").textContent = commander.toFixed(1);
    document.getElementById("disp-v-heaven").textContent = heaven.toFixed(1);
    document.getElementById("disp-v-discipline").textContent = discipline.toFixed(1);
    document.getElementById("disp-v-logistics").textContent = logistics.toFixed(1);
    document.getElementById("disp-v-training").textContent = training.toFixed(1);

    // Weighted Score
    const weights = {
        tao: 0.25,
        commander: 0.20,
        heaven: 0.15,
        discipline: 0.15,
        logistics: 0.15,
        training: 0.10
    };

    const score = (tao * weights.tao) + 
                  (commander * weights.commander) + 
                  (heaven * weights.heaven) + 
                  (discipline * weights.discipline) + 
                  (logistics * weights.logistics) + 
                  (training * weights.training);

    document.getElementById("victory-score").textContent = score.toFixed(2);

    // Status Texts
    const title = document.getElementById("victory-status-title");
    const desc = document.getElementById("victory-status-desc");
    const gauge = document.querySelector(".gauge-container");

    if (score >= 8.5) {
        title.textContent = "Tam Hakimiyet";
        desc.textContent = "Saldırı ve radikal hamleler için mükemmel zaman. Başarı ihtimali çok yüksek.";
        title.style.color = "var(--jade)";
        gauge.style.borderColor = "var(--jade)";
    } else if (score >= 6.5) {
        title.textContent = "Üstünlük Sizde";
        desc.textContent = "Stratejik manevralar ile gücünüzü pekiştirmeye ve içsel disipline odaklanın.";
        title.style.color = "var(--gold)";
        gauge.style.borderColor = "var(--gold)";
    } else if (score >= 4.5) {
        title.textContent = "Dengeli Konum";
        desc.textContent = "Doğrudan rekabetten kaçının, dolaylı (Qi) asimetrik yöntemlerle zayıf noktaları arayın.";
        title.style.color = "var(--sky)";
        gauge.style.borderColor = "var(--sky)";
    } else {
        title.textContent = "Kritik Zayıflık";
        desc.textContent = "Savunmaya çekilin, kaynak biriktirin ve karakter rutinlerinizi (Tao) tekrar kurun.";
        title.style.color = "var(--crimson)";
        gauge.style.borderColor = "var(--crimson)";
    }
}

// --- FIVE FAULTS QUIZ ---
function calculateFaults() {
    let yesCount = 0;
    
    for (let i = 1; i <= 5; i++) {
        const option = document.querySelector(`input[name="q${i}"]:checked`);
        if (option && option.value === "yes") {
            yesCount++;
        }
    }

    const score = 100 - (yesCount * 20);
    const scoreNum = document.getElementById("resilience-score");
    const feedbackText = document.getElementById("quiz-feedback-text");
    const resultBox = document.getElementById("quiz-result-box");

    scoreNum.textContent = `${score}%`;

    if (score === 100) {
        feedbackText.textContent = "Harika! Zihniniz Sun Tzu'nun bahsettiği beş tehlikeli zayıflıktan (Pervasızlık, Korkaklık, Öfke, Gurur Düşkünlüğü, Aşırı Merhamet) arınmış durumda. Karakter kaleniz sapasağlam.";
        scoreNum.style.color = "var(--jade)";
        resultBox.style.borderColor = "rgba(0, 250, 154, 0.25)";
        resultBox.style.background = "rgba(0, 250, 154, 0.04)";
    } else if (score >= 60) {
        feedbackText.textContent = `Orta derece risk. Karakterinizde ${yesCount} adet zayıflık tespit edildi. Özellikle bu zaaflarınızı (Evet dediğiniz soruları) kapatmak için ilgili doktrinleri (Doktrin IV ve VIII) derinlemesine çalışın.`;
        scoreNum.style.color = "var(--gold)";
        resultBox.style.borderColor = "rgba(212, 175, 55, 0.25)";
        resultBox.style.background = "rgba(212, 175, 55, 0.04)";
    } else {
        feedbackText.textContent = `KRİTİK ZAYIFLIK: Karakter direnciniz düşük (${yesCount} zaaf). Dış etkilere ve manipülasyonlara fazlasıyla açıksınız. Hemen 'Savunma' moduna geçip öz-disiplin ve arınma doktrinlerini (Doktrin IV, VIII ve XII) uygulamaya başlayın.`;
        scoreNum.style.color = "var(--crimson)";
        resultBox.style.borderColor = "rgba(255, 77, 77, 0.25)";
        resultBox.style.background = "rgba(255, 77, 77, 0.04)";
    }
}

// --- PERSISTENCE & EXPORT/IMPORT ---
function saveState() {
    localStorage.setItem('simState', JSON.stringify(simState));
    
    const inputs = ['input-velocity', 'input-cloud', 'input-burn', 'v-tao', 'v-commander', 'v-heaven', 'v-discipline', 'v-logistics', 'v-training'];
    inputs.forEach(id => {
        const el = document.getElementById(id);
        if(el) localStorage.setItem(id, el.value);
    });

    for (let i = 1; i <= 5; i++) {
        const option = document.querySelector(`input[name="q${i}"]:checked`);
        if (option) {
            localStorage.setItem(`quiz_q${i}`, option.value);
        }
    }
}

function loadState() {
    const savedSim = localStorage.getItem('simState');
    if (savedSim) {
        simState = JSON.parse(savedSim);
        updateSimBars();
        if(!simState.active) disableControls();
    }
    
    const inputs = ['input-velocity', 'input-cloud', 'input-burn', 'v-tao', 'v-commander', 'v-heaven', 'v-discipline', 'v-logistics', 'v-training'];
    inputs.forEach(id => {
        const saved = localStorage.getItem(id);
        if(saved) {
            const el = document.getElementById(id);
            if(el) el.value = saved;
        }
    });

    for (let i = 1; i <= 5; i++) {
        const saved = localStorage.getItem(`quiz_q${i}`);
        if (saved) {
            const option = document.querySelector(`input[name="q${i}"][value="${saved}"]`);
            if (option) option.checked = true;
        }
    }
}

function exportData() {
    const data = { ...localStorage };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sun_tzu_mastery_backup.json';
    a.click();
    URL.revokeObjectURL(url);
}

function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = JSON.parse(e.target.result);
            localStorage.clear();
            for (const key in data) {
                localStorage.setItem(key, data[key]);
            }
            alert("Veriler başarıyla içe aktarıldı! Sayfa yenileniyor...");
            location.reload();
        } catch (err) {
            alert("Geçersiz dosya formatı!");
        }
    };
    reader.readAsText(file);
}
