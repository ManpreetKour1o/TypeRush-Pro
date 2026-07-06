/*====================================================
                TYPERUSH PRO
                SCRIPT PART 1
====================================================*/

/*=========================
ELEMENTS
=========================*/

const startBtn = document.getElementById("startBtn");
const input = document.getElementById("input");
const textDisplay = document.getElementById("textDisplay");

const timer = document.getElementById("timer");
const wpm = document.getElementById("wpm");
const accuracy = document.getElementById("accuracy");
const mistakes = document.getElementById("mistakes");
const combo = document.getElementById("combo");
const score = document.getElementById("score");
const xp = document.getElementById("xp");
const level = document.getElementById("level");

const progressBar = document.getElementById("progressBar");
const progressCircle = document.getElementById("progressCircle");

const comboPopup = document.getElementById("comboPopup");
const achievementPopup = document.getElementById("achievementPopup");

const themeBtn = document.getElementById("themeBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");

/*=========================
GAME DATA
=========================*/

const snippets = [

`const user = {
    name:"Alex",
    age:22
};`,

`function greet(name){
    return "Hello " + name;
}`,

`for(let i=0;i<10;i++){
    console.log(i);
}`,

`fetch("/api/users")
.then(res=>res.json())
.then(data=>console.log(data));`,

`document.querySelector(".btn").addEventListener("click",()=>{
    console.log("Clicked");
});`,

`const nums=[5,3,7,9,1];
nums.sort((a,b)=>a-b);`,

`let total=0;
for(const n of nums){
    total+=n;
}`,

`const random=Math.floor(Math.random()*100);`

];

/*=========================
GAME VARIABLES
=========================*/

let currentText = "";

let started = false;

let timeLeft = 60;

let timerInterval;

let correctChars = 0;

let wrongChars = 0;

let comboCount = 0;

let totalTyped = 0;

let totalScore = 0;

let totalXP = 0;

let currentLevel = 1;

/*=========================
LOAD NEW TEXT
=========================*/

function loadText(){

    currentText =
    snippets[Math.floor(Math.random()*snippets.length)];

    textDisplay.innerHTML="";

    currentText.split("").forEach(char=>{

        const span=document.createElement("span");

        span.innerText=char;

        textDisplay.appendChild(span);

    });

}

/*=========================
START GAME
=========================*/

startBtn.addEventListener("click",()=>{

    if(started) return;

    started=true;

    loadText();

    input.value="";

    input.focus();

    startTimer();

});

/*=========================
TIMER
=========================*/

function startTimer(){

    timerInterval=setInterval(()=>{

        timeLeft--;

        timer.innerText=timeLeft;

        updateCircle();

        if(timeLeft<=0){

            clearInterval(timerInterval);

            gameOver();

        }

    },1000);

}

/*=========================
UPDATE CIRCLE
=========================*/

function updateCircle(){

    const circumference=452;

    const offset=
    circumference-
    (timeLeft/60)*circumference;

    progressCircle.style.strokeDashoffset=offset;

}

/*=========================
MOUSE GLOW
=========================*/

const glow=document.getElementById("cursor-glow");

document.addEventListener("mousemove",(e)=>{

    glow.style.left=e.clientX+"px";

    glow.style.top=e.clientY+"px";

});

/*=========================
THEMES
=========================*/

const themes=[

["#050816","#4F8CFF"],

["#08111f","#22D3EE"],

["#170d24","#8B5CF6"],

["#121212","#22C55E"],

["#180d0d","#F97316"]

];

let themeIndex=0;

themeBtn.onclick=()=>{

themeIndex++;

if(themeIndex>=themes.length)
themeIndex=0;

document.documentElement.style
.setProperty("--bg",themes[themeIndex][0]);

document.documentElement.style
.setProperty("--blue",themes[themeIndex][1]);

}

/*=========================
FULLSCREEN
=========================*/

fullscreenBtn.onclick=()=>{

if(!document.fullscreenElement){

document.documentElement.requestFullscreen();

}
else{

document.exitFullscreen();

}

}

/*=========================
END OF PART 1
=========================*/
/*====================================================
            TYPING ENGINE
            SCRIPT PART 2
====================================================*/

input.addEventListener("input", checkTyping);

function checkTyping(){

    const typed = input.value;

    const spans = textDisplay.querySelectorAll("span");

    correctChars = 0;
    wrongChars = 0;

    let finished = true;

    spans.forEach((span,index)=>{

        const letter = typed[index];

        span.classList.remove(
            "correct",
            "incorrect",
            "current"
        );

        if(letter == null){

            finished = false;

            if(index === typed.length){

                span.classList.add("current");

            }

            return;

        }

        if(letter === span.innerText){

            span.classList.add("correct");

            correctChars++;

        }
        else{

            span.classList.add("incorrect");

            wrongChars++;

            finished = false;

        }

    });

    totalTyped = typed.length;

    updateStats();

    updateProgress();

    if(finished && typed.length === currentText.length){

        nextSnippet();

    }

}

/*=========================
NEXT SNIPPET
=========================*/

function nextSnippet(){

    totalScore += 100;

    totalXP += 25;

    comboCount++;

    showCombo();

    checkLevel();

    score.innerText = totalScore;

    xp.innerText = totalXP;

    input.value="";

    loadText();

}

/*=========================
STATS
=========================*/

function updateStats(){

    mistakes.innerText = wrongChars;

    combo.innerText = comboCount + "x";

    const acc = totalTyped===0
        ?100
        :Math.round((correctChars/totalTyped)*100);

    accuracy.innerText = acc + "%";

    calculateWPM();

}

/*=========================
WPM
=========================*/

function calculateWPM(){

    const elapsed = 60 - timeLeft;

    if(elapsed<=0) return;

    const words = correctChars / 5;

    const speed = Math.round(
        words / elapsed * 60
    );

    wpm.innerText = speed;

}

/*=========================
PROGRESS BAR
=========================*/

function updateProgress(){

    const percent =
        (correctChars/currentText.length)*100;

    progressBar.style.width =
        percent + "%";

}

/*=========================
LEVEL SYSTEM
=========================*/

function checkLevel(){

    const lvl =
        Math.floor(totalXP/100)+1;

    if(lvl>currentLevel){

        currentLevel=lvl;

        level.innerText=currentLevel;

        showAchievement(
            "🎉 Level "+currentLevel+" Reached!"
        );

    }

}

/*=========================
COMBO POPUP
=========================*/

function showCombo(){

    comboPopup.innerText =
        "🔥 Combo x"+comboCount;

    comboPopup.classList.add("show");

    setTimeout(()=>{

        comboPopup.classList.remove("show");

    },1200);

}

/*=========================
ACHIEVEMENT
=========================*/

function showAchievement(text){

    achievementPopup.innerText=text;

    achievementPopup.classList.add("show");

    setTimeout(()=>{

        achievementPopup.classList.remove("show");

    },2500);

}

/*=========================
GAME OVER
=========================*/

function gameOver(){

    input.disabled=true;

    document
        .getElementById("resultModal")
        .classList
        .add("show");

    document.getElementById(
        "finalWpm"
    ).innerText=wpm.innerText;

    document.getElementById(
        "finalAccuracy"
    ).innerText=accuracy.innerText;

    document.getElementById(
        "finalScore"
    ).innerText=totalScore;

    document.getElementById(
        "bestCombo"
    ).innerText=comboCount;

}

/*=========================
RESTART
=========================*/

document
.getElementById("restartBtn")
.addEventListener("click",()=>{

    location.reload();

});
/*====================================================
        PREMIUM FEATURES
        SCRIPT PART 3
====================================================*/

/*=========================
LOCAL STORAGE
=========================*/

const BEST_KEY = "typerush_best";

let best = JSON.parse(localStorage.getItem(BEST_KEY)) || {
    score:0,
    wpm:0,
    level:1
};

function saveBest(){

    if(totalScore > best.score)
        best.score = totalScore;

    if(parseInt(wpm.innerText) > best.wpm)
        best.wpm = parseInt(wpm.innerText);

    if(currentLevel > best.level)
        best.level = currentLevel;

    localStorage.setItem(BEST_KEY,JSON.stringify(best));

}

/*=========================
PARTICLES
=========================*/

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

let particles=[];

class Particle{

    constructor(){

        this.x=Math.random()*canvas.width;
        this.y=Math.random()*canvas.height;

        this.r=Math.random()*3+1;

        this.dx=(Math.random()-.5)*0.6;
        this.dy=(Math.random()-.5)*0.6;

    }

    update(){

        this.x+=this.dx;
        this.y+=this.dy;

        if(this.x<0||this.x>canvas.width)
            this.dx*=-1;

        if(this.y<0||this.y>canvas.height)
            this.dy*=-1;

    }

    draw(){

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.r,
            0,
            Math.PI*2
        );

        ctx.fillStyle="rgba(255,255,255,.45)";

        ctx.fill();

    }

}

for(let i=0;i<120;i++){

    particles.push(new Particle());

}

function animateParticles(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach(p=>{

        p.update();

        p.draw();

    });

    requestAnimationFrame(animateParticles);

}

animateParticles();

window.onresize=()=>{

canvas.width=innerWidth;

canvas.height=innerHeight;

}

/*=========================
VIRTUAL KEYBOARD
=========================*/

const keyboard=document.getElementById("keyboard");

const rows=[

"1234567890",

"QWERTYUIOP",

"ASDFGHJKL",

"ZXCVBNM"

];

rows.forEach(row=>{

const div=document.createElement("div");

div.className="key-row";

row.split("").forEach(letter=>{

const key=document.createElement("div");

key.className="key";

key.innerText=letter;

key.dataset.key=letter;

div.appendChild(key);

});

keyboard.appendChild(div);

});

const spaceRow=document.createElement("div");

spaceRow.className="key-row";

spaceRow.innerHTML=
'<div class="key space" data-key=" ">SPACE</div>';

keyboard.appendChild(spaceRow);

/*=========================
KEY HIGHLIGHT
=========================*/

document.addEventListener("keydown",(e)=>{

const key=document.querySelector(
'[data-key="'+e.key.toUpperCase()+'"]'
);

if(key){

key.classList.add("active");

setTimeout(()=>{

key.classList.remove("active");

},150);

}

});

/*=========================
KEYBOARD SOUND
=========================*/

function clickSound(){

const audio=new AudioContext();

const osc=audio.createOscillator();

const gain=audio.createGain();

osc.type="triangle";

osc.frequency.value=520;

gain.gain.value=.02;

osc.connect(gain);

gain.connect(audio.destination);

osc.start();

osc.stop(audio.currentTime+.05);

}

input.addEventListener("keydown",clickSound);

/*=========================
CONFETTI
=========================*/

function celebrate(){

for(let i=0;i<60;i++){

const c=document.createElement("div");

c.style.position="fixed";

c.style.left=Math.random()*100+"vw";

c.style.top="-20px";

c.style.width="8px";

c.style.height="8px";

c.style.background=
`hsl(${Math.random()*360},100%,60%)`;

c.style.borderRadius="50%";

c.style.zIndex="99999";

c.style.transition="3s linear";

document.body.appendChild(c);

requestAnimationFrame(()=>{

c.style.transform=
`translateY(110vh)
 rotate(${Math.random()*720}deg)`;

});

setTimeout(()=>{

c.remove();

},3000);

}

}

/*=========================
UPDATE GAME OVER
=========================*/

const oldGameOver=gameOver;

gameOver=function(){

saveBest();

celebrate();

oldGameOver();

}

/*=========================
WELCOME
=========================*/

setTimeout(()=>{

showAchievement(
"🚀 Welcome to TypeRush Pro"
);

},1000);

/*=========================
END
=========================*/

console.log(
"%cTypeRush Pro Loaded",
"color:#4F8CFF;font-size:20px;font-weight:bold;"
);
/*====================================================
            SCRIPT PART 4
        PREMIUM FEATURES
====================================================*/

/*=========================
THEME SAVE
=========================*/

let savedTheme = localStorage.getItem("themeIndex");

if(savedTheme!=null){

    themeIndex=parseInt(savedTheme);

    document.documentElement.style
    .setProperty("--bg",themes[themeIndex][0]);

    document.documentElement.style
    .setProperty("--blue",themes[themeIndex][1]);

}

themeBtn.addEventListener("click",()=>{

    localStorage.setItem(
        "themeIndex",
        themeIndex
    );

});

/*=========================
BEST SCORE PANEL
=========================*/

const statsPanel=document.querySelector(".live-stats");

const bestCard=document.createElement("div");

bestCard.innerHTML=`
Best Score
<strong id="bestScore">
${best.score}
</strong>
`;

statsPanel.appendChild(bestCard);

const bestWpmCard=document.createElement("div");

bestWpmCard.innerHTML=`
Best WPM
<strong id="bestWpm">
${best.wpm}
</strong>
`;

statsPanel.appendChild(bestWpmCard);

/*=========================
STREAK
=========================*/

let streak=
parseInt(localStorage.getItem("streak"))||0;

let today=
new Date().toDateString();

let lastPlay=
localStorage.getItem("lastPlay");

if(lastPlay!==today){

    streak++;

    localStorage.setItem("streak",streak);

    localStorage.setItem("lastPlay",today);

}

const streakCard=document.createElement("div");

streakCard.innerHTML=`
Daily Streak
<strong>${streak} 🔥</strong>
`;

statsPanel.appendChild(streakCard);

/*=========================
ANIMATED COUNTERS
=========================*/

function animateNumber(el,end){

    let start=0;

    const step=Math.ceil(end/40);

    const timer=setInterval(()=>{

        start+=step;

        if(start>=end){

            start=end;

            clearInterval(timer);

        }

        el.innerText=start;

    },15);

}

/*=========================
UPDATE SCORE
=========================*/

const originalNext=nextSnippet;

nextSnippet=function(){

    originalNext();

    animateNumber(score,totalScore);

    animateNumber(xp,totalXP);

}

/*=========================
FPS COUNTER
=========================*/

const fps=document.createElement("div");

fps.style.position="fixed";

fps.style.bottom="20px";

fps.style.right="20px";

fps.style.padding="8px 15px";

fps.style.borderRadius="12px";

fps.style.background="rgba(0,0,0,.4)";

fps.style.fontSize="13px";

fps.style.backdropFilter="blur(15px)";

document.body.appendChild(fps);

let frame=0;

let last=performance.now();

function fpsLoop(){

    frame++;

    const now=performance.now();

    if(now-last>=1000){

        fps.innerText=

        "FPS : "+frame;

        frame=0;

        last=now;

    }

    requestAnimationFrame(fpsLoop);

}

fpsLoop();

/*=========================
SHORTCUTS
=========================*/

document.addEventListener("keydown",(e)=>{

    if(e.ctrlKey && e.key==="r"){

        e.preventDefault();

        location.reload();

    }

    if(e.key==="Escape"){

        document.exitFullscreen();

    }

});

/*=========================
AUTO SAVE
=========================*/

setInterval(()=>{

    saveBest();

},5000);

/*=========================
RANDOM QUOTES
=========================*/

const tips=[

"Practice daily 🚀",

"Accuracy is better than speed.",

"Developers type with confidence.",

"Consistency beats intensity.",

"Master Code. Master Speed."

];

setInterval(()=>{

    const random=

    tips[Math.floor(Math.random()*tips.length)];

    console.log(random);

},15000);

/*=========================
LOADING ANIMATION
=========================*/

window.addEventListener("load",()=>{

    document.body.classList.add("fade-in");

});

/*=========================
WELCOME MESSAGE
=========================*/

setTimeout(()=>{

showAchievement(
"⭐ Daily Challenge Ready!"
);

},4000);

/*=========================
END PART 4
=========================*/

console.log(
"%cPremium Features Loaded",
"color:#22C55E;font-size:18px;font-weight:bold;"
);
/*====================================================
            SCRIPT PART 5
      FINAL PREMIUM FEATURES
====================================================*/

/*=========================
PAUSE / RESUME
=========================*/

let paused = false;

document.addEventListener("keydown", (e) => {

    if (e.code === "Space" && started) {

        e.preventDefault();

        paused = !paused;

        if (paused) {

            clearInterval(timerInterval);

            input.disabled = true;

            showAchievement("⏸ Game Paused");

        } else {

            input.disabled = false;

            input.focus();

            startTimer();

            showAchievement("▶ Game Resumed");

        }

    }

});

/*=========================
AUTO DARK MODE
=========================*/

const hour = new Date().getHours();

if(hour>=6 && hour<=18){

    document.body.style.filter="brightness(1)";

}else{

    document.body.style.filter="brightness(.95)";

}

/*=========================
PRINT CERTIFICATE
=========================*/

function printCertificate(){

    const win = window.open();

    win.document.write(`

        <html>

        <head>

        <title>Certificate</title>

        <style>

        body{

            font-family:Poppins;

            text-align:center;

            padding:80px;

            background:#111827;

            color:white;

        }

        h1{

            font-size:55px;

        }

        h2{

            color:#4F8CFF;

        }

        </style>

        </head>

        <body>

        <h1>🏆 Certificate</h1>

        <h2>TypeRush Pro</h2>

        <p>Congratulations!</p>

        <h3>Score : ${totalScore}</h3>

        <h3>WPM : ${wpm.innerText}</h3>

        <h3>Accuracy : ${accuracy.innerText}</h3>

        <h3>Level : ${currentLevel}</h3>

        </body>

        </html>

    `);

    win.print();

}

/*=========================
CERTIFICATE BUTTON
=========================*/

const certBtn=document.createElement("button");

certBtn.innerText="Download Certificate";

certBtn.style.marginTop="20px";

certBtn.onclick=printCertificate;

document.querySelector(".result-card")
.appendChild(certBtn);

/*=========================
PERFORMANCE GRAPH
=========================*/

const graph=document.createElement("canvas");

graph.width=500;

graph.height=180;

graph.style.marginTop="30px";

graph.style.background="rgba(255,255,255,.05)";

graph.style.borderRadius="16px";

document.querySelector(".result-card")
.appendChild(graph);

const gctx=graph.getContext("2d");

let history=[];

setInterval(()=>{

    history.push(parseInt(wpm.innerText));

    if(history.length>50){

        history.shift();

    }

},1000);

function drawGraph(){

    gctx.clearRect(0,0,500,180);

    gctx.strokeStyle="#4F8CFF";

    gctx.lineWidth=3;

    gctx.beginPath();

    history.forEach((v,i)=>{

        const x=i*10;

        const y=170-v;

        if(i==0){

            gctx.moveTo(x,y);

        }else{

            gctx.lineTo(x,y);

        }

    });

    gctx.stroke();

    requestAnimationFrame(drawGraph);

}

drawGraph();

/*=========================
BACKGROUND PARALLAX
=========================*/

document.addEventListener("mousemove",(e)=>{

    document.querySelectorAll(".blob")
    .forEach((blob,index)=>{

        const x=(e.clientX/window.innerWidth)*20;

        const y=(e.clientY/window.innerHeight)*20;

        blob.style.transform=
        `translate(${x*(index+1)}px,
        ${y*(index+1)}px)`;

    });

});

/*=========================
AUTO FOCUS
=========================*/

window.addEventListener("click",()=>{

    if(started){

        input.focus();

    }

});

/*=========================
WELCOME SCREEN
=========================*/

window.addEventListener("load",()=>{

    setTimeout(()=>{

        showAchievement(
            "🚀 Ready to break your record?"
        );

    },1500);

});

/*=========================
SECRET KONAMI EASTER EGG
=========================*/

const secret=[];

const code=[
"ArrowUp",
"ArrowUp",
"ArrowDown",
"ArrowDown",
"ArrowLeft",
"ArrowRight",
"ArrowLeft",
"ArrowRight",
"b",
"a"
];

document.addEventListener("keydown",(e)=>{

    secret.push(e.key);

    secret.splice(-code.length-1,
    secret.length-code.length);

    if(JSON.stringify(secret)
    ===JSON.stringify(code)){

        celebrate();

        showAchievement(
        "🎉 Secret Mode Unlocked!");

    }

});

/*=========================
END MESSAGE
=========================*/

console.log(
"%c🚀 TypeRush Pro Loaded Successfully!",
"font-size:24px;color:#4F8CFF;font-weight:bold;"
);

console.log(
"%cDesigned with HTML, CSS & JavaScript",
"font-size:16px;color:#22C55E;"
);
