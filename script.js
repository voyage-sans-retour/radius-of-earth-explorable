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
const angleDesc = document.getElementById("angleDesc");
const corresponding = document.getElementById("corresponding");
const altInterior = document.getElementById("altInterior");
const altExterior = document.getElementById("altExterior");
const vertical = document.getElementById("vertical");

corresponding.addEventListener("click", () => {
  document.getElementById("angleImages").src = "assets/corresponding.jpg";
  angleDesc.textContent = "";
});

altInterior.addEventListener("click", () => {
  document.getElementById("angleImages").src = "assets/alternate-interior.jpg";
  angleDesc.textContent =
    "Alternate interior angles are on opposite sides of the transversal.";
});

altExterior.addEventListener("click", () => {
  document.getElementById("angleImages").src = "assets/alternate-exterior.jpg";
  angleDesc.textContent =
    "Alternate exterior angles are on opposite sides of the transversal.";
});

vertical.addEventListener("click", () => {
  document.getElementById("angleImages").src = "assets/vertical.jpg";
  angleDesc.textContent =
    "Vertical angles share a vertex and come from 2 intersecting rays.";
});
