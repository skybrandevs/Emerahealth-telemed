/* -------------------------------- */
/* QUESTIONNAIRE STATE MANAGEMENT   */
/* -------------------------------- */

let currentStep = 1;

/* count steps properly */
const steps = document.querySelectorAll('[data-step]');
const totalSteps = steps.length;

const circle = document.querySelector('.progress-bar');
const progressText = document.getElementById('progressText');

const radius = 24;
const circumference = 2 * Math.PI * radius;

circle.style.strokeDasharray = circumference;
circle.style.strokeDashoffset = circumference;

/* animation guard */
let weightAnimationPlayed = false;


/* -------------------------------- */
/* SHOW STEP                        */
/* -------------------------------- */

function showStep(step){

steps.forEach(s => s.classList.remove('active'));

const current = document.querySelector(`[data-step="${step}"]`);

if(current){
current.classList.add('active');
}

/* update header visibility */

if(typeof handleHeaderVisibility === "function"){
handleHeaderVisibility(current);
}

/* update progress */

updateProgress();

/* scroll to top */

window.scrollTo({
top:0,
behavior:"smooth"
});

/* run weight animation on step 11 */

if(step === 11 && !weightAnimationPlayed){

setTimeout(()=>{
runWeightAnimation();
},300);

weightAnimationPlayed = true;

}

}


/* -------------------------------- */
/* UPDATE PROGRESS RING             */
/* -------------------------------- */

function updateProgress(){

const percent = currentStep / totalSteps;

const offset = circumference - percent * circumference;

circle.style.strokeDashoffset = offset;

if(progressText){
progressText.textContent = `${currentStep}/${totalSteps}`;
}

}


/* -------------------------------- */
/* NEXT STEP                        */
/* -------------------------------- */

function nextStep(){

if(currentStep < totalSteps){

currentStep++;

showStep(currentStep);

}else{

alert("Questionnaire complete!");

}

}


/* -------------------------------- */
/* PREVIOUS STEP                    */
/* -------------------------------- */

function prevStep(){

if(currentStep > 1){

currentStep--;

showStep(currentStep);

}

}


/* -------------------------------- */
/* INITIALIZE                       */
/* -------------------------------- */

document.addEventListener("DOMContentLoaded", function(){

showStep(currentStep);

});


/* -------------------------------- */
/* WEIGHT GRAPH ANIMATION           */
/* -------------------------------- */

function runWeightAnimation(){

const path = document.getElementById("weightPath");
const dot = document.getElementById("progressDot");
const startWeight = document.getElementById("startWeight");

if(!path || !dot || !startWeight) return;

const pathLength = path.getTotalLength();

/* reset */

path.style.strokeDasharray = pathLength;
path.style.strokeDashoffset = pathLength;


/* draw line animation */

path.animate(
[
{strokeDashoffset:pathLength},
{strokeDashoffset:0}
],
{
duration:2500,
easing:"cubic-bezier(.22,.61,.36,1)",
fill:"forwards"
}
);


/* move dot */

let start;

function moveDot(time){

if(!start) start = time;

let progress = (time-start)/2500;

if(progress > 1) progress = 1;

const point = path.getPointAtLength(pathLength * progress);

dot.setAttribute("cx",point.x);
dot.setAttribute("cy",point.y);

if(progress < 1){

requestAnimationFrame(moveDot);

}else{

showGoal();

}

}

requestAnimationFrame(moveDot);


/* animate weight number */

animateNumber(startWeight,400.999,381,2500);

}


/* -------------------------------- */
/* NUMBER ANIMATION                 */
/* -------------------------------- */

function animateNumber(el,start,end,duration){

let startTime;

function update(time){

if(!startTime) startTime = time;

let progress = (time-startTime)/duration;

if(progress > 1) progress = 1;

let value = start + (end-start)*progress;

el.textContent = value.toFixed(1);

if(progress < 1){

requestAnimationFrame(update);

}

}

requestAnimationFrame(update);

}


/* -------------------------------- */
/* SHOW GOAL CARD                   */
/* -------------------------------- */

function showGoal(){

const card = document.getElementById("goalCard");

if(!card) return;

card.style.opacity = 1;
card.style.transform = "translateY(0)";
card.style.transition = "all .8s cubic-bezier(.22,.61,.36,1)";

}


const surgeryInputs = document.querySelectorAll('input[name="surgery"]');
const surgeryDetails = document.getElementById("surgeryDetails");

surgeryInputs.forEach(input => {

input.addEventListener("change", function(){

if(this.value === "yes"){

surgeryDetails.classList.add("show");

}else{

surgeryDetails.classList.remove("show");

}

});

});




const surgerInputs = document.querySelectorAll('input[name="surger"]');
const surgerDetails = document.getElementById("surgerDetails");

surgerInputs.forEach(input => {

input.addEventListener("change", function(){

if(this.value === "yes"){

surgerDetails.classList.add("show");

}else{

surgerDetails.classList.remove("show");

}

});

});


const xxInputs = document.querySelectorAll('input[name="xx"]');
const xxDetails = document.getElementById("xxDetails");

xxInputs.forEach(input => {

input.addEventListener("change", function(){

if(this.value === "yes"){

xxDetails.classList.add("show");

}else{

xxDetails.classList.remove("show");

}

});

});



const rrInputs = document.querySelectorAll('input[name="rr"]');
const rrDetails = document.getElementById("rrDetails");

rrInputs.forEach(input => {

input.addEventListener("change", function(){

if(this.value === "yes"){

rrDetails.classList.add("show");

}else{

rrDetails.classList.remove("show");

}

});

});


const ooInputs = document.querySelectorAll('input[name="oo"]');
const ooDetails = document.getElementById("ooDetails");

ooInputs.forEach(input => {

input.addEventListener("change", function(){

if(this.value === "yes"){

ooDetails.classList.add("show");

}else{

ooDetails.classList.remove("show");

}

});

});


const plans = document.querySelectorAll(".plan-option");

plans.forEach(plan=>{
plan.addEventListener("click",()=>{

plans.forEach(p=>p.classList.remove("active"));
plan.classList.add("active");

});
});