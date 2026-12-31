let box = document.getElementById("box");
let button = document.getElementById("circle");
let reset = document.getElementById("reset");
let rectangle = document.getElementById("rectangle");
button.addEventListener("click", () => {
  box.classList.add("container");
});
reset.addEventListener("click", () => {
  box.classList.remove("container");
  box.classList.remove("rectangle");
});
rectangle.addEventListener("click", () => {
  box.classList.add("rectangle");
});
