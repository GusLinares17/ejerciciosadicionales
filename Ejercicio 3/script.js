const btnMenu = document.getElementById("btnMenu");
const menu = document.getElementById("menu");
const contenedor = document.getElementById("contenedor");
btnMenu.addEventListener("click", () => {
  if (menu.style.display === "none" || menu.style.display === "") {
    menu.style.display = "block";
  } else {
    menu.style.display = "none";
  }
});
document.addEventListener("click", (event) => {
  if (!contenedor.contains(event.target) && menu.style.display === "block") {
    menu.style.display = "none";
  }
});
