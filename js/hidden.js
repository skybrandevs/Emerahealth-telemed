/* -------------------------------- */
/* HEADER / BACKGROUND VISIBILITY   */
/* -------------------------------- */

function handleHeaderVisibility(currentStepElement){

const header = document.getElementById('questionHeader');

if(!currentStepElement) return;

if(currentStepElement.classList.contains('info-step')){

header.style.display = "none";
document.body.style.background = "none";

}else{

header.style.display = "block";
document.body.style.background = "#ffffff";

}

}