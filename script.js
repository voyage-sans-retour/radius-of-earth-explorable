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
  document.getElementById("angleImages").src = "assets/corresponding.png";
});

altInterior.addEventListener("click", () => {
  document.getElementById("angleImages").src = "assets/alternate-interior.png";
});

altExterior.addEventListener("click", () => {
  document.getElementById("angleImages").src = "assets/alternate-exterior.png";
});

vertical.addEventListener("click", () => {
  document.getElementById("angleImages").src = "assets/vertical.png";
});

/* Method Exhibit */
const dragSlider = document.getElementById("dragSlider");
const dragRay = document.getElementById("ray-drag");
let rayPos = -70;
let ogVal = 0;

dragSlider.addEventListener("input", () => {
  if ((dragSlider.value += 1)) {
    rayPos += 2;
    document.getElementById("ray-drag").style.top = rayPos + "px";
  } else if ((dragSlider.value -= 1)) {
    rayPos -= 2;
    document.getElementById("ray-drag").style.top = rayPos + "px";
  }

  if ((rayPos = 0)) {
    //find a way to make this stop
  }
});

/* Your Turn Exhibit */
const solutionB = document.getElementById("solutionB");

solutionB.addEventListener("click", () => {
  document.document.getElementById("solutionImage").src = "assets/solution.png";
  document.document.getElementById("solutionImage").style.width = 300 + "px";
  document.document.getElementById("solutionImage").style.height = 300 + "px";
});

const hint1B = document.getElementById("hint1B");
const hint2B = document.getElementById("hint2B");
const hint1T = document.getElementById("hint1T");
const hint2T = document.getElementById("hint2T");

hint1B.addEventListener("click", () => {
  hint1T.textContent = "Use ratios to help you.";
});

hint2B.addEventListener("click", () => {
  hint2T.textContent = "The number of angles in a circle is 360°.";
});
