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
const angleImages = document.getElementById("angleImages");

corresponding.addEventListener("click", () => {
  angleImages.src = "assets/corresponding.png";
});

altInterior.addEventListener("click", () => {
  angleImages.src = "assets/alternate-interior.png";
});

altExterior.addEventListener("click", () => {
  angleImages.src = "assets/alternate-exterior.png";
});

vertical.addEventListener("click", () => {
  angleImages.src = "assets/vertical.png";
});

/* Method Exhibit */

const dragSlider = document.getElementById("dragSlider");
const dragRay = document.getElementById("ray-drag");
const sliderActivity = document.getElementById("sliderActivity");

dragSlider.addEventListener("input", () => {
  dragRay.style.transform = `translateY(${dragSlider.value}px)`;

  if (dragSlider.value >= 190) {
    sliderActivity.textContent = "You got it!";
    sliderActivity.style.color = "green";
  }
});

/* Your Turn Exhibit */

const solutionB = document.getElementById("solutionB");
const solutionImage = document.getElementById("solutionImage");

solutionB.addEventListener("click", () => {
  solutionImage.src = "assets/solution.png";
  solutionImage.style.width = 300 + "px";
  solutionImage.style.height = 300 + "px";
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
