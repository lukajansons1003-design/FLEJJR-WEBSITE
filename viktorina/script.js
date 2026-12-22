let questions = [];
let cur = 0;

async function loadData() {
    try {
        const response = await fetch("./data.json");

        if (!response.ok) {
            throw new Error("Could not load data.json");
        }

        const json = await response.json();

        questions = json.questions;
		console.log(document.querySelector(".question"));
        showQuestion();
    } catch (error) {
        console.error(error);
        document.querySelector(".question").textContent =
            "Error loading questions!";
    }
}

function showQuestion() {
    if (questions.length === 0) return;

    document.querySelector(".question").textContent =
        questions[cur].text;

    for (let i = 1; i <= 6; i++) {
        document.querySelector(".answer-" + i).textContent = i;
    }
}

function revealAnswer(num) {
    if (questions.length === 0) return;

    document.querySelector(".answer-" + num).textContent =
        questions[cur][num];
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
