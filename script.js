// =====================================
// ПЕРЕКЛЮЧЕНИЕ СЛАЙДОВ
// =====================================

const pages = document.querySelectorAll(".page");
const prevBtn = document.getElementById("prev-slide");
const nextBtn = document.getElementById("next-slide");
const indicator = document.getElementById("slide-indicator");

let currentPage = 0;

function updatePage() {
pages.forEach(page => page.classList.remove("active"));
pages[currentPage].classList.add("active");


indicator.textContent = `${currentPage + 1} / ${pages.length}`;

// Запускаем печать текста на 8 слайде
if (currentPage === 7 && !typingStarted) {
    typingStarted = true;
    typeText();
}


}

nextBtn.addEventListener("click", () => {
if (currentPage < pages.length - 1) {
currentPage++;
updatePage();
}
});

prevBtn.addEventListener("click", () => {
if (currentPage > 0) {
currentPage--;
updatePage();
}
});

// Стрелки клавиатуры

document.addEventListener("keydown", (e) => {


if (e.key === "ArrowRight") {
    nextBtn.click();
}

if (e.key === "ArrowLeft") {
    prevBtn.click();
}


});

// =====================================
// СЧЁТЧИК ОТНОШЕНИЙ
// =====================================

// ВАЖНО!
// Укажи вашу дату здесь

const startDate = new Date(
2024,
6,
16,
17,
0,
0
);

function updateCounter() {


const now = new Date();

const diff = now - startDate;

const days = Math.floor(
    diff / (1000 * 60 * 60 * 24)
);

const hours = Math.floor(
    (diff / (1000 * 60 * 60)) % 24
);

const minutes = Math.floor(
    (diff / 1000 / 60) % 60
);

const seconds = Math.floor(
    (diff / 1000) % 60
);

document.getElementById("days").textContent =
    days;

document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");


}

updateCounter();
setInterval(updateCounter, 1000);

// =====================================
// ФОТОСЛАЙДЕР
// =====================================

const photos =
document.querySelectorAll(".slide-photo");

const photoPrev =
document.getElementById("photo-prev");

const photoNext =
document.getElementById("photo-next");

let currentPhoto = 0;

function showPhoto(index) {


photos[currentPhoto]
    .classList.remove("active-photo");

currentPhoto =
    (index + photos.length) %
    photos.length;

photos[currentPhoto]
    .classList.add("active-photo");


}

if (photoPrev && photoNext) {


photoPrev.addEventListener(
    "click",
    () => showPhoto(currentPhoto - 1)
);

photoNext.addEventListener(
    "click",
    () => showPhoto(currentPhoto + 1)
);


}

// =====================================
// ТАЙМЛАЙН
// =====================================

const timelineButtons =
document.querySelectorAll(".timeline-btn");

timelineButtons.forEach(button => {


button.addEventListener("click", () => {

    const text =
        button.nextElementSibling;

    if (
        text.style.display === "block"
    ) {
        text.style.display = "none";
    } else {
        text.style.display = "block";
    }

});


});

// =====================================
// КАРТОЧКИ
// =====================================

const flipCards =
document.querySelectorAll(".flip-card");

flipCards.forEach(card => {


card.addEventListener("click", () => {

    card.classList.toggle("flipped");

});


});

// =====================================
// МЕМЫ БЕЗ ПОВТОРОВ
// =====================================

const memes = [


"☕ Помнишь, как ты пролила кофе, а я сделал вид, что всё под контролем?",

"🍟 Великая битва за последнюю картошку фри.",

"🌧️ Как мы бежали под дождём и выглядели как два пингвина.",

"🗺️ Когда мы искали ресторан дольше, чем там ели.",

"😂 Наше секретное кодовое слово всё ещё работает.",

"❤️ Два года терпеть мои шутки — настоящий подвиг."


];

let availableMemes = [...memes];

const memeButton =
document.getElementById("meme-button");

const memeText =
document.getElementById("meme-text");

if (memeButton) {


memeButton.addEventListener(
    "click",
    () => {

        if (
            availableMemes.length === 0
        ) {
            availableMemes = [...memes];
        }

        const randomIndex =
            Math.floor(
                Math.random() *
                availableMemes.length
            );

        memeText.textContent =
            availableMemes[randomIndex];

        availableMemes.splice(
            randomIndex,
            1
        );

    }
);


}

// =====================================
// УРОВЕНЬ СЧАСТЬЯ
// =====================================

const happinessBtn =
document.getElementById(
"happiness-btn"
);

if (happinessBtn) {


happinessBtn.addEventListener(
    "click",
    () => {

        const bar =
            document.getElementById(
                "love-bar"
            );

        const result =
            document.getElementById(
                "happiness-result"
            );

        bar.style.width = "100%";

        setTimeout(() => {

            result.innerHTML =
                "❤️ 1000% ❤️";

        }, 3000);

    }
);


}

// =====================================
// ПЕЧАТАЮЩИЙСЯ ТЕКСТ
// =====================================

const loveText =
`Ты — мой дом, моё вдохновение и моё самое большое счастье.

Спасибо за каждый день рядом.

Спасибо за поддержку.

Спасибо за улыбки.

Спасибо за любовь.

Эти два года стали лучшими в моей жизни ❤️`;

let typingStarted = false;
let typingIndex = 0;

function typeText() {


const element =
    document.getElementById(
        "typing-text"
    );

if (!element) return;

if (
    typingIndex <
    loveText.length
) {

    element.innerHTML +=
        loveText.charAt(
            typingIndex
        );

    typingIndex++;

    setTimeout(
        typeText,
        35
    );
}


}

// =====================================
// НАВСЕГДА
// =====================================

const foreverHeart =
document.getElementById(
"forever-heart"
);

if (foreverHeart) {


foreverHeart.addEventListener(
    "click",
    () => {

        foreverHeart.innerHTML =
            "❤️ ∞ ❤️";

    }
);


}

// =====================================
// ФИНАЛЬНЫЙ ЭКРАН
// =====================================

const loveButton =
document.getElementById(
"love-button"
);

if (loveButton) {


loveButton.addEventListener(
    "click",
    () => {

        document.getElementById(
            "final-message"
        ).innerHTML =

        `
        <h2>
            С годовщиной,
            любимая ❤️
        </h2>

        <p>
            Спасибо за эти
            невероятные
            два года.
        </p>

        <br>

        <p>
            Я люблю тебя
            больше всего
            на свете.
        </p>
        `;

        startHeartRain();

    }
);


}

// =====================================
// ДОЖДЬ ИЗ СЕРДЕЧЕК
// =====================================

function startHeartRain() {


const interval = setInterval(
    () => {

        const heart =
            document.createElement(
                "div"
            );

        heart.classList.add(
            "floating-heart"
        );

        heart.innerHTML = "❤️";

        heart.style.left =
            Math.random() * 100 +
            "vw";

        heart.style.fontSize =
            20 +
            Math.random() * 40 +
            "px";

        document.body.appendChild(
            heart
        );

        setTimeout(
            () => {

                heart.remove();

            },
            5000
        );

    },
    200
);

setTimeout(
    () => {

        clearInterval(
            interval
        );

    },
    10000
);


}

// =====================================
// TOUCH ДЛЯ ТЕЛЕФОНА
// =====================================

let startX = 0;

document.addEventListener(
"touchstart",
(e) => {


    startX =
        e.touches[0].clientX;

}


);

document.addEventListener(
"touchend",
(e) => {


    const endX =
        e.changedTouches[0]
        .clientX;

    const diff =
        startX - endX;

    if (diff > 70) {

        nextBtn.click();

    }

    if (diff < -70) {

        prevBtn.click();

    }

}

);

// =====================================
// СТАРТ
// =====================================

updatePage();
