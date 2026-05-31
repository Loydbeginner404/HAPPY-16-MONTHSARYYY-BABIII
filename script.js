const PASSWORD = "013025";

let heartsStarted = false;

function checkPassword(){

const pass =
document.getElementById("passwordInput").value;

if(pass === PASSWORD){

document.getElementById("lockScreen").style.display="none";

document.getElementById("envelopeScreen").style.display="flex";

spawnHearts();

}else{

document.getElementById("errorText").innerHTML=
"❌ Wrong Password Babiii 🤍";

}

}

function openEnvelope(){

document.getElementById("envelopeScreen").style.display="none";

document.querySelector(".wrapper").style.display="flex";

const music =
document.getElementById("music");

music.play().catch(()=>{});

updateSlide();

}

/* MEMORIES */

const memories = [

{
title:"The Beginning 🤍",
text:"Ito ang isa sa mga unang memories natin na hinding-hindi ko makakalimutan.",
caption:"Memory #1 🤍"
},

{
title:"My Favorite Person 🤍",
text:"Ikaw ang paborito kong tao sa buong mundo at araw araw kitang pipiliin.",
caption:"Memory #2 🤍"
},

{
title:"My Safe Place 🤍",
text:"Sa'yo ko nararamdaman ang tunay na pahinga at kapayapaan.",
caption:"Memory #3 🤍"
},

{
title:"My Happiness 🤍",
text:"Salamat sa lahat ng ngiti, lambing, at saya na binibigay mo.",
caption:"Memory #4 🤍"
},

{
title:"You And Me 🤍",
text:"Kahit anong mangyari, ikaw pa rin ang gusto kong makasama.",
caption:"Memory #5 🤍"
},

{
title:"Forever 🤍",
text:"Ikaw ang gusto kong makasama sa lahat ng susunod na kabanata ng buhay ko.",
caption:"Memory #6 🤍"
},

{
title:"Precious Memory 🤍",
text:"Isa na namang alaala na iingatan ko habang buhay.",
caption:"Memory #7 🤍"
},

{
title:"Happy 16 Months 🤍",
text:"Marami pa tayong monthsary, memories, at pangarap na pagsasaluhan.",
caption:"Memory #8 🤍"
}

];

/* SLIDES */

const slides =
document.querySelectorAll(".slide");

let current = 0;

function updateSlide(){

slides.forEach(slide=>{
slide.classList.remove("active");
});

slides[current].classList.add("active");

document.getElementById("title").innerHTML =
memories[current].title;

document.getElementById("text").innerHTML =
memories[current].text;

document.getElementById("caption").innerHTML =
memories[current].caption;

document.getElementById("counter").innerHTML =
`${current + 1} / ${slides.length}`;

}

function nextSlide(){

current++;

if(current >= slides.length){
current = 0;
}

updateSlide();

}

function prevSlide(){

current--;

if(current < 0){
current = slides.length - 1;
}

updateSlide();

}

/* AUTO SLIDE */

setInterval(()=>{
nextSlide();
},5000);

updateSlide();

/* FINAL MESSAGE */

function showFinal(){

document.getElementById("final").style.display="flex";

const msg =
"Happy 16th Monthsary babiii ko 🤍 Thank you sa lahat ng pagmamahal, pag-intindi, at pag-aalaga mo. Sa loob ng 16 months, napakarami na nating memories na sabay nating binuo. Ikaw ang comfort ko, pahinga ko, at tahanan ko. Sa bawat araw na lumilipas mas lalo kitang minamahal. Sana marami pa tayong monthsary, memories, at pangarap na magkasama nating maabot. I love you so much babiii. Forever ikaw at ikaw lang. 🤍";

let i = 0;

document.getElementById("typewriter").innerHTML = "";

const interval = setInterval(()=>{

document.getElementById("typewriter").innerHTML +=
msg.charAt(i);

i++;

if(i >= msg.length){
clearInterval(interval);
}

},40);

spawnSparkles();

}

function closeFinal(){

document.getElementById("final").style.display="none";

}

/* MUSIC */

function toggleMusic(){

const music =
document.getElementById("music");

if(music.paused){

music.play().catch(()=>{});

}else{

music.pause();

}

}

/* FLOATING HEARTS */

function spawnHearts(){

if(heartsStarted) return;

heartsStarted = true;

setInterval(()=>{

const heart =
document.createElement("div");

heart.className = "heart";

heart.innerHTML = "🤍";

heart.style.left =
Math.random() * 100 + "vw";

heart.style.bottom = "0";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},5000);

},500);

}

/* SPARKLES */

function spawnSparkles(){

for(let i=0;i<40;i++){

const sparkle =
document.createElement("div");

sparkle.innerHTML = "✨";

sparkle.style.position = "fixed";
sparkle.style.left =
Math.random()*100 + "vw";

sparkle.style.top =
Math.random()*100 + "vh";

sparkle.style.fontSize = "22px";

sparkle.style.pointerEvents = "none";

sparkle.style.zIndex = "9999";

document.body.appendChild(sparkle);

setTimeout(()=>{
sparkle.remove();
},3000);

}

}