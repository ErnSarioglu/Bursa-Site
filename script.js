// TEMA DEĞİŞTİRME SİSTEMİ

const themeToggle = document.getElementById("themeToggle");

// Daha önce seçilen temayı hatırla
const kayitliTema = localStorage.getItem("tema");

if (kayitliTema === "dark") {
    document.body.classList.add("dark");
}

// Butonun simgesini güncelle
function temaSimgesiniGuncelle() {
    if (themeToggle) {
        themeToggle.textContent =
            document.body.classList.contains("dark") ? "☀️" : "🌙";
    }
}

temaSimgesiniGuncelle();

// Butona basıldığında temayı değiştir
if (themeToggle) {
    themeToggle.addEventListener("click", function() {
        document.body.classList.toggle("dark");

        const yeniTema =
            document.body.classList.contains("dark") ? "dark" : "light";

        localStorage.setItem("tema", yeniTema);

        temaSimgesiniGuncelle();
    });
}


// TEŞEKKÜR MESAJI SİSTEMİ

const geziFormu = document.querySelector("#iletisim form");
const tesekkurMesaji = document.getElementById("tesekkurMesaji");

if (geziFormu && tesekkurMesaji) {
    geziFormu.addEventListener("submit", function(event) {
        event.preventDefault();

        tesekkurMesaji.hidden = false;

        geziFormu.reset();

        tesekkurMesaji.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}