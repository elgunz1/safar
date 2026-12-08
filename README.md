# Safar

Safar Azərbaycan üzrə ikidilli turizm bələdçisi, tur kataloqu və səyahət planlayıcısıdır. Bu prototip Next.js və CSS ilə hazırlanıb.

## Yerli önizləmə

Node.js 20.9 və ya daha yeni versiya ilə layihə qovluğunda aşağıdakı əmrləri işlət.

```bash
npm ci
npm run dev
```

Terminalda göstərilən yerli ünvanı aç. İlk açılış Azərbaycan dilindədir. Başlıqdakı EN keçidi eyni səhifəni ingilis dilində açır.

Tur paketləri və qiymətlər demo məlumatlardır. WhatsApp düyməsi paket adına uyğun hazır mətn açır. Safar-ın təsdiqlənmiş biznes nömrəsi məlum olduqda `.env.example` faylını `.env.local` adı ilə kopyalayıb həmin nömrəni beynəlxalq formatda, yalnız rəqəmlərlə qeyd etmək olar.

Planlayıcı seçilmiş bölgə, gün sayı və maraq növü ilə prototipdəki məkanlardan marşrut yaradır. Marşrut cari səhifədə redaktə olunur. Foto müəllifləri və lisenziyalar saytdakı “Foto mənbələri” bölməsində göstərilib.

## Admin paneli

Admin paneli `/admin` ünvanındadır. Supabase bağlantısı qoşulduqda ictimai səhifələr yayımlanmış məkanları, turları və WhatsApp nömrəsini bazadan oxuyur. Paneldə məkan və tur əlavə etmək, AZ və EN mətnlərini redaktə etmək, dayanacaqları sıralamaq və qeydi qaralamaya qaytarmaq mümkündür. Kataloqdakı altı başlanğıc turu nümunə kimi işarələnib. WhatsApp nömrəsi boş olduqda sayt demo keçidini göstərir.

Kod paketində bağlantı dəyərləri və giriş məlumatları yoxdur. Server üçün dəyişən adları `.env.example` faylında göstərilib. İcazəsi olan ilk idarəçi hesab aktivləşdirmə formunda öz şifrəsini seçir. E-poçt təsdiqindən sonra giriş səhifəsinə qayıdıb daxil olur. Yayımlanmış sayt üçün canonical ünvan və həmin ünvana uyğun Supabase təsdiq keçidi istifadə olunur. Yerli önizləmə Supabase layihəsinin standart təsdiq keçidindən istifadə edir.

Supabase dəyişiklikləri `supabase/migrations/` daxilindədir. İlkin kataloq köçürülüb. Yayımlanma axını və verilənlər bazasında ziyarətçi, icazəsiz hesab və admin üçün səlahiyyətlər yoxlanıb. İlk admin hesabının real e-poçt təsdiqi və giriş sınağı növbəti mərhələyə qalıb.
