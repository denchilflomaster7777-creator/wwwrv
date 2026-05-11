document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const btn = document.getElementById("theme-toggle");

    const saved = localStorage.getItem("theme");

    if (saved === "light") {
        body.classList.add("light-theme");
    }

    // перевірка, щоб не було помилки якщо кнопки нема
    if (btn) {
        btn.addEventListener("click", () => {
            body.classList.toggle("light-theme");

            if (body.classList.contains("light-theme")) {
                localStorage.setItem("theme", "light");
            } else {
                localStorage.setItem("theme", "dark");
            }
        });
    }
});

let clicks = 0;

// чекаємо поки DOM завантажиться
document.addEventListener("DOMContentLoaded", () => {
    const clickBtn = document.getElementById("clickBtn");
    const count = document.getElementById("count");

    // перевірка на існування елементів
    if (clickBtn && count) {
        clickBtn.onclick = function () {
            gtag('event', 'click_btn' );
            clicks++;
            count.innerText = "Кликов: " + clicks;

            if (clicks === 100) {
                alert("Поздравляем! Вы достигли 100 кликов!");
            } else if (clicks === 200) {
                alert("Ух ты! 200 кликов! Ви просто молодець!");
            } else if (clicks === 500) {
                alert("Вау! 500 кликов! Вы просто не остановимы!");
            }
        };
    }
});