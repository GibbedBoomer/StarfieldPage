let canvas = document.getElementById("myCanvas");
let pencil = canvas.getContext("2d");
let randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

//Music
const audio = document.getElementById('backgroundAudio');
const playButton = document.getElementById('playButton');

playButton.addEventListener('click', () => {
    audio.play();
});

import { Star } from "./stars.js"
let mySpecialStar = new Star(canvas, pencil, randomColor);
let mySpecialStar2 = new Star(canvas, pencil, randomColor);
let mySpecialStar3 = new Star(canvas, pencil, randomColor);
mySpecialStar.draw();


let stars = [
    mySpecialStar, mySpecialStar2, mySpecialStar3
];

let starCount = 100
for (let starsAdded = 0; starsAdded < starCount; starsAdded++) {
    //random color for each star by setting color in star adding loop
    //this method fixed a bug where the stars flashed colors instead of keeping the first assigned color
    let randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    let loopStar = new Star(canvas, pencil, randomColor);
    stars.push(loopStar)
}

function gameLoop(){
    //erase canvas
    pencil.clearRect(0,0, canvas.width, canvas.height)
    //draw background
    pencil.fillStyle = 'black'; // Or '#000000'
    pencil.fillRect(0, 0, canvas.width, canvas.height);
    //move stars
    for (let i = 0; i < stars.length; i++) {
        //loop checks to see if star is out of bounds
        //stars who are recycle to random spot left of canvas to come back on screen
        stars[i].check();
        stars[i].move();
        stars[i].draw();
    }
}

setInterval(gameLoop, 10);