const btnMenu = document.getElementById("btnMenu");
const menu = document.getElementById("menu");
const dropdown = document.getElementById("dropdown");
btnMenu.addEventListener("click", () => {
  menu.style.display = "block";
});
document.addEventListener("click", (event) => {
  if (!dropdown.contains(event.target)) {
    menu.style.display = "none";
  }
});

