function startTest() {

    let score = 0; 
    let sleep = Number(prompt("How many hours do you sleep per day?"));

    if (sleep >= 4) {
        score += 1;
    }
    let music = prompt("Do you enjoy music? (yes/no)").toLowerCase();

    if (music === "yes") {
        score += 1;
    }
    let tired = prompt("Do you get tired? (yes/no)").toLowerCase();

    if (tired === "yes") {
        score += 1;
    }
    let math = Number(prompt("What is 2 + 2 ?"));

    if (math === 4) {
        score += 1;
    }
    let resultText = "";

    if (score >= 3) {
        resultText = "✅ You are definitely human!";
    }
    else if (score >= 1) {
        resultText = "⚠️ Half human, half robot!";
    }
    else {
        resultText = "🤖 Robot detected!";
    }
    document.getElementById("result").innerText = resultText;

    alert(resultText);
    console.log("Score:", score);
}