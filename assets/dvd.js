const logo = document.querySelector(".webdesign");
const screenWidth = window.innerWidth;
const screenHeight = window.innerHeight;

let x = Math.random() * (screenWidth - logo.offsetWidth);
let y = Math.random() * (screenHeight - logo.offsetHeight);
let xSpeed = 5;
let ySpeed = 5;

logo.style.left = `${x}px`;
logo.style.top = `${y}px`;

function animateLogo() {
    x += xSpeed;
    y += ySpeed;

    if (x + logo.offsetWidth >= screenWidth || x <= 0) xSpeed *= -1;
    if (y + logo.offsetHeight >= screenHeight || y <= 0) ySpeed *= -1;

    if ( (x + logo.offsetWidth >= screenWidth || x <= 0) && (y + logo.offsetHeight >= screenHeight || y <= 0)) alert("BORDE????")

    logo.style.left = `${x}px`;
    logo.style.top = `${y}px`;

    requestAnimationFrame(animateLogo); 
}

animateLogo();