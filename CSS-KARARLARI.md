# CSS Kararları

## 1. Breakpoint Seçimi
- **Neden 640px ve 1024px seçtim?**
  Modern cihazların kullanım oranları gözetildiğinde 640px akıllı telefonlar ile tabletler arası, 1024px ise tabletler ile masaüstü arasındaki standart kırılım noktaları (breakpoints) olarak kabul edilir. Bu noktalar TailwindCSS gibi profesyonel framework'ler tarafından da varsayılan değerler olarak kullanılır.
- **İçeriğim bu noktalarda nasıl değişiyor?**
  Mobil (0-639px) görünümde içerikler ve navigasyon menüsü alt alta sarılır (column). 640px (tablet) ve üzerinde, Header öğeleri ile Hakkımda kısmı yan yana dizilir (row). 1024px (masaüstü) ve üzerinde ise Proje kart alanı 3 sütunluk Grid düzenine geçer.

## 2. Layout Tercihleri
- **Header için neden Flexbox seçtim?**
  Header içindeki öğeler (Logo ve Menü) temelde tek yönlü (yatay veya dikey) hizalama gerektirir. İçeriğe göre aralarındaki boşluğu `space-between` ile ayarlamak veya mobilde alt alta dizmek Flexbox ile çok kolay yönetilir.
- **Proje kartları için neden Grid seçtim?**
  Projeler alanı kartlardan oluşan düzgün satır ve sütun matriksini gerektirir (iki boyutlu düzen). Flexbox wrap ile benzer bir görüntü elde edilebilse de Grid, sütun genişliklerini dinamik olarak ayarlayabildiği için çok daha üstündür.
- **`auto-fit` mi `auto-fill` mi kullandım, neden?**
  `auto-fit` kullandım. Böylece, eğer sadece iki proje varsa bu iki proje Grid'i esneterek tüm alanı kaplar, kenarlarda fazladan boş sütun bırakmaz. 

## 3. Design Tokens
- **Hangi renk paletini seçtim ve neden?**
  Ana renk olarak güven ve profesyonelliği temsil eden bir Lacivert (`#1E3A8A`) ve yardımcı/odak noktası rengi olarak canlı bir Mavi (`#2563EB`) seçtim. Hata ve başarı durumları için belirgin kırmızı ve yeşil tonları tercih ettim.
- **Spacing skalasını nasıl belirledim?**
  Rem bazlı, TailwindCSS spacing sisteminden ilham alarak (4px, 8px, 16px, 24px, 32px vb.) orantılı bir boşluk skalası kurdum (`space-xs`'ten `space-3xl`'a kadar).
- **Fluid typography için `clamp()` değerlerini nasıl ayarladım?**
  Temel metinler için (`text-base`) minimum `1rem` (16px) değerini vererek erişilebilirliği sağladım. Ekran genişledikçe `vw` değerinin etkisiyle orantılı olarak font büyüdü. Maksimum sınırları da `1.125rem` ile kısıtladım. Bașlık boyutlarımı da bu sisteme uydurdum.

## 4. Responsive Stratejiler
- **Mobile-first yaklaşımını nasıl uyguladım?**
  Stil dosyasının en tepesinden itibaren `media query` KULLANMADAN CSS'i sadece tek sütun (mobil dar ekran) olacak şekilde dizayn ettim. Aşağı doğru indikçe `min-width` kuralları ile büyük ekran istisnalarını dahil ettim.
- **Hangi elemanlar breakpoint'lerde değişiyor?**
  `nav` menü bağlantıları (mobilde %100 genişlik, büyükte satıriçi), Hakkımda bölümü ve padding değerleri.
- **Görsel boyutları nasıl yönettim?**
  Tüm görsellere küresel olarak `max-width: 100%`, `height: auto` formülünü ekledim. Kart içerisindeki görsellerde ekran sıkışmasında orantılar bozulmasın diye `aspect-ratio: 1` ve `object-fit: cover` kurallarını kullandım.
