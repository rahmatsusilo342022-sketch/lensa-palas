
async function terbitkanBerita() {
  const judul = document.getElementById("judul").value.trim();
  const kategori = document.getElementById("kategori").value;
  const penulis = document.getElementById("penulis").value.trim();
  const isi = document.getElementById("isi").value.trim();
  const fileFoto = document.getElementById("foto").files[0];

  if (!judul || !penulis || !isi) {
    alert("Judul, penulis, dan isi berita wajib diisi!");
    return;
  }

  if (!fileFoto || !fileFoto.type.startsWith("image/")) {
    alert("Silakan pilih file foto yang benar!");
    return;
  }

  const tombol = document.querySelector("button");
  if (tombol) tombol.disabled = true;

  try {
    const { data: userData, error: userError } =
      await clientSupabase.auth.getUser();

    if (userError || !userData.user) {
      throw new Error("Silakan login sebagai admin terlebih dahulu.");
    }

    const adminId = "9a7e5b26-cca2-4723-86a8-bbaa137649f3";

    if (userData.user.id !== adminId) {
      throw new Error("Akun ini tidak memiliki izin admin.");
    }

    const namaAman = fileFoto.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const namaFile = Date.now() + "-" + namaAman;

    const { error: uploadError } =
      await clientSupabase.storage
        .from("foto-berita")
        .upload(namaFile, fileFoto);

    if (uploadError) throw uploadError;

    const { data: fotoData } =
      clientSupabase.storage
        .from("foto-berita")
        .getPublicUrl(namaFile);

    const { error: beritaError } =
      await clientSupabase
        .from("berita")
        .insert([{
          judul: judul,
          kategori: kategori,
          penulis: penulis,
          isi: isi,
          foto_url: fotoData.publicUrl,
          diterbitkan: true
        }]);

    if (beritaError) throw beritaError;

    alert("Berita berhasil diterbitkan!");

    document.getElementById("judul").value = "";
    document.getElementById("penulis").value = "";
    document.getElementById("isi").value = "";
    document.getElementById("foto").value = "";

  } catch (error) {
    alert("Gagal menerbitkan berita: " + error.message);
  } finally {
    if (tombol) tombol.disabled = false;
  }
}
