function getAngka() {
  const a = Number(document.getElementById("angka1").value);
  const b = Number(document.getElementById("angka2").value);

  if (isNaN(a) || isNaN(b)) {
    document.getElementById("hasilKalkulasi").innerHTML = "Input tidak valid.";
    return null;
  }

  return { a, b };
}

function tambah() {
  const angka = getAngka();
  if (!angka) return;
  const hasil = angka.a + angka.b;
  document.getElementById("hasilKalkulasi").innerHTML = "Hasil: " + hasil;
}

function kurang() {
  const angka = getAngka();
  if (!angka) return;
  const hasil = angka.a - angka.b;
  document.getElementById("hasilKalkulasi").innerHTML = "Hasil: " + hasil;
}

function kali() {
  const angka = getAngka();
  if (!angka) return;
  const hasil = angka.a * angka.b;
  document.getElementById("hasilKalkulasi").innerHTML = "Hasil: " + hasil;
}

function bagi() {
  const angka = getAngka();
  if (!angka) return;

  if (angka.b === 0) {
    document.getElementById("hasilKalkulasi").innerHTML =
      "Tidak bisa membagi dengan nol.";
    return;
  }

  const hasil = angka.a / angka.b;
  document.getElementById("hasilKalkulasi").innerHTML = "Hasil: " + hasil;
}
