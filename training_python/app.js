// Простой набор уроков — потом OpenCode сможет расширить его
const lessons = [
    {
        title: "Введение в Python",
        desc: "Что такое Python, зачем он нужен и как работает.",
        tag: "Начало"
    },
    {
        title: "Переменные и типы данных",
        desc: "Числа, строки, списки — базовые строительные блоки.",
        tag: "Основы"
    },
    {
        title: "Условия и циклы",
        desc: "if, else, for, while — управляем ходом программы.",
        tag: "Логика"
    },
    {
        title: "Функции",
        desc: "Как писать переиспользуемый код с помощью def.",
        tag: "Функции"
    },
    {
        title: "Списки и словари",
        desc: "Хранение и обработка коллекций данных.",
        tag: "Структуры"
    },
    {
        title: "Работа с файлами",
        desc: "Чтение и запись файлов через open().",
        tag: "Продвинутое"
    }
];

// Отрисовка карточек уроков
const lessonsList = document.getElementById("lessonsList");

lessons.forEach((lesson) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
        <div class="card__title">${lesson.title}</div>
        <p class="card__desc">${lesson.desc}</p>
        <span class="card__tag">${lesson.tag}</span>
    `;
    lessonsList.appendChild(card);
});

// Кнопка "Начать обучение" + счётчик нажатий
const startBtn = document.getElementById("startBtn");
const counter = document.getElementById("counter");
let clicks = 0;

startBtn.addEventListener("click", () => {
    clicks += 1;
    counter.textContent = `Кнопка нажата ${clicks} раз(а). Уроки ниже 👇`;
    document.getElementById("lessons").scrollIntoView({ behavior: "smooth" });
});

// Данные квиза: correct — индекс правильного варианта
const quiz = [
    {
        question: "Какой тип у значения 3.14?",
        options: ["int", "float", "str", "bool"],
        correct: 1
    },
    {
        question: "Как объявить функцию?",
        options: ["function f()", "def f():", "fun f():", "fn f()"],
        correct: 1
    },
    {
        question: "Что выведет len([1, 2, 3])?",
        options: ["2", "3", "6", "Ошибка"],
        correct: 1
    },
    {
        question: "Какой цикл используется для перебора списка?",
        options: ["for", "repeat", "loop", "while only"],
        correct: 0
    }
];

// Отрисовка вопросов квиза
const quizForm = document.getElementById("quizForm");
const quizResult = document.getElementById("quizResult");

quiz.forEach((item, i) => {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "quiz__question";
    fieldset.innerHTML = `<legend class="quiz__legend">${i + 1}. ${item.question}</legend>`;
    item.options.forEach((option, j) => {
        const label = document.createElement("label");
        label.className = "quiz__option";
        label.innerHTML = `<input type="radio" name="q${i}" value="${j}"> ${option}`;
        fieldset.appendChild(label);
    });
    quizForm.appendChild(fieldset);
});

// Проверка ответов
quizForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let score = 0;
    quiz.forEach((item, i) => {
        const checked = quizForm.querySelector(`input[name="q${i}"]:checked`);
        if (checked && Number(checked.value) === item.correct) score += 1;
    });
    quizResult.textContent = `Правильно ${score} из ${quiz.length}.`;
    quizResult.classList.toggle("is-correct", score === quiz.length);
    quizResult.classList.toggle("is-wrong", score !== quiz.length);
});
