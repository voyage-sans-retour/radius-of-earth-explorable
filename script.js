/* Circumfrence Exhibit */

const CCircle = document.getElementById("CCircle");
const radiusLabel = document.getElementById("radiusLabel");
const CLabel = document.getElementById("CLabel");
const CSlider = document.getElementById("CSlider");

CSlider.addEventListener("input", () => {
  let radius = CSlider.value;
  CCircle.style.width = radius * 2 * 10 + "px";
  CCircle.style.height = radius * 2 * 10 + "px";
  radiusLabel.textContent = radius;
  CLabel.textContent = Math.round(radius * 2 * Math.PI);
});

/* Parallel Lines Exhibit */
const corresponding = document.getElementById("corresponding");
const altInterior = document.getElementById("altInterior");
const altExterior = document.getElementById("altExterior");
const vertical = document.getElementById("vertical");

corresponding.addEventListener("click", () => {
  document.getElementById("angleImages").src = "assets/corresponding.jpg";
});

altInterior.addEventListener("click", () => {
  document.getElementById("angleImages").src = "assets/alternate-interior.jpg";
});

altExterior.addEventListener("click", () => {
  document.getElementById("angleImages").src = "assets/alternate-exterior.jpg";
});

vertical.addEventListener("click", () => {
  document.getElementById("angleImages").src = "assets/vertical.jpg";
});
