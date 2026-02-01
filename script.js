let yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("loveMessage");
const container = document.querySelector(".container");

yesBtn.addEventListener("click", () => {
    container.innerHTML = `
        <h1>💖 I Knew It 😍</h1>
        <p>You are my forever Valentine 💑</p>
        <p>I love you more than words can say ❤️</p>

        <img 
            src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExeWtqdnNvYnZxbW80am5rcGRhMzludDRqbGQ5M3NjaWQ4Mjdvc2Z1cSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/1wuB5IKIsD2mbCYlmV/giphy.gif" 
            alt="Love Gif"
            class="love-gif"
        >
    `;
});



noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

/* Floating Hearts */
const heartsContainer = document.querySelector(".hearts");

setInterval(() => {
    const heart = document.createElement("span");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 2) + "s";
    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}, 300);
