<form id="iletisimFormu">
  <label for="ad">Adın:</label>
  <input type="text" id="ad" required>

  <label for="mesaj">Mesajın:</label>
  <textarea id="mesaj" required></textarea>

  <button type="submit">Gönder</button>
</form>

<p id="sonuc"></p>

<script>
  document.getElementById("iletisimFormu").addEventListener("submit", function(event) {
    event.preventDefault();

    const ad = document.getElementById("ad").value;
    document.getElementById("sonuc").textContent =
      "Teşekkürler " + ad + ", mesajın alındı!";
  });
</script>
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
});