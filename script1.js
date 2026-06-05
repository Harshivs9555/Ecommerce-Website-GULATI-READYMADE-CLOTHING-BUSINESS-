function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";
    document.querySelector(".hearts").appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }
  
  function createRose() {
    const rose = document.createElement("div");
    rose.classList.add("rose");
    rose.textContent = "🌹";
    rose.style.left = Math.random() * 100 + "vw";
    rose.style.animationDuration = (4 + Math.random() * 2) + "s";
    document.querySelector(".roses").appendChild(rose);
    setTimeout(() => rose.remove(), 6000);
  }
  
  function createSparkle() {
    const sparkle = document.createElement("div");
    sparkle.classList.add("sparkle");
    sparkle.textContent = "✨";
    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.animationDuration = (3 + Math.random() * 2) + "s";
    document.querySelector(".sparkles").appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 6000);
  }
  
  setInterval(createHeart, 300);
  setInterval(createRose, 800);
  setInterval(createSparkle, 500);
  
  function showLoveNote() {
    document.getElementById("loveNote").style.display = "flex";
  }
  
  function closeLoveNote() {
    document.getElementById("loveNote").style.display = "none";
  }