
function cariBerita() {
  const input = document.getElementById("searchInput");
  const kataKunci = input.value.toLowerCase().trim();

  const berita = document.querySelectorAll(".news-card");

  berita.forEach(function(item) {
    const judul = item.querySelector("h3").textContent.toLowerCase();
    const kategori = item.querySelector("small").textContent.toLowerCase();

    if (
      judul.includes(kataKunci) ||
      kategori.includes(kataKunci)
    ) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

// Pencarian menggunakan tombol ENTER
document.addEventListener("DOMContentLoaded", function() {
  const input = document.getElementById("searchInput");

  if (input) {
    input.addEventListener("keyup", function(event) {
      if (event.key === "Enter") {
        cariBerita();
      }
    });
  }
});
