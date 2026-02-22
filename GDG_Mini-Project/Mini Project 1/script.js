let score = 0;

document.getElementById("checkBtn").onclick = function () {
  let budget = Number(prompt("Enter your budget:"));
  let price = Number(prompt("Enter item price:"));
  let savings = Number(prompt("Enter savings (optional):")) || 0;

  let totalMoney = budget + savings;

  let resultDiv = document.getElementById("result");

  if (totalMoney >= price) {
    score++;
    resultDiv.textContent = "✅ You can afford this! Go for it.";
    resultDiv.style.color = "green";
    alert("You can buy it!");
  } else {
    resultDiv.textContent = "❌ Not enough money. Save a bit more.";
    resultDiv.style.color = "red";
    alert("Better wait.");
  }

  console.log("Score:", score);
};
