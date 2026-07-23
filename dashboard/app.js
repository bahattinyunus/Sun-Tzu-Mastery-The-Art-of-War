// --- 13 DOCTRINES DATA ---
const DOCTRINES_DATA = [
    {
        id: 1,
        title: "Planlama (Laying Plans)",
        original: "Lao Ji - 始計",
        meaning: "Öz-Farkındalık",
        benefit: "Kendini, potansiyelini ve sınırlarını acımasızca, dürüstçe tartma.",
        tasks: [
            "Haftalık olarak 'Beş Sabit Faktör' (Tao, Gök, Yer, Komutan, Yöntem) analizi yap.",
            "Karar almadan önce vizyonunla (Tao) uyumunu kontrol et.",
            "Rutinindeki gereksiz zaman/enerji kayıplarını (sürtünmeyi) tespit et."
        ]
    },
    {
        id: 2,
        title: "Operasyon (Waging War)",
        original: "Zuo Zhan - 作戰",
        meaning: "Enerji Yönetimi",
        benefit: "İradeyi ve zihinsel sermayeyi tasarruflu, ölçülü kullanma.",
        tasks: [
            "Pomodoro benzeri zaman sınırları belirleyerek erteleme direncini kır.",
            "Harcadığın mental enerji ile kazanımın maliyet analizini yap.",
            "Hatalardan veya başkalarının deneyimlerinden ders çıkararak bedava kaynak edin."
        ]
    },
    {
        id: 3,
        title: "Saldırı (Attack by Stratagem)",
        original: "Mou Gong - 謀攻",
        meaning: "Çatışma Çözümü",
        benefit: "Karşındakine zarar vermeden, aklınla sorunu bertaraf etme.",
        tasks: [
            "Zehirli tartışmalardan egonu çekerek sessizce zafer kazan.",
            "Sorunları kaba kuvvetle (çatışmayla) değil, zekice hamlelerle dolaylı çöz.",
            "Büyük sorunları en ufak parçalara bölerek direnç noktalarını zayıflat."
        ]
    },
    {
        id: 4,
        title: "Düzen (Tactical Dispositions)",
        original: "Jun Xing - 軍形",
        meaning: "Öz-Disiplin",
        benefit: "Zaafiyetleri kapatıp, sarsılmaz bir içsel kale kurma.",
        tasks: [
            "Zayıf yönlerini (uyku düzeni, para yönetimi) disiplin altına al.",
            "Başkalarına saldırmadan önce kendi karakter kaleni inşa et.",
            "Günlük koruyucu rutinlerini (kitap okuma, egzersiz, meditasyon) tavizsiz uygula."
        ]
    },
    {
        id: 5,
        title: "Enerji (Energy)",
        original: "Bing Shi - 兵勢",
        meaning: "Motivasyon & Potansiyel",
        benefit: "Birikmiş gücü doğru anda, maksimum etkiyle serbest bırakma.",
        tasks: [
            "Sürtünmeyi azaltmak için çalışma ortamını önceden hazırla (Yayı germek).",
            "Kararları otomatikleştirerek irade gücünü kritik anlara sakla (Tetiği çekmek).",
            "Fikirlerini eyleme dökmeden önce iyice olgunlaşmasına izin ver."
        ]
    },
    {
        id: 6,
        title: "Zayıf/Güçlü (Weak Points and Strong)",
        original: "Xu Shi - 虛實",
        meaning: "Önceliklendirme (Focus)",
        benefit: "Dikkati sadece hayati etki yaratacak eksik noktalara yöneltme.",
        tasks: [
            "Yeteneğinin olmadığı alanlarda inat etmek yerine güçlü yönlerini parlat.",
            "Günlük hedeflerinde 80/20 kuralını (Pareto) uygulayarak zayıf halkaları bul.",
            "Zihnini önyargılardan arındırarak 'boş' (öğrenmeye açık) hale getir."
        ]
    },
    {
        id: 7,
        title: "Manevra (Maneuvering)",
        original: "Jun Zheng - 軍爭",
        meaning: "Zihinsel Çeviklik",
        benefit: "Değişen şartlara veya krizlere karşı 'Su' gibi uyum sağlama.",
        tasks: [
            "Zorlukları birer fırsat (asimetrik avantaj) olarak yeniden çerçevele.",
            "İşler yolunda gitmediğinde planını esnetip alternatif rotalara geç.",
            "Düşüncelerini tıpkı su gibi akışkan tut, katı dogmalara takılıp kalma."
        ]
    },
    {
        id: 8,
        title: "Varyasyon (Variation in Tactics)",
        original: "Jiu Bian - 九變",
        meaning: "Duygusal Denge",
        benefit: "Öfke, kibir, korku gibi beş temel zayıflıktan arınma.",
        tasks: [
            "Korku nedeniyle öğrenme girdabına sıkışıp kalmayı bırak ve eyleme geç.",
            "Anlık duygusal patlamalarını (öfke, hırs) korteks düzeyinde kontrol et.",
            "Sana zarar veren insanlara karşı duyduğun yersiz merhameti (bağımlılığı) kes."
        ]
    },
    {
        id: 9,
        title: "Yürüyüş (The Army on the March)",
        original: "Xing Jun - 行軍",
        meaning: "Gözlem ve Sezgi",
        benefit: "Çevredeki sinsi tehlikeleri ve örtülü fırsatları okuma sanatı.",
        tasks: [
            "İnsanların sözlerine değil, mikro-davranışlarına ve beden dillerine odaklan.",
            "Hayatındaki sessiz ve ani değişimleri (red flags) erkenden fark et.",
            "Fırsatların gürültü yapmadan kapıyı çalacağını bilerek uyanık kal."
        ]
    },
    {
        id: 10,
        title: "Arazi (Terrain)",
        original: "Di Xing - 地形",
        meaning: "Sosyal Sınırlar",
        benefit: "Yanlış insanlardan uzak durma, doğru ve besleyici ortamı seçme.",
        tasks: [
            "Seni aşağı çeken, enerjini sömüren sosyal çevrelerden uzaklaş.",
            "Yeteneklerinin değer gördüğü ve gelişebileceğin arazileri (iş/okul) tercih et.",
            "Çevrendeki insanlarla arana sağlıklı psikolojik sınırlar koy."
        ]
    },
    {
        id: 11,
        title: "Durumlar (The Nine Situations)",
        original: "Jiu Di - 九地",
        meaning: "Kriz Psikolojisi",
        benefit: "Ölüm arazisi veya çıkmaz durumlarda paniklememe.",
        tasks: [
            "Kritik ve baskı altındaki anlarda nefesini kontrol et ve mantığı öne al.",
            "Geri dönüş yollarını keserek (Death Ground) kendini zorunlu gelişime it.",
            "Belirsizliğin yüksek olduğu kriz durumlarında dağ gibi sarsılmaz kal."
        ]
    },
    {
        id: 12,
        title: "Ateş (The Attack by Fire)",
        original: "Huo Gong - 火攻",
        meaning: "Radikal Arınma",
        benefit: "Toksik bağları acımasızca kesme, eski benliğini küle çevirip yeniden doğma.",
        tasks: [
            "Geçmişteki pişmanlıkları ve sana yük olan eski alışkanlıkları yakıp kül et.",
            "Dijital dünyada (sosyal medya, bildirimler) radikal bir detoks gerçekleştir.",
            "Gelişimini engelleyen inanç kalıplarını kökünden değiştir."
        ]
    },
    {
        id: 13,
        title: "Casuslar (The Use of Spies)",
        original: "Yong Jian - 用間",
        meaning: "Öngörü ve Bilgi",
        benefit: "Başkalarının deneyimini, dedikodu yerine somut bilgi olarak kullanma.",
        tasks: [
            "Kendi davranışlarını dışarıdan izleyen tarafsız bir ajan/casus ol.",
            "Bilgi kirliliğinden arınmış, yüksek kaliteli bir bilgi diyeti uygula.",
            "Kendi hatalarından önce başkalarının tecrübelerini analiz edip rehber edin."
        ]
    }
];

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
