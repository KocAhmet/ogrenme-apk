const EK={L:{
html:[
['Başlıklar ve paragraflar','h1 ile h6 arasında altı başlık seviyesi vardır. Metinler <p> etiketiyle paragraf yapılır.','<h1>Ana başlık</h1>\n<h2>Alt başlık</h2>\n<p>Bu bir paragraftır.</p>'],
['Listeler','<ul> noktalı, <ol> numaralı liste oluşturur; her madde <li> ile yazılır.','<ol><li>HTML</li><li>CSS</li></ol>\n<ul><li>Elma</li><li>Armut</li></ul>'],
['Tablolar','<table> tablo oluşturur; <tr> satır, <th> başlık hücresi, <td> veri hücresidir.','<table border="1">\n<tr><th>Ad</th><th>Not</th></tr>\n<tr><td>Ayşe</td><td>85</td></tr>\n</table>'],
['div ve span','<div> blok, <span> satır içi gruplama öğesidir. Genellikle CSS ile birlikte kullanılır.','<div style="background:#eee;padding:8px">Blok <span style="color:red">kırmızı</span></div>']],
css:[
['Arka plan ve kenarlık','background-color arka planı, border-radius köşe yuvarlaklığını belirler.','<style>\n.k{background:#fde68a;border:2px dashed #b45309;border-radius:16px;padding:14px}\n</style>\n<div class="k">Yuvarlak köşeli kutu</div>'],
['Yazı tipleri','font-family, font-size ve text-align metni biçimlendirir.','<style>\np{font-family:Georgia,serif;font-size:20px;text-align:center}\n</style>\n<p>Ortalanmış yazı</p>'],
['Hover ve geçişler',':hover fare üzerine gelince, transition yumuşak geçiş sağlar.','<style>\nbutton{background:teal;color:#fff;border:0;padding:10px;transition:.3s}\nbutton:hover{background:crimson}\n</style>\n<button>Üzerime gel</button>']],
js:[
['Koşullar','if / else ile koşula göre farklı kod çalıştırılır.','const not=72;\nif(not>=50){console.log("Geçti")}else{console.log("Kaldı")}'],
['Nesneler','Nesneler, özellikleri ad: değer çiftleri olarak saklar.','const kisi={ad:"Ayşe",yas:20};\nconsole.log(kisi.ad,kisi.yas);'],
['Dizi metotları','map ve filter gibi metotlar dizileri dönüştürür.','const s=[1,2,3,4,5];\nconsole.log(s.map(x=>x*2));\nconsole.log(s.filter(x=>x%2==0));']],
sql:[
['LIKE ve IN','LIKE ile desen araması, IN ile birden çok değer kontrolü yapılır.','SELECT * FROM ogrenciler\nWHERE ad LIKE "A%" OR sehir IN ("Bursa","İzmir");'],
['LIMIT ve DISTINCT','LIMIT satır sayısını sınırlar, DISTINCT tekrarları eler.','SELECT DISTINCT sehir FROM ogrenciler;\nSELECT * FROM ogrenciler ORDER BY notu DESC LIMIT 3;'],
['CREATE TABLE','CREATE TABLE yeni bir tablo oluşturur.','DROP TABLE IF EXISTS dersler;\nCREATE TABLE dersler(id INTEGER PRIMARY KEY, ad TEXT);\nINSERT INTO dersler(ad) VALUES("SQL"),("Java");\nSELECT * FROM dersler;']],
java:[
['if / else','if ile koşul kontrol edilir.','int not = 72;\nif (not >= 50) {\n  System.out.println("Geçti");\n} else {\n  System.out.println("Kaldı");\n}','Geçti'],
['Diziler','Dizi aynı türden birden çok değeri tutar. length uzunluğu verir.','int[] s = {3, 5, 7};\nSystem.out.println(s.length);\nSystem.out.println(s[1]);','3\n5'],
['Metotlar','Metotlar tekrar kullanılabilir kod bloklarıdır.','static int topla(int a, int b) {\n  return a + b;\n}\nSystem.out.println(topla(2, 3));','5']]},
Q:{
html:[['Paragraf etiketi?',['<p>','<br>','<pg>'],0],['Satır atlatan etiket?',['<lb>','<br>','<break>'],1],['Numaralı liste?',['<ul>','<ol>','<li>'],1],['Tablo satırı etiketi?',['<td>','<th>','<tr>'],2],['Bağlantı adresi özelliği?',['src','href','link'],1]],
css:[['Arka plan rengi özelliği?',['background-color','bgcolor','color-bg'],0],['Sınıf seçici işareti?',['#','.','*'],1],['Köşeleri yuvarlama?',['border-radius','corner','round'],0],['Öğeleri yan yana dizen değer?',['display:block','display:flex','display:none'],1],['Fare üzerine gelme durumu?',[':hover',':focus',':active'],0]],
js:[['Sabit tanımlama?',['const','fix','dim'],0],['Dizi nasıl tanımlanır?',['[1,2,3]','(1,2,3)','<1,2,3>'],0],['Dizi uzunluğu?',['.size','.length','.count'],1],['Fonksiyon anahtar kelimesi?',['func','function','def'],1],['Koşul yapısı?',['if (x>1) {}','when x>1','if x>1 then'],0]],
sql:[['Satır ekleme komutu?',['INSERT INTO','ADD ROW','PUT'],0],['Sıralama?',['SORT BY','ORDER BY','GROUP'],1],['Gruplama?',['GROUP BY','MERGE','OPEN'],0],['Tekrarsız değerler?',['UNIQUE','DISTINCT','ONLY'],1],['Ortalama fonksiyonu?',['MEAN','AVG','MID'],1]],
java:[['Yorum satırı?',['// yorum','# yorum','-- yorum'],0],['Metin türü?',['String','Text','str'],0],['Ondalık sayı türü?',['int','double','boolean'],1],['Dizi uzunluğu?',['.length','.size()','.count'],0],['Mantıksal tür?',['bool','boolean','bit'],1]]}};
