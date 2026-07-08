const stars = document.getElementById("stars");

for(let i=0;i<250;i++){

    const star=document.createElement("div");

    star.classList.add("star");

    const size=Math.random()*3+1;

    star.style.width=size+"px";
    star.style.height=size+"px";

    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";

    star.style.animationDelay=Math.random()*3+"s";

    stars.appendChild(star);

}

const button=document.getElementById("beginBtn");

button.onclick=()=>{

    window.scrollTo({

        top:window.innerHeight,

        behavior:"smooth"

    });

};
const hero = document.querySelector(".hero");

document.addEventListener("mousemove",(e)=>{

    const x=(e.clientX/window.innerWidth-.5)*20;
    const y=(e.clientY/window.innerHeight-.5)*20;

    hero.style.backgroundPosition=`calc(50% + ${x}px) calc(50% + ${y}px)`;

});
const hidden=document.querySelectorAll(".hidden");

const observer=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.3
});

hidden.forEach(el=>observer.observe(el));
const message = `

My Love,

Words cannot explain what I would want to explain. You, Lavender, have become an intrinsic part of my life. From the first day we met, I radiated a different type of energy, a better one. I saw the reflection of my soul in yours, the amplification of my happiness in you. At that exact moment, I wanted to be with you. I didn't just want to wish you a happy ever after, but to be the one to give it to you. A single glance at you, I had already pictured you and I chasing our goals together, building dreams together.

With time I came to realize, it's not just about your stunning pulchritude, or your amazing personality that made me love you. I love you because you are not just the last piece of my puzzle, but the blueprint to it. You are not just any girl, but my corresponding quantum particle in an entanglement, my Ace Queen.

The dry jokes, funny stories, silly conversations, big dreams, small talks, are some of the best parts of my day. I pray we achieve those dreams together.

Tough times may come but may we always ease the burdens for each other. Distance may be long, but may our souls stay connected and closer than ever. I want to be the spark that rekindles your hope, Lavender, the pigment that colors your petals, the mirror that reflects your soul, the particle that completes your quantum pair and the spectrum that lights up your world.

Happy Anniversary.

Here's to every memory we've made, and to the countless beautiful ones still waiting for us.

I love you.

`;

const typedLetter = document.getElementById("typedLetter");

let index = 0;

const letterObserver = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            typeLetter();

            letterObserver.disconnect();

        }

    });

},{threshold:.5});

letterObserver.observe(document.querySelector(".letter"));

function typeLetter(){

    if(index < message.length){

        typedLetter.textContent += message.charAt(index);

        index++;

        setTimeout(typeLetter,35);

    }

}
const anniversary = new Date("2026-06-08T00:00:00");

function updateCounter(){

    const now = new Date();

    const diff = now - anniversary;

    const days = Math.floor(diff / 86400000);

    const hours = Math.floor(diff / 3600000);

    const minutes = Math.floor(diff / 60000);

    const seconds = Math.floor(diff / 1000);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

}

updateCounter();

setInterval(updateCounter,1000);
const seal = document.querySelector(".seal");

const intro = document.getElementById("intro");

const mainContent = document.getElementById("mainContent");

mainContent.style.opacity = "0";

seal.addEventListener("click", () => {

    // Start the music
    music.volume = 0;

    music.play()
        .then(() => {
            fadeMusic();
        })
        .catch(error => {
            console.error("Music failed:", error);
        });

    // Open envelope
    document.querySelector(".envelope-top")
        .style.transform = "rotateX(180deg)";

    document.querySelector(".letter-paper")
        .style.transform = "translateY(-180px)";

    // Fade website in
    setTimeout(() => {

        intro.style.opacity = "0";
        intro.style.transition = "1.5s";

        mainContent.style.opacity = "1";
        mainContent.style.transition = "2s";

    }, 1800);

    // Remove intro
    setTimeout(() => {

        intro.style.display = "none";

    }, 3500);

});
const music = document.getElementById("bgMusic");
function fadeMusic(){

    let volume = 0;

    const fade = setInterval(()=>{

        volume += 0.02;

        if(volume >= 0.35){

            volume = 0.35;

            clearInterval(fade);

        }

        music.volume = volume;

    },200);

}
function fadeOutMusic(){

    const fade = setInterval(()=>{

        if(music.volume > 0.02){

            music.volume -= 0.02;

        }else{

            music.pause();

            clearInterval(fade);

        }

    },200);

}