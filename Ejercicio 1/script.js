const btn = document.getElementById("btnColor");
btn.addEventListener("click", () => {
  const color = "#" + Math.random().toString(16).slice(2, 8);
  document.body.style.backgroundColor = color;
});
