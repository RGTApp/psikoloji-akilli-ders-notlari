// Sitedeki dersler ve notlar. Yeni not eklemek için ilgili dersin "notlar" listesine satır eklenir:
// { donem:'Vize', baslik:'Konu Anlatımı', kapsam:'1.–8. haftalar', sayfa:71, dosya:'notlar/istatistik-vize-konu-anlatimi.pdf' }
window.DERSLER = [
  { id:'gelisim',    ad:'Gelişim Psikolojisi I',                         renk:'#b3343c', yazi:'#fff', akilli:'197 sayfa, 1395 soru, sınav provaları', sorular:{ Vize:[54,870], Final:[66,1200] }, notlar:[
      { donem:'Vize',  tur:'akilli', baslik:'Akıllı Not', kapsam:'99 sayfa, 720 soru, sınav provası', dosya:'notlar/gelisim-akilli-not.html?vize',  depo:'gp1-sekme' },
      { donem:'Final', tur:'akilli', baslik:'Akıllı Not', kapsam:'98 sayfa, 675 soru, sınav provası', dosya:'notlar/gelisim-akilli-not.html?final', depo:'gp1-sekme' },
      { donem:'Vize',  baslik:'Konu Anlatımı', kapsam:'1.–7. haftalar, genetik, doğum öncesi', sayfa:66, dosya:'notlar/gelisim-vize-konu-anlatimi.pdf', kapak:'kapaklar/gelisim-vize.webp', renk:'#7a3fc0' },
      { donem:'Final', baslik:'Konu Anlatımı', kapsam:'11.–15. haftalar', sayfa:69, dosya:'notlar/gelisim-final-konu-anlatimi.pdf', kapak:'kapaklar/gelisim-final.webp', renk:'#d63a78' } ] },
  { id:'arastirma',  ad:'Davranış Bilimlerinde Araştırma Yöntemleri I', renk:'#1f7350', yazi:'#fff', akilli:'229 sayfa, 1260 soru, sınav provaları', sorular:{ Vize:[48,780], Final:[54,930] }, notlar:[
      { donem:'Vize',  tur:'akilli', baslik:'Akıllı Not', kapsam:'108 sayfa, 630 soru, sınav provası', dosya:'notlar/arastirma-akilli-not.html?vize',  depo:'ay1-sekme' },
      { donem:'Final', tur:'akilli', baslik:'Akıllı Not', kapsam:'121 sayfa, 630 soru, sınav provası', dosya:'notlar/arastirma-akilli-not.html?final', depo:'ay1-sekme' },
      { donem:'Vize',  baslik:'Konu Anlatımı', kapsam:'1.–7. haftalar',  sayfa:80, dosya:'notlar/arastirma-vize-konu-anlatimi.pdf', kapak:'kapaklar/arastirma-vize.webp', renk:'#2c8a3c' },
      { donem:'Final', baslik:'Konu Anlatımı', kapsam:'8.–14. haftalar', sayfa:86, dosya:'notlar/arastirma-final-konu-anlatimi.pdf', kapak:'kapaklar/arastirma-final.webp', renk:'#c08a10' } ] },
  { id:'deneysel',   ad:'Deneysel Psikoloji I: Öğrenme',                 renk:'#2b579b', yazi:'#fff', akilli:'215 sayfa, 1080 soru, sınav provaları', sorular:{ Vize:[42,688], Final:[48,838] }, notlar:[
      { donem:'Vize',  tur:'akilli', baslik:'Akıllı Not', kapsam:'80 sayfa, 540 soru, sınav provası',  dosya:'notlar/deneysel-akilli-not.html?vize',  depo:'dp1-sekme' },
      { donem:'Final', tur:'akilli', baslik:'Akıllı Not', kapsam:'135 sayfa, 540 soru, sınav provası', dosya:'notlar/deneysel-akilli-not.html?final', depo:'dp1-sekme' } ] },
  { id:'sosyal',     ad:'Sosyal Psikoloji I',                            renk:'#75407f', yazi:'#fff', akilli:'151 sayfa, 690 soru, sınav provaları', sorular:{ Vize:[30,510], Final:[43,855] }, notlar:[
      { donem:'Vize',  tur:'akilli', baslik:'Akıllı Not', kapsam:'83 sayfa, 360 soru, sınav provası', dosya:'notlar/sosyal-akilli-not.html?vize',  depo:'sosyal-sekme' },
      { donem:'Final', tur:'akilli', baslik:'Akıllı Not', kapsam:'68 sayfa, 330 soru, sınav provası', dosya:'notlar/sosyal-akilli-not.html?final', depo:'sosyal-sekme' },
      { donem:'Vize',  baslik:'Konu Anlatımı', kapsam:'1.–8. haftalar',  sayfa:71, dosya:'notlar/sosyal-vize-konu-anlatimi.pdf', kapak:'kapaklar/sosyal-vize.webp', renk:'#0d8fb0' },
      { donem:'Final', baslik:'Konu Anlatımı', kapsam:'9.–14. haftalar', sayfa:52, dosya:'notlar/sosyal-final-konu-anlatimi.pdf', kapak:'kapaklar/sosyal-final.webp', renk:'#e0602a' } ] },
  { id:'istatistik', ad:'İstatistik I',                                  renk:'#e0a526', yazi:'#241a02', notlar:[] }
];
