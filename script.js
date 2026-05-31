// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Simple fake submit for the waitlist form
const form = document.querySelector(".cta-form");
form.addEventListener("submit", () => {
  alert("Thank you! You’ve been added to the StudyPen waitlist.");
  form.reset();
});