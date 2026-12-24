
function terbitkanBerita() {
  const judul = document.getElementById("judul").value.trim();
  const kategori = document.getElementById("kategori").value;
  const penulis = document.getElementById("penulis").value.trim();
  const isi = document.getElementById("isi").value.trim();
  const fileFoto = document.getElementById("foto").files[0];

  if (!judul || !penulis || !isi) {
    alert("Judul, penulis, dan isi berita wajib diisi!");
    return;
  }

  if (!fileFoto) {
    alert("Silakan pilih foto berita!");
    return;
  }

  if (!fileFoto.type.startsWith("image/")) {
    alert("File harus berupa gambar!");
    return;
  }

  const pembaca = new FileReader();

  pembaca.onload = function() {
    const berita = {
      judul: judul,
      kategori: kategori,
      penulis: penulis,
      isi: isi,
      tanggal: new Date().toLocaleDateString("id-ID"),
      foto: pembaca.result
    };

    let daftar = JSON.parse(
      localStorage.getItem("beritaLensaPalas") || "[]"
    );

    daftar.unshift(berita);

    try {
      localStorage.setItem(
        "beritaLensaPalas",
        JSON.stringify(daftar)
      );

      alert("Berita dan foto berhasil disimpan!");

      document.getElementById("judul").value = "";
      document.getElementById("penulis").value = "";
      document.getElementById("isi").value = "";
      document.getElementById("foto").value = "";

    } catch (error) {
      alert("Penyimpanan penuh. Foto terlalu besar atau ruang penyimpanan tidak cukup.");
    }
  };

  pembaca.readAsDataURL(fileFoto);
}
