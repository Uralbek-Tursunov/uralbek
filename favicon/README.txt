APP.URALBEK.UZ — FAVICON PAKETI

Fayllarni saytingizning GitHub Pages asosiy katalogiga (root) joylashtiring.

Tayyor fayllar:
- favicon.ico — brauzerlar uchun ko‘p o‘lchamli favicon
- icon-16.png, icon-32.png, icon-48.png, icon-64.png, icon-96.png,
  icon-128.png, icon-180.png, icon-192.png, icon-256.png,
  icon-384.png, icon-512.png — PNG ikonlar
- apple-touch-icon.png — iPhone/iPad bosh ekran belgisi
- android-chrome-192x192.png va android-chrome-512x512.png — Android/PWA
- site.webmanifest — PWA ikonlari va ilova metama’lumotlari
- browserconfig.xml — Microsoft tile konfiguratsiyasi

HTML <head> ichiga quyidagilarni qo‘shing:

<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/icon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/icon-16.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#ffffff">

Eslatma: saytning root katalogi app.uralbek.uz domeniga mos kelishi kerak.
