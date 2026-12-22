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
	if (["1", "2", "3", "4", "5", "6"].includes(event.key)) {
		let num = event.key;
		console.log("Pressed:", event.key);
		document.querySelector("." + num).textContent =
			questions[cur][num];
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
	
	if (event.key === "-") {
        cur += -1;
		document.querySelector(".question").textContent = questions[cur].text;
		document.querySelector(".1").textContent = "1";
		document.querySelector(".2").textContent = "2";
		document.querySelector(".3").textContent = "3";
		document.querySelector(".4").textContent = "4";
		document.querySelector(".5").textContent = "5";
		document.querySelector(".6").textContent = "6";
	}
});
