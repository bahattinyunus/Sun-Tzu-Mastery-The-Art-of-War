import sys
import os

def print_header():
    print('='*60)
    print(' '*15 + '🏮 SUN-TZU MASTERY CLI 🏮' + ' '*15)
    print('='*60)
    print('1. Stratejik Zafer Skoru (7 Karşılaştırma)')
    print('2. Karakter Kusuru Testi (Beş Tehlikeli Zayıflık)')
    print('3. Çıkış')
    print('='*60)

def calculate_victory():
    print('\n[Stratejik Zafer Skoru - Puanlama 1 ile 10 arasındadır]')
    try:
        tao = float(input('Tao (Vizyon Birliği ve Ahlak): '))
        commander = float(input('Komutan (Liderlik Gücü): '))
        heaven = float(input('İklim & Arazi (Çevresel Koşullar): '))
        discipline = float(input('Disiplin (Süreç Kalitesi): '))
        logistics = float(input('Lojistik (Kaynaklar): '))
        training = float(input('Eğitim (Yetkinlik): '))
        
        score = (tao*0.25) + (commander*0.20) + (heaven*0.15) + (discipline*0.15) + (logistics*0.15) + (training*0.10)
        print(f'\n=> Stratejik Üstünlük Katsayısı: {score:.2f} / 10.00')
        if score >= 8.5:
            print('>>> DURUM: Tam Hakimiyet. Saldırı için mükemmel zaman.')
        elif score >= 6.5:
            print('>>> DURUM: Üstünlük Sizde. Manevra ve disipline odaklanın.')
        elif score >= 4.5:
            print('>>> DURUM: Dengeli Konum. Asimetrik (Qi) saldırılar tasarlayın.')
        else:
            print('>>> DURUM: Kritik Zayıflık. Savunmaya çekilin ve güç toplayın.')
    except ValueError:
        print('Hata: Lütfen sadece sayısal değerler girin.')

def character_test():
    print('\n[Karakter Kusuru Testi - E(Evet) / H(Hayır)]')
    questions = [
        '1. Büyük riskleri plansızca göze alır mısınız? (Pervasızlık)',
        '2. Başarısızlık korkusuyla harekete geçmeyi erteler misiniz? (Korkaklık)',
        '3. Eleştiri veya aksilikler karşısında kolay öfkelenir misiniz? (Öfke)',
        '4. İtibarınızı ve başkalarının görüşlerini çok mu önemsersiniz? (Gurur Düşkünlüğü)',
        '5. Size zarar veren insanlara gereksiz merhamet duyup bağları koparamaz mısınız? (Aşırı Merhamet)'
    ]
    
    yes_count = 0
    for q in questions:
        ans = input(q + ' [E/H]: ').strip().lower()
        if ans == 'e':
            yes_count += 1
            
    score = 100 - (yes_count * 20)
    print(f'\n=> Karakter Direnci Skoru: %{score}')
    
    if score == 100:
        print('Harika! Zihniniz Sun Tzu nun bahsettiği 5 tehlikeli kusurdan arınmış durumda.')
    elif score >= 60:
        print(f'Orta derece risk. Karakterinizde {yes_count} zayıflık bulundu. Öz-disipline odaklanın.')
    else:
        print(f'KRİTİK ZAYIFLIK: {yes_count} zaaf tespit edildi. Manipülasyona çok açıksınız. Savunma pozisyonuna geçin.')

def main():
    while True:
        print_header()
        choice = input('Seçiminiz (1/2/3): ').strip()
        if choice == '1':
            calculate_victory()
        elif choice == '2':
            character_test()
        elif choice == '3':
            print('Sistem kapatılıyor. Tao sizinle olsun.')
            break
        else:
            print('Geçersiz seçim.')
        print('\n')

if __name__ == '__main__':
    main()