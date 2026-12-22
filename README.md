# Son Sinyal

14 Nisan 1912 gecesi RMS Titanic'te geçen, iki kişilik hikâye oyunu. Tarayıcıda çalışır; modeller, dokular, sesler ve müzik kodla üretilmiştir. Karakterler ve hikâye özgündür.

## Çalıştırma

[Node.js](https://nodejs.org) gerekir.

- Windows: `OYNA.bat` dosyasına çift tıkla.
- Diğer: `npm install`, ardından `npm start` ve tarayıcıda `http://localhost:1912`.

## Modlar

- Aynı bilgisayarda iki kişi (bölünmüş ekran)
- Çevrimiçi oda (aynı ağda, dört harfli kodla)
- Tek başına (Tab ile karakter değiştir)

İlerleme kontrol noktalarında kaydedilir; ana menüden kaldığın yerden devam edebilirsin.

## Geliştirme

`npm run build` oyunu `public/game.js` dosyasına derler. Modelleri ve dokuları üreten Blender/Python betikleri `tools/` klasöründedir.
