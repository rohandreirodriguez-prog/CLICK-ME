const envelope = document.getElementById("envelope");
const flap = document.querySelector(".flap");
const heartsContainer = document.querySelector(".hearts");
const envelopeScene = document.getElementById("envelopeScene");
const birthdayContainer = document.getElementById("birthdayContainer");
const openSound = document.getElementById("openSound");
const birthdaySong = document.getElementById("birthdaySong");

envelope.addEventListener("click", () => {
  // Play open sound
  openSound.currentTime = 0;
  openSound.play();

  // Open flap animation
  flap.style.transform = "rotateX(180deg)";

  // Create floating hearts
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "💖";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDelay = Math.random() * 2 + "s";
    heartsContainer.appendChild(heart);
  }

  // Transition to birthday scene
  setTimeout(() => {
    envelopeScene.classList.add("hidden");
    birthdayContainer.classList.remove("hidden");

    // Play birthday song
    birthdaySong.play();

    // Sparkle animation
    const sparkleContainer = document.querySelector('.sparkles');
    for (let i = 0; i < 60; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.animationDelay = Math.random() * 2 + 's';
      sparkleContainer.appendChild(star);
    }
  }, 2500);
});
