const colors = ["#005510", "red", "#ff00dd", "#d9f125", "cyan", "#0036a2", "#1c5832"];

const btn = document.getElementById("btn");
const notWorking = document.getElementById("does__not__work")
const color = document.querySelector(".color");

btn.addEventListener("click", function () {
  const randomNumber = getRandomNumber();
  document.body.style.backgroundColor = colors[randomNumber];
  color.textContent = colors[randomNumber];
});

function getRandomNumber() {
  return Math.floor(Math.random() * colors.length);
}

notWorking.addEventListener("click", function(){
    alert(
        `Sorry mate. Doesn't work yet. Will fix soon.`
    )
})