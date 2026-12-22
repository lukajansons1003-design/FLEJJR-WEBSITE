
let questions = [];
let cur = 0;

async function loadData() {
    try {
        const response = await fetch("./data.json");
        const json = await response.json();

        questions = json.questions;

        console.log("Questions loaded:", questions);

        showQuestion();

    } catch (error) {
        console.error("Loading error:", error);
    }
}

function showQuestion() {
    const questionElement = document.querySelector(".question");

    console.log("Question element:", questionElement);

    if (!questionElement) {
        console.error("Cannot find .question in HTML!");
        return;
    }

    if (!questions[cur]) {
        console.error("Question does not exist:", cur);
        return;
    }

    questionElement.textContent = questions[cur].text;

    for (let i = 1; i <= 6; i++) {
        const element = document.querySelector(".answer-" + i);

        if (!element) {
            console.error("Cannot find .answer-" + i);
            continue;
        }

        element.textContent = i;
    }
}

function revealAnswer(num) {
    if (!questions[cur]) return;

    const element = document.querySelector(".answer-" + num);

    if (!element) {
        console.error("Cannot find answer-" + num);
        return;
    }

    element.textContent = questions[cur][num];
}

document.addEventListener("keydown", (event) => {

    if (["1", "2", "3", "4", "5", "6"].includes(event.key)) {
        revealAnswer(event.key);
    }

    if (event.key === "+" || event.key === "=") {
        if (cur < questions.length - 1) {
            cur++;
            showQuestion();
        }
    }

    if (event.key === "-") {
        if (cur > 0) {
            cur--;
            showQuestion();
        }
    }
});

loadData();
