

const title = document.getElementById("title");
const redBtn = document.getElementById("redBtn");
const blueBtn = document.getElementById("blueBtn");
const greenBtn = document.getElementById("greenBtn");

redBtn.addEventListener("click", function () {
  title.style.color = "red";
});

blueBtn.addEventListener("click", function () {
  title.style.color = "blue";
});

greenBtn.addEventListener("click", function () {
  title.style.color = "green";
});
