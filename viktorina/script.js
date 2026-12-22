let questions = [];

let cur = 0

async function loadData() {
    let data = await fetch("data.json");
    let json = await data.json();

    questions = json.questions;
	
	document.querySelector(".question").textContent = questions[cur].text
}

loadData();

document.addEventListener("keydown", (event) => {
    if (event.key === "1") {
        document.querySelector(".1").textContent = questions[cur]["1"];
    }
    if (event.key === "2") {
        document.querySelector(".2").textContent = questions[cur]["2"];
    }
    if (event.key === "3") {
        document.querySelector(".3").textContent = questions[cur]["3"];
    }
    if (event.key === "4") {
        document.querySelector(".4").textContent = questions[cur]["4"];
    }
    if (event.key === "5") {
        document.querySelector(".5").textContent = questions[cur]["5"];
    }
    if (event.key === "6") {
        document.querySelector(".6").textContent = questions[cur]["6"];
    }

    if (event.key === "=") {
        cur += 1;
		document.querySelector(".question").textContent = questions[cur].text;
		document.querySelector(".1").textContent = "1";
		document.querySelector(".2").textContent = "2";
		document.querySelector(".3").textContent = "3";
		document.querySelector(".4").textContent = "4";
		document.querySelector(".5").textContent = "5";
		document.querySelector(".6").textContent = "6";
	}
});
