const bohlam = document.getElementById('bohlam');
const tombolOn = document.getElementById('tombol-on');
const tombolOff = document.getElementById('tombol-off');

function nyalakanLampu() {
    bohlam.classList.add('nyala');
    console.log("Lampu dinyalakan.");
}

function matikanLampu() {
    bohlam.classList.remove('nyala');
    console.log("Lampu dimatikan.");
}

tombolOn.addEventListener('click', nyalakanLampu);
tombolOff.addEventListener('click', matikanLampu);