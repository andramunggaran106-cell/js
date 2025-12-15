let myName = "Alviandra Danang Munggaran";
const myAge = 17;

console.log(myName);
console.log(myAge);

document.getElementById("nama-saya").innerHTML = "Halo, nama saya" + myName;

document.getElementById("info-diri").innerHTML =
  "Saya berusia " + myAge + " tahun dan suka bermain bola.";

function showAlert() {
  alert("Anda telah mengklik tombol!");
}
