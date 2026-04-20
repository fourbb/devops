# DevBoard

DevBoard, React ve Tailwind CSS kullanılarak geliştirilmiş modern bir topluluk paylaşım platformudur. Kullanıcılar sistem üzerinde hesap oluşturabilir, giriş yapabilir, gönderi paylaşabilir, gönderileri düzenleyebilir veya silebilir, yorum ekleyebilir, içeriklere oy verebilir, gönderileri kaydedebilir ve uygulama içi bildirimleri takip edebilir.

Bu proje, **Web Geliştirme / JavaScript** dersi kapsamında, modern JavaScript kütüphaneleri kullanılarak gerçek bir web uygulaması geliştirme amacıyla hazırlanmıştır. Temel CRUD işlemlerinin ötesine geçilerek kullanıcı deneyimi, etkileşim, içerik yönetimi ve arayüz kalitesi açısından daha kapsamlı bir sistem ortaya çıkarılmıştır.

---

## İçindekiler

- [Proje Özeti](#proje-özeti)
- [Projenin Amacı](#projenin-amacı)
- [Temel Özellikler](#temel-özellikler)
- [Gelişmiş Özellikler](#gelişmiş-özellikler)
- [Kullanılan Teknolojiler](#kullanılan-teknolojiler)
- [Mimari Yapı](#mimari-yapı)
- [Klasör Yapısı](#klasör-yapısı)
- [Sayfalar](#sayfalar)
- [Context Yapıları](#context-yapıları)
- [Bileşenler](#bileşenler)
- [Veri Yönetimi](#veri-yönetimi)
- [CRUD İşlemleri](#crud-işlemleri)
- [Filtreleme ve Sıralama](#filtreleme-ve-sıralama)
- [Markdown ve Kod Bloğu Desteği](#markdown-ve-kod-bloğu-desteği)
- [Dosya ve Görsel Yükleme](#dosya-ve-görsel-yükleme)
- [Bildirim Sistemi](#bildirim-sistemi)
- [Kullanıcı Deneyimi Özellikleri](#kullanıcı-deneyimi-özellikleri)
- [Kurulum](#kurulum)
- [Geliştirme Ortamında Çalıştırma](#geliştirme-ortamında-çalıştırma)
- [Build Alma](#build-alma)
- [Deploy](#deploy)
- [Test Senaryoları](#test-senaryoları)
- [Ders Kriterleri ile Uyum](#ders-kriterleri-ile-uyum)
- [Gelecekte Yapılabilecek Geliştirmeler](#gelecekte-yapılabilecek-geliştirmeler)
- [Bağlantılar](#bağlantılar)

---

## Proje Özeti

DevBoard, geliştiricilere yönelik bir mini topluluk platformu mantığıyla tasarlanmıştır. Uygulama içerisinde kullanıcılar teknik içerik paylaşabilir, içerikleri kategorilere ayırabilir, yorum yapabilir, kod blokları içeren gönderiler oluşturabilir ve dosya/görsel ekleyebilir. Uygulama modern tasarım anlayışıyla hazırlanmış olup responsive yapı, dark mode ve etkileşimli arayüz bileşenleri içermektedir.

Bu proje yalnızca basit bir “liste uygulaması” değil; kullanıcı etkileşimi, içerik detayı, bildirim akışı ve profil temelli kullanım senaryoları ile daha gerçekçi bir frontend ürün yapısı sunmaktadır.

---

## Projenin Amacı

Bu projenin temel amacı, modern JavaScript kütüphaneleri kullanarak gerçek hayata yakın bir web uygulaması geliştirmektir. Ders kapsamında istenen yapı doğrultusunda:

- React tabanlı bir uygulama geliştirmek
- Component mantığını kullanmak
- `pages`, `components`, `interfaces` gibi klasör ayrımını uygulamak
- Ekleme, listeleme, düzenleme ve silme işlemlerini gerçekleştirmek
- Modern ve kullanıcı dostu bir arayüz oluşturmak
- Uygulamayı GitHub ve Netlify üzerinden yayınlanabilir hale getirmek

hedeflenmiştir.

---

## Temel Özellikler

### Kullanıcı Yönetimi
- Kullanıcı kaydı oluşturma
- Giriş yapma
- Çıkış yapma
- Kullanıcı bilgilerini localStorage’da saklama
- Profil sayfası görüntüleme
- Profil biyografisi güncelleme

### Gönderi Yönetimi
- Yeni gönderi oluşturma
- Mevcut gönderileri listeleme
- Gönderi düzenleme
- Gönderi silme
- Gönderi detay sayfasında içerik görüntüleme

### Yorum Yönetimi
- Gönderiye yorum ekleme
- Kendi yorumunu silme
- Yorumları post detay sayfasında listeleme

### Etkileşim Özellikleri
- Gönderilere oy verme
- Gönderileri kaydetme / kayıttan çıkarma
- Kullanıcıya ait gönderileri ayrı filtreleme
- Kaydedilen gönderileri profil üzerinden görüntüleme

---

## Gelişmiş Özellikler

Bu projede dersin temel gereksinimlerinin ötesine geçilerek aşağıdaki gelişmiş özellikler eklenmiştir:

- Dark / Light tema desteği
- Toast mesaj sistemi
- Bildirim dropdown sistemi
- Bildirime tıklayınca ilgili içeriğe yönlendirme
- Aktivite zaman akışı (activity timeline)
- Gönderi kategorileri
- Gelişmiş filtreleme ve sıralama
- Markdown desteği
- Kod bloğu render etme
- Satır içi kod biçimlendirme
- Dosya ve görsel yükleme
- Maksimum dosya boyutu kontrolü
- Dashboard ve analiz kartları
- Responsive tasarım yapısı

---

## Kullanılan Teknolojiler

Projede aşağıdaki teknolojiler kullanılmıştır:

- **React**  
  Modern component tabanlı kullanıcı arayüzü geliştirmek için kullanılmıştır.

- **Vite**  
  Hızlı geliştirme ortamı ve build süreci için kullanılmıştır.

- **JavaScript (ES6+)**  
  Uygulamanın temel programlama dili olarak kullanılmıştır.

- **Tailwind CSS**  
  Modern, hızlı ve responsive arayüz geliştirmek için kullanılmıştır.

- **React Router DOM**  
  Sayfalar arası geçiş ve route yönetimi için kullanılmıştır.

- **Context API**  
  Global state yönetimi amacıyla kullanılmıştır.

- **LocalStorage**  
  Kullanıcı verileri, gönderiler, bildirimler ve tema bilgisi gibi verilerin tarayıcı tarafında kalıcı tutulması için kullanılmıştır.

---

## Mimari Yapı

Proje modüler ve okunabilir olacak şekilde bölümlere ayrılmıştır. Arayüz bileşenleri, sayfalar ve veri yönetimi mantığı birbirinden ayrılarak sürdürülebilir bir kod yapısı elde edilmiştir.

Bu sayede:

- kod tekrarını azaltmak,
- bileşenleri yeniden kullanılabilir hale getirmek,
- projeyi daha rahat geliştirmek,
- hata ayıklamayı kolaylaştırmak

amaçlanmıştır.

---

## Klasör Yapısı

```bash
src
├── components
│   ├── MarkdownRenderer.jsx
│   ├── Navbar.jsx
│   ├── PostCard.jsx
│   └── PostForm.jsx
├── context
│   ├── AuthContext.jsx
│   ├── NotificationsContext.jsx
│   ├── PostsContext.jsx
│   └── ToastContext.jsx
├── interfaces
│   └── Post.js
├── pages
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── PostDetail.jsx
│   ├── Profile.jsx
│   └── Register.jsx
├── App.jsx
├── index.css
└── main.jsx
-----
Sayfalar
Home

Ana akışın bulunduğu sayfadır. Gönderiler burada listelenir. Kullanıcı arama yapabilir, kategori seçebilir, etiket filtreleyebilir, sıralama uygulayabilir ve yalnızca kendi gönderilerini gösterebilir.

Login

Kullanıcının sisteme giriş yapmasını sağlar.

Register

Yeni kullanıcı hesabı oluşturulmasını sağlar.

PostDetail

Seçilen gönderinin tam detayını gösterir. Yorumlar, oy verme işlemi, markdown içerik gösterimi ve dosya/görsel önizlemesi burada yer alır.

Profile

Kullanıcının profil bilgilerini, gönderilerini, kaydettiği gönderileri ve aktivite geçmişini gösterir.

Context Yapıları
AuthContext

Kullanıcı ile ilgili işlemleri yönetir:

register
login
logout
updateProfile
kaydedilen gönderiler mantığı
PostsContext

Gönderi ve yorum verilerini yönetir:

addPost
editPost
deletePost
toggleUpvote
addComment
deleteComment
ToastContext

Kısa süreli bilgilendirme mesajlarını yönetir.

NotificationsContext

Bildirim sistemini ve activity verisini yönetir:

bildirim ekleme
okundu işaretleme
tümünü okundu yapma
temizleme
okunmamış sayı hesabı
Bileşenler
Navbar
logo
tema butonu
bildirim butonu
yeni gönderi butonu
kullanıcı menüsü
PostCard

Ana akıştaki her gönderiyi kart şeklinde gösterir. İçinde:

kategori rozeti
başlık
kısa içerik önizlemesi
oy verme
kaydetme
yorum sayısı
etiketler
düzenleme / silme aksiyonları
PostForm

Yeni gönderi oluşturmak veya mevcut gönderiyi düzenlemek için kullanılır. Form içerisinde:

başlık
kategori
içerik
etiket seçimi
dosya/görsel yükleme
karakter sınırı kontrolü
MarkdownRenderer

Gönderi detay sayfasında markdown benzeri formatları işleyip görselleştirmek için kullanılır.

Veri Yönetimi

Projede backend kullanılmadığı için veri kalıcılığı LocalStorage ile sağlanmıştır.

Saklanan veriler:

kullanıcı bilgileri
kullanıcı listesi
gönderiler
bildirimler
tema bilgisi

Bu yöntem sayesinde proje backend gerektirmeden, tek başına çalışan bir frontend uygulaması haline getirilmiştir.

CRUD İşlemleri

Projede temel CRUD işlemleri eksiksiz şekilde uygulanmıştır:

Create
yeni gönderi oluşturma
yorum oluşturma
kullanıcı hesabı oluşturma
Read
gönderileri listeleme
gönderi detayını görüntüleme
yorumları görüntüleme
kullanıcı profilini görüntüleme
Update
gönderi düzenleme
kullanıcı profil biyografisini güncelleme
Delete
gönderi silme
yorum silme
Filtreleme ve Sıralama

Kullanıcı deneyimini artırmak amacıyla gönderiler üzerinde çeşitli filtreleme ve sıralama seçenekleri eklenmiştir.

Sıralama Seçenekleri
En yeni
En popüler
En çok yorum alan
Filtreler
kategoriye göre filtreleme
etikete göre filtreleme
sadece kendi gönderilerini gösterme

Bu yapı sayesinde kullanıcılar içeriklere daha rahat erişebilir.

Markdown ve Kod Bloğu Desteği

Gönderi içeriklerinde teknik paylaşımı kolaylaştırmak için markdown benzeri destek eklenmiştir.

Desteklenen yapılar:

# Başlık
## Alt Başlık
### Küçük Başlık
- Liste
> Alıntı
`inline code`
çok satırlı kod blokları

---

Bu özellik özellikle teknik içerik platformu mantığını güçlendirmektedir.

---

## Dosya ve Görsel Yükleme

Gönderilere ek içerik eklenebilmesi için dosya ve görsel yükleme desteği geliştirilmiştir.

Özellikler:
- tek dosya yükleme
- görsel önizleme
- dosya indirme bağlantısı
- maksimum dosya boyutu kontrolü

Not: Veriler LocalStorage’da tutulduğu için dosya boyutu kontrollü şekilde sınırlanmıştır.

---

## Bildirim Sistemi

Sistemde kullanıcı aksiyonlarına göre bildirim üretilmektedir.

Örnek bildirimler:
- yeni gönderi oluşturuldu
- gönderi güncellendi
- yorum eklendi
- yorum silindi
- gönderiye oy verildi
- gönderi kaydedildi
- profil güncellendi

Bildirim dropdown menüsünde:
- okunmamış bildirim sayısı
- tümünü okundu yapma
- bildirim temizleme
- bildirime tıklayınca ilgili gönderiye gitme

özellikleri bulunmaktadır.

---

## Kullanıcı Deneyimi Özellikleri

- Dark / Light mode
- Responsive tasarım
- Toast bildirimleri
- Onay kutulu silme işlemleri
- Aktivite geçmişi
- Modern kart yapıları
- Dashboard bilgi kartları
- Temiz ve okunabilir arayüz

---

## Kurulum

Projeyi yerel ortamda kurmak için:

```bash
npm install
npm run dev
Geliştirme sunucusu açıldıktan sonra genellikle aşağıdaki adreste çalışır:
http://localhost:5173
npm run build ( build alma)


----
Test Senaryoları

Projeyi teslim etmeden önce aşağıdaki temel senaryolar test edilmiştir:

kullanıcı kaydı oluşturma
giriş yapma
yeni gönderi ekleme
gönderi düzenleme
gönderi silme
yorum ekleme
yorum silme
gönderi kaydetme
gönderiye oy verme
bildirim görüntüleme
bildirime tıklayınca ilgili gönderiye gitme
dark mode değiştirme
markdown içeriğin doğru render edilmesi
dosya/görsel yükleme ve görüntüleme