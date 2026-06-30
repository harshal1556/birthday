const message = `Happy Birthday, Aaishwarya ❤️

Dear Aaishwarya (My Kaju Katli) ❤️

First of all... Happy Birthday! 🎂❤️

Aaj tuzha special day aahe, and honestly, I wanted to make something different... something that would always remind you how special you are.

Kadhi kadhi life madhe kahi lok achanak yetat, pan nighun jatana te fakta memories sodun jat nahit... te aaplya ayushyacha ek beautiful part banun jatat.

Tu majhya life madhla tasach ek beautiful chapter ahes. ❤️

Tujhyashi jhalelya pratyek conversation, pratyek call, pratyek hasan... saglach majhyasathi priceless aahe.

Tujha smile... tula kadachit kadhich kalnar nahi, pan majhyasathi to divasatil saglyat sundar moment asto.

Always keep smiling, because your smile deserves to stay forever. ❤️

May God bless you with endless happiness, success, good health and every dream you've ever wished for.

Happy Birthday My Kaju Katli! 🎂❤️

— Made with lots of love,
Tujha ............. ❤️`;

let i = 0;

function typingEffect() {
    if (i < message.length) {
        document.getElementById("typing").innerHTML += message.charAt(i);
        i++;
        setTimeout(typingEffect, 35);
    }
}

document.getElementById("openBtn").addEventListener("click", () => {
    document.querySelector(".letter").scrollIntoView({
        behavior: "smooth"
    });

    if (i === 0) typingEffect();
});

setInterval(() => {
    const slider = document.querySelector(".slider");

    slider.scrollBy({
        left: 300,
        behavior: "smooth"
    });

    if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 5) {
        slider.scrollTo({
            left: 0,
            behavior: "smooth"
        });
    }
}, 2500);

for (let j = 0; j < 60; j++) {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-20px";
    heart.style.fontSize = (Math.random() * 20 + 15) + "px";
    heart.style.animation = `fall ${Math.random() * 5 + 5}s linear infinite`;

    document.body.appendChild(heart);
}

const style = document.createElement("style");

style.innerHTML = `
@keyframes fall{

0%{
transform:translateY(-20px);
opacity:1;
}

100%{
transform:translateY(110vh);
opacity:0;
}

}
`;

document.head.appendChild(style);