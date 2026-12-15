// Sepetteki ürünleri tarayıcıda sakla
let sepet = JSON.parse(localStorage.getItem("karincaSepet")) || [];

// Sepeti kaydet
function sepetiKaydet() {
    localStorage.setItem("karincaSepet", JSON.stringify(sepet));
}

// Ürünü sepete ekle
function sepeteEkle(urunAdi, fiyat) {
    sepet.push({
        ad: urunAdi,
        fiyat: fiyat
    });

    sepetiKaydet();

    alert(urunAdi + " sepete eklendi.");
}

// Sepetten ürün sil
function sepettenSil(index) {
    sepet.splice(index, 1);
    sepetiKaydet();
    sepetiGoster();
}

// Sepeti tamamen temizle
function sepetiTemizle() {
    sepet = [];
    sepetiKaydet();
    sepetiGoster();
}

// Sepetteki ürünleri ekranda göster
function sepetiGoster() {
    const alan = document.getElementById("sepetIcerik");

    if (!alan) {
        return;
    }

    if (sepet.length === 0) {
        alan.innerHTML = "<p>Sepetiniz şu anda boş.</p>";
        return;
    }

    let toplam = 0;
    let html = "<ul>";

    sepet.forEach(function(urun, index) {
        toplam += urun.fiyat;

        html += `
            <li>
                ${urun.ad} - ${urun.fiyat} TL
                <button type="button" onclick="sepettenSil(${index})">
                    Sil
                </button>
            </li>
        `;
    });

    html += "</ul>";
    html += "<h3>Genel Toplam: " + toplam + " TL</h3>";

    alan.innerHTML = html;
}

// İletişim formu
document.addEventListener("DOMContentLoaded", function() {
    sepetiGoster();

    const form = document.getElementById("iletisimFormu");

    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();

            document.getElementById("sonuc").textContent =
                "Mesajınız başarıyla alındı. Teşekkür ederiz.";

            form.reset();
        });
    }
});
// Ana sayfa düzenleme işlemleri

document.addEventListener("DOMContentLoaded", function() {

    const baslik = document.getElementById("anasayfaBaslik");
    const aciklama = document.getElementById("anasayfaAciklama");

    // Kaydedilmiş içerikleri ana sayfada göster
    if (baslik && localStorage.getItem("anaBaslik")) {
        baslik.textContent = localStorage.getItem("anaBaslik");
    }

    if (aciklama && localStorage.getItem("anaAciklama")) {
        aciklama.textContent = localStorage.getItem("anaAciklama");
    }

    // Düzenleme sayfasındaki form
    const duzenlemeFormu = document.getElementById("duzenlemeFormu");

    if (duzenlemeFormu) {

        document.getElementById("baslik").value =
            localStorage.getItem("anaBaslik") || "Mağazamıza Hoş Geldiniz";

        document.getElementById("aciklama").value =
            localStorage.getItem("anaAciklama") ||
            "Aslan Kırtasiye olarak okul ve ofis ihtiyaçlarınızı karşılıyoruz.";

        duzenlemeFormu.addEventListener("submit", function(event) {
            event.preventDefault();

            localStorage.setItem(
                "anaBaslik",
                document.getElementById("baslik").value
            );

            localStorage.setItem(
                "anaAciklama",
                document.getElementById("aciklama").value
            );

            document.getElementById("duzenlemeSonuc").textContent =
                "Değişiklikler başarıyla kaydedildi.";
        });
    }
});
// ANA SAYFA DÜZENLEME İŞLEMLERİ

document.addEventListener("DOMContentLoaded", function () {

    const baslik = document.getElementById("anasayfaBaslik");
    const aciklama = document.getElementById("anasayfaAciklama");

    const baslikKutusu = document.getElementById("yeniBaslik");
    const aciklamaKutusu = document.getElementById("yeniAciklama");

    const form = document.getElementById("duzenlemeFormu");
    const sonuc = document.getElementById("duzenlemeSonuc");

    const kayitliBaslik = localStorage.getItem("anasayfaBaslik");
    const kayitliAciklama = localStorage.getItem("anasayfaAciklama");

    // Ana sayfada kayıtlı bilgileri göster
    if (baslik && kayitliBaslik) {
        baslik.textContent = kayitliBaslik;
    }

    if (aciklama && kayitliAciklama) {
        aciklama.textContent = kayitliAciklama;
    }

    // Düzenleme sayfasında kayıtlı bilgileri kutulara getir
    if (baslikKutusu) {
        baslikKutusu.value = kayitliBaslik || "Mağazamıza Hoş Geldiniz";
    }

    if (aciklamaKutusu) {
        aciklamaKutusu.value = kayitliAciklama ||
            "Aslan Kırtasiye olarak okul ve ofis ihtiyaçlarınızı karşılıyoruz. Kaliteli ürünlerimizle hayatınızı kolaylaştırıyoruz.";
    }

    // Değişiklikleri kaydet
    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            localStorage.setItem("anasayfaBaslik", baslikKutusu.value);
            localStorage.setItem("anasayfaAciklama", aciklamaKutusu.value);

            sonuc.textContent = "Değişiklikler başarıyla kaydedildi.";
        });
    }

});
window.addEventListener("DOMContentLoaded", function () {
    const baslik = localStorage.getItem("anasayfaBaslik");
    const aciklama = localStorage.getItem("anasayfaAciklama");

    if (baslik) {
        const baslikAlani = document.getElementById("anasayfaBaslik");
        if (baslikAlani) {
            baslikAlani.textContent = baslik;
        }
    }

    if (aciklama) {
        const aciklamaAlani = document.getElementById("anasayfaAciklama");
        if (aciklamaAlani) {
            aciklamaAlani.textContent = aciklama;
        }
    }
});