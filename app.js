let gameSequence = [];
let userSequence = [];

let btns = ["red", "green", "purple", "yellow"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function() {
    if(!started){
        console.log("Game Started");
        started = true;
        levelUp();
    }
})

function btnFlash(btn) {
    btn.classList.add("flash")
    setTimeout(function() {
        btn.classList.remove("flash");
    },200);

}

function userFlash(btn) {
    btn.classList.add("userFlash")
    setTimeout(function() {
        btn.classList.remove("userFlash");
    },200);
}

function levelUp() {
    userSequence = [];
    level++;
    h2.innerText = `Level ${level}`;
    let randomBtn = Math.floor(Math.random() * 3);
    let ranColor = btns[randomBtn];
    let randBtn = document.querySelector(`.${ranColor}`);
    gameSequence.push(ranColor);
    console.log(gameSequence);

    btnFlash(randBtn);
}

function checkAnswer(idx){
    if(userSequence[idx] === gameSequence[idx]){
        if(userSequence.length == gameSequence.length){
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game Over! Your score is ${level}. Press any key to restart.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        resetGame();
    }
}

function pressBtn() {
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSequence.push(userColor);

    checkAnswer(userSequence.length - 1);
}

let buttons = document.querySelectorAll(".btn");
for(let btn of buttons){
    btn.addEventListener("click", pressBtn);
}

function resetGame(){
    started = false;
    gameSequence = [];
    userSequence = [];
    level = 0;
}