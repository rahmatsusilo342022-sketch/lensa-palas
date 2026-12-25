async function terbitkanBerita() {
  const judul = document.getElementById("judul").value.trim();
  const kategori = document.getElementById("kategori").value;
  const penulis = document.getElementById("penulis").value.trim();
  const isi = document.getElementById("isi").value.trim();
  const fileFoto = document.getElementById("foto").files[0];

  if (!judul || !penulis || !isi || !fileFoto) {
    alert("Semua kolom dan foto wajib diisi!");
    return;
  }

  const format = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp"
  };

  const ekstensi = format[fileFoto.type];

  if (!ekstensi) {
    alert("Gunakan foto JPG, PNG, atau WebP.");
    return;
  }

  const tombol = document.querySelector("button");
  if (tombol) tombol.disabled = true;

  try {
    const { data: userData, error: userError } =
      await clientSupabase.auth.getUser();

    const adminId = "9a7e5b26-cca2-4723-86a8-bbaa137649f3";

    if (userError || !userData.user ||
        userData.user.id !== adminId) {
      throw new Error("Login admin tidak valid.");
    }

    const namaFile = Date.now() + "." + ekstensi;

    const { error: uploadError } =
      await clientSupabase.storage
        .from("foto-berita")
        .upload(namaFile, fileFoto, {
          contentType: fileFoto.type,
          cacheControl: "3600",
          upsert: false
        });

    if (uploadError) throw uploadError;

    const { data: fotoData } =
      clientSupabase.storage
        .from("foto-berita")
        .getPublicUrl(namaFile);

    const fotoUrl = fotoData.publicUrl;

    // Periksa apakah foto dapat diakses
    const pemeriksaan = await fetch(fotoUrl, {
      method: "GET",
      cache: "no-store"
    });

    if (!pemeriksaan.ok) {
      throw new Error(
        "Foto sudah diunggah, tetapi gagal diakses. Status: " +
        pemeriksaan.status
      );
    }

    const tipe = pemeriksaan.headers.get("content-type");

    if (!tipe || !tipe.startsWith("image/")) {
      throw new Error(
        "File tersimpan, tetapi tipe yang disajikan bukan gambar: " + tipe
      );
    }

    const { error: beritaError } =
      await clientSupabase
        .from("berita")
        .insert([{
          judul,
          kategori,
          penulis,
          isi,
          foto_url: fotoUrl,
          diterbitkan: true
        }]);

    if (beritaError) throw beritaError;

    alert("Berita berhasil diterbitkan dan foto berhasil diperiksa!");

    document.getElementById("judul").value = "";
    document.getElementById("penulis").value = "";
    document.getElementById("isi").value = "";
    document.getElementById("foto").value = "";

  } catch (error) {
    alert("Gagal: " + error.message);
  } finally {
    if (tombol) tombol.disabled = false;
  }
}
