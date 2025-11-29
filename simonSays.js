let gameseq=[];
let userseq=[];

let started=false;
let level=0;

let color=["orange","red","blue","purple"];

let h3=document.querySelector("h3");

document.addEventListener("keypress",function(){
    if (started==false){
        started=true;

    levelUp();
    }
});

function levelUp(){
    userseq=[];
    level++;
    h3.innerText=`Level ${level}`;

     let randInx=Math.floor(Math.random()*4);
     let randcolor=color[randInx];
     let randBtn=document.querySelector(`.${randcolor}`);
     gameseq.push(randcolor);
     btnFlash(randBtn);
};

 function btnFlash(btn){
    let color = btn.getAttribute("id");
    playSound(color);

    btn.classList.add("Flash");
    setTimeout(function(){        
         btn.classList.remove("Flash");
     },250);
 };

 function btnPress(){
    let btn=this;

    let usercolor=btn.getAttribute("id");
    playSound(usercolor); // 🔊 Play sound on click
    btnFlash(btn);  
    userseq.push(usercolor);

    checkAns(userseq.length-1);
 };

 let allBtns=document.querySelectorAll(".btn");
 for(btn of allBtns){
    btn.addEventListener("click",btnPress);
 };

 function checkAns(idx){

    if(userseq[idx]==gameseq[idx]){
        if(userseq.length==gameseq.length){
            setTimeout(levelUp,1000);
        }
    } else{
        h3.innerHTML=`Game Over!!Your Level Was <b>${level}</b> <br> Press Any Key Start Again`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },200);
        reset();
    };
 };

 function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;    
 }

 document.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);
    const username = params.get("user");
    if (username) {
        document.querySelector("h1").innerText = `Welcome, ${username}!`;
    }
});

function checkAns(idx) {
    if (userseq[idx] == gameseq[idx]) {
        if (userseq.length == gameseq.length) {
            if (level >= 10) {
                showOverlayMessage("Hurray!!!");
            } else if (level >= 5) {
                showOverlayMessage("Yes!!!");
            }
            setTimeout(levelUp, 1000);
        }
    } else {
        // Game Over
        h3.innerHTML = `Game Over!! Your Level Was <b>${level}</b> <br> Press Any Key to Start Again`;

        // Save high score
        const username = new URLSearchParams(window.location.search).get("user");
        if (username) {
            let highScore = localStorage.getItem(username);
            if (!highScore || level > parseInt(highScore)) {
                localStorage.setItem(username, level);
            }
        }

        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 200);
        reset();
    }
}

function playSound(color) {
    let audio = new Audio(`sounds/${color}.mp3`);
    audio.play();
}


function showOverlayMessage(message) {
    const overlay = document.createElement("div");
    overlay.className = "message-overlay";
    overlay.innerText = message;
    document.body.appendChild(overlay);

    setTimeout(() => {
        overlay.remove();
    }, 1000); // Show for 1 second
}




// let gameSeq = [];
// let player1Seq = [];
// let player2Seq = [];
// let level = 0;
// let started = false;
// let h3 = document.querySelector("#status");

// const colorMap = {
//     "q": "orange", "w": "red", "a": "blue", "s": "purple",
//     "u": "orange", "i": "red", "j": "blue", "k": "purple"
// };

// document.addEventListener("keydown", (e) => {
//     if (!started) {
//         started = true;
//         levelUp();
//         return;
//     }

//     const key = e.key.toLowerCase();
//     if (!colorMap[key]) return;

//     const color = colorMap[key];
//     const btn = document.querySelector(`.${key}`);
//     flash(btn);

//     if ("qwas".includes(key)) {
//         player1Seq.push(color);
//         checkAnswer("player1", player1Seq);
//     } else {
//         player2Seq.push(color);
//         checkAnswer("player2", player2Seq);
//     }
// });

// function levelUp() {
//     player1Seq = [];
//     player2Seq = [];
//     level++;
//     h3.innerText = `Level ${level}`;

//     const colors = ["orange", "red", "blue", "purple"];
//     const randColor = colors[Math.floor(Math.random() * 4)];
//     gameSeq.push(randColor);

//     flashSequence();
// }

// function flashSequence() {
//     let i = 0;
//     const interval = setInterval(() => {
//         const btns = document.querySelectorAll(`#${gameSeq[i]}`);
//         btns.forEach(btn => flash(btn));
//         i++;
//         if (i >= gameSeq.length) clearInterval(interval);
//     }, 600);
// }

// function flash(btn) {
//     btn.classList.add("Flash");
//     setTimeout(() => btn.classList.remove("Flash"), 250);
// }

// function checkAnswer(player, seq) {
//     for (let i = 0; i < seq.length; i++) {
//         if (seq[i] !== gameSeq[i]) {
//             endGame(player);
//             return;
//         }
//     }

//     if (seq.length === gameSeq.length) {
//         setTimeout(levelUp, 1000);
//     }
// }

// function endGame(loser) {
//     started = false;
//     const winner = loser === "player1" ? "Player 2" : "Player 1";
//     h3.innerHTML = `💀 ${loser} lost! <br> 👑 ${winner} wins! <br> Press Any Key to Restart`;

//     // Reset game state
//     gameSeq = [];
//     player1Seq = [];
//     player2Seq = [];
//     level = 0;
// }
