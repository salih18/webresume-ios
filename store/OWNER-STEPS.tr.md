# Apple hesabı açıldığı gün: yapılacaklar

Kimseye sohbetten anahtar, şifre veya `.p8` dosyası göndermeyin. Gizli olanlar doğrudan gizli kasaya
(OpenBao) girilir; nereye yazılacağını o gün söyleriz. Apple ekran adlarını değiştirebilir.

## A. Hesap (bir kez)

1. developer.apple.com → **Account** → **Individual** (bireysel) olarak kaydolun. Yıllık 99 USD.
   Satıcı adı olarak sizin adınız görünür. Onay birkaç gün sürebilir.
2. appstoreconnect.apple.com → **Business** (Agreements, Tax, and Banking):
   - **Paid Apps** sözleşmesini kabul edin. Kabul edilmeden satış ürünleri çalışmaz.
   - Banka hesabı ve vergi formlarını doldurun.
3. **Small Business Program**'a başvurun (komisyon %30 yerine %15).
4. **AB "Trader status" (DSA)** sorusunu cevaplayın. Uygulama içi satış olduğu için büyük olasılıkla
   "trader" sayılırsınız; o zaman adres, telefon ve e-posta AB mağazasında **herkese açık** görünür.
   Vermek istemediğiniz ev adresi yerine kullanabileceğiniz bir iş adresi/telefonu önceden düşünün.

## B. Bize göndermeniz gerekenler

| Ne | Nereden | Gizli mi |
|---|---|---|
| **Team ID** | developer.apple.com → Membership details | Hayır, yazabilirsiniz |
| **App Store Connect API anahtarı**: Issuer ID, Key ID, `.p8` | Users and Access → Integrations → App Store Connect API (rol: App Manager) | **Evet: kasaya** |
| **In-App Purchase anahtarı**: Issuer ID, Key ID, `.p8` | Users and Access → Integrations → In-App Purchase | **Evet: kasaya** |
| **APNs anahtarı** (bildirimler için, sonra da olur): Key ID, `.p8` | developer.apple.com → Keys | **Evet: kasaya** |

`.p8` dosyası **yalnız bir kez** indirilebilir. İndirir indirmez kasaya koyun.

## C. Uygulama kaydı

1. developer.apple.com → Identifiers → **+** → App ID: `live.webresume.app`
   (In-App Purchase ve Push Notifications açık).
2. App Store Connect → **Apps → +** → iOS, ad `WebResume: Resume Builder`, dil English (U.S.),
   bundle `live.webresume.app`, SKU `webresume-ios`.
3. Metinler: `store/listing.md`. Yaş sınırı: `store/age-rating.md`. Gizlilik: `store/privacy-labels.md`.

## D. Satış ürünleri

1. **Subscriptions** → grup `WebResume Pro` → `pro_monthly` ve `pro_yearly`.
2. **In-App Purchases** → **Non-Renewing Subscription** → `week_pass` ve (isterseniz) `job_seeker_month`.
3. Kimlikleri `store/iap.md` dosyasındaki gibi **aynen** yazın. **Fiyatlara siz karar verin**; oradakiler öneri.
4. **App Information → App Store Server Notifications** (Version 2), hem Production hem Sandbox:
   `https://webresume.live/api/apple/notifications`
5. **Users and Access → Sandbox** → bir test hesabı açın (yeni, başka yerde kullanılmayan bir e-posta).
   Test satın almaları para çekmez.

## E. Deneme (biz yaparız, siz telefonda bakarsınız)

1. Test sitesinde Apple satışlarını açarız (`IOS_BILLING=on`).
2. İmzalı uygulamayı **TestFlight**'a yükleriz. iPhone'unuza **TestFlight** uygulamasını kurun,
   davet e-postasındaki bağlantıyı açın.
3. Deneyin: kayıt, giriş, özgeçmiş oluşturma, PDF paylaşma, satın alma (Sandbox hesabıyla),
   **Restore Purchases**, mesaj bildirme/engelleme, hesap silme.

## F. İncelemeye gönderme

1. Canlı sitede satın alma ekranı ve mesaj bildirme/engelleme yayında olmalı (ayrıca onayınızı isteriz).
2. **Demo hesabı**: canlı siteden normal kayıtla siz açarsınız (henüz yok). Abonelik almayın, içine
   uydurma bir özgeçmiş ve bir iş ilanı koyun. Şifreyi yalnız kasaya ve App Store Connect'e yazın.
3. Ekran görüntüleri: `store/screenshots/` (son hâlleri uygulamadan çekilecek).
4. İnceleme notu: `store/review-notes.md`.
5. Satış ürünlerini **ilk sürümle birlikte** seçip **Submit for Review**.

## Sizin karar vermeniz gerekenler

- Fiyatlar ve `job_seeker_month`'un ilk sürümde olup olmayacağı.
- Kategori (öneri: Business) ve hangi ülkelerde satılacağı.
- Gizlilik sayfasında veri sorumlusu işletme adı yazıyor, App Store'da ise kendi adınız görünecek.
  Sayfaya bir cümle eklensin mi?
