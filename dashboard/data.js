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

