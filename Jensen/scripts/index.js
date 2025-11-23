// TYPING EFFECT
const text = "Halo, selamat datang di portofolio saya!";
let index = 0;


function typeEffect() {
const typingElement = document.querySelector(".typing-text");


if (index < text.length) {
typingElement.textContent += text.charAt(index);
index++;
setTimeout(typeEffect, 90);
}
}


window.onload = () => {
typeEffect();
AOS.init({
duration: 800,
once: true,
easing: 'ease-out-quart'
});
};


// SMOOTH SCROLL
const navLinks = document.querySelectorAll('.nav-left a');


navLinks.forEach(link => {
link.addEventListener('click', (e) => {
e.preventDefault();
const target = document.querySelector(e.target.getAttribute('href'));
window.scrollTo({
top: target.offsetTop - 80,
behavior: 'smooth'
});
});
});