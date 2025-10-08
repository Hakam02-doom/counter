const counter1 = document.querySelector('.counter');
const decre = document.getElementById('decrease');
const reset = document.getElementById('reset');
const increase = document.getElementById('increase');
const body = document.body;

let interval1 = 0;

body.style.transition = "background-color 0.8s ease";

decre.addEventListener('click', () => {
    interval1--;
    counter1.innerHTML = interval1;
    body.style.backgroundColor = "#ff4d4d";
});

increase.addEventListener('click', () => {
    interval1++;
    counter1.innerHTML = interval1;
    body.style.backgroundColor = "#4dff88";
});

reset.addEventListener('click', () => {
    interval1 = 0;
    counter1.innerHTML = interval1;
    body.style.backgroundColor = "#ffffff";
});
