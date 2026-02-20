function checkBudget() {
    let budget = Number(prompt("Enter your budget amount:"));
    let price = Number(prompt("Enter the item price:"));
    let savings = Number(prompt("Enter your savings (optional, enter 0 if none):"));
    let totalMoney = budget + savings;

    let message = "";
    if (totalMoney >= price) {
        message = "You can afford this item!";
        alert("You can afford it!");
    } else {
        message = "You cannot afford this item.";
        alert("You cannot afford it.");
    }
    document.getElementById("result").innerText = message;
    console.log(message);
}