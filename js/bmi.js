const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");

const bmiText = document.getElementById("bmiText");
const bmiProgress = document.getElementById("bmiProgress");
const medicationQuestion = document.getElementById("medicationQuestion");


function calculateBMI(){

const weight = parseFloat(weightInput.value);
const heightFt = parseFloat(heightInput.value);

if (!weight || !heightFt) {
    bmiText.innerText = "--";
    bmiProgress.style.width = "0%";
    return;
}

/* Convert ft → meters */
const heightMeters = heightFt * 0.3048;

/* WHO BMI formula */
let bmi = weight / (heightMeters * heightMeters);

/* round to 1 decimal */
bmi = Math.round(bmi * 10) / 10;


/* progress bar scale (BMI 0 → 40) */

let percent = (bmi / 40) * 100;
percent = Math.max(0, Math.min(percent, 100));

bmiProgress.style.width = percent + "%";


/* CATEGORY + COLOR + UI LOGIC */

let category = "";
let color = "";

if (bmi < 18.5) {

category = "Underweight";
color = "#34d17a";

/* show medication question */
medicationQuestion.style.display = "block";

}

else if (bmi < 25) {

category = "Normal Weight";
color = "#49F78F";

/* show medication question */
medicationQuestion.style.display = "block";

}

else if (bmi < 30) {

category = "Overweight";
color = "#f4e400";

/* hide medication question */
medicationQuestion.style.display = "none";

}

else {

category = "Obese";
color = "#ff006f";

/* hide medication question */
medicationQuestion.style.display = "none";

}

/* update UI */

bmiText.innerText = `${bmi} - ${category}`;
bmiProgress.style.background = color;

}


/* event listeners */

weightInput.addEventListener("input", calculateBMI);
heightInput.addEventListener("input", calculateBMI);



