document.getElementById("startBtn").onclick = function () {
  let score = 0;

  let sleep = Number(prompt("How many hours do you sleep per day?"));
  let music = prompt("Do you enjoy music? (yes/no)");
  let tired = prompt("Do you get tired? (yes/no)");
  let math = Number(prompt("What is 2 + 2 ?"));

  if (sleep >= 4) score++;

  if (music.toLowerCase() === "yes") score++;

  if (tired.toLowerCase() === "yes") score++;

  if (math === 4) score++;

  let resultText = "";
  let resultDiv = document.getElementById("result");

  if (score >= 3) {
    resultText = "You are definitely human!";
  } else if (score >= 1) {
    resultText = "Half human, half robot!";
  } else {
    resultText = "Robot detected!";
  }

  resultDiv.textContent = resultText;

  console.log("Final score:", score);
};
