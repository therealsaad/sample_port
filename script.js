const toggleBtn = document.getElementById("themeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");

  toggleBtn.textContent =
    document.body.classList.contains("dark") ? "☀️" : "🌙 ";
});
const cards = document.querySelectorAll('.card');

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.9;
  cards.forEach((card, i) => {
    const boxTop = card.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      card.style.setProperty('--i', i);
      card.classList.add('show');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();
