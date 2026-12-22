const helloBtn = document.getElementById("helloBtn");
const greetingMessage = document.getElementById("greetingMessage");
const themeToggle = document.getElementById("themeToggle");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const greetings = [
  "Thanks for visiting my portfolio! Have a great day!",
  "Welcome! Feel free to check out my lab record projects below.",
  "Hi there! I'm always excited to learn and build new web apps."
];

let greetingIndex = 0;

helloBtn.addEventListener("click", () => {
  greetingMessage.textContent = greetings[greetingIndex];
  greetingIndex = (greetingIndex + 1) % greetings.length;
});

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const senderName = document.getElementById("contactName").value.trim();

  formStatus.textContent = `Thank you, ${senderName || "friend"}! Your message has been received.`;
  contactForm.reset();
});
