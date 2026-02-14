//mendapatakan waktu sekarang (realtime)
document.getElementById("time").innerHTML = new Date();

//mendapatkan sebuah data dari form (nama dsb)
const form = document.getElementById("messageForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    console.log("Form submitted"); // Mencegah form submit default   
    
let nama = document.getElementById("nama").value;
let tglLahir = document.getElementById("tglLahir").value;
let pesan = document.getElementById("pesan").value;

let gender = document.querySelector('input[name="gender"]:checked').value;

document.getElementById("outNama").innerHTML = nama;
document.getElementById("outTgl").innerHTML = tglLahir;
document.getElementById("outGender").innerHTML = gender;
document.getElementById("outPesan").innerHTML = pesan;
});