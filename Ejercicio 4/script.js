const imagenGrande = document.getElementById("imagenGrande");
const miniaturas = document.querySelectorAll(".mini");
miniaturas.forEach(mini => {
  mini.addEventListener("click", () => {
    imagenGrande.src = mini.src;
  });
});
