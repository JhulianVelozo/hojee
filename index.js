const today = new Date();
const weekDay = today.getDay();

console.log(weekDay);

const gif = document.getElementById("gif");

const gifs = [
    "videos/Domingo.mp4",
    "videos/Segunda.mp4",
    "videos/Terça.mp4",
    "videos/Quarta.mp4",
    "videos/Quinta.mp4",
    "videos/Sexta.mp4",
    "videos/Sábado.mp4"
];

const botao = document.getElementById("botaum");

botao.onclick = () => {
    gif.src = gifs[weekDay];
    gif.load();
    gif.play();
};