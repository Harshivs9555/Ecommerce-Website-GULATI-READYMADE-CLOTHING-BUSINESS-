// Slider functionality
const sliderContainer = document.getElementById('sliderContainer');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentIndex = 0;
const totalSlides = slides.length;

function updateSlider() {
  sliderContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % totalSlides;
  updateSlider();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  updateSlider();
}

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

// Auto-slide
setInterval(nextSlide, 5000);

// Mobile menu functionality
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Login page functionality
const loginForm = document.getElementById('loginForm');
const loginPage = document.getElementById('loginPage');

document.querySelector('a[href="/login"]').addEventListener('click', (e) => {
  e.preventDefault();
  loginPage.classList.add('active');
});

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  console.log('Login attempt:', { email, password });
});

// Shoes category navigation
const shoesCategory = document.getElementById('shoesCategory');
shoesCategory.addEventListener('click', () => {
  window.location.href = 'shoes.html';
});