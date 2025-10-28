const ustler = ["images/ust1.png", "images/ust2.png", "images/ust3.png","images/ust4.png","images/ust5.png"];
const altlar = ["images/alt1.png", "images/alt2.png", "images/alt3.png","images/alt4.png","images/alt5.png"];
const ayakkabilar = ["images/ay1.png", "images/ay2.png", "images/ay3.png","images/ay4.png","images/ay5.png"];

const salRenkleri = [
    "#8B0000", "#A0522D", "#2F4F4F", "#8B008B",
    "#4B0082", "#556B2F", "#808000", "#B8860B",
    "#800000", "#1A237E", "#4E342E", "#7B1FA2"
];

function randomSec(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function kombinYap() {
    document.getElementById("ustImg").src = randomSec(ustler);
    document.getElementById("altImg").src = randomSec(altlar);
    document.getElementById("ayakkabiImg").src = randomSec(ayakkabilar);

    document.getElementById("salColor").style.background = randomSec(salRenkleri);
}
