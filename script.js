const glassCard = document.querySelector(".glass-box");
const signInButton = document.querySelector("button");

if (glassCard) {
  glassCard.addEventListener("mousemove", (event) => {
    const rect = glassCard.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 8;
    const rotateX = ((y / rect.height) - 0.5) * -8;

    glassCard.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  glassCard.addEventListener("mouseleave", () => {
    glassCard.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg)";
  });
}

if (signInButton) {
  signInButton.addEventListener("click", () => {
    signInButton.textContent = "Signing In...";
    signInButton.disabled = true;

    setTimeout(() => {
      signInButton.textContent = "Signed In";
    }, 500);
  });
}