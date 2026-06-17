const loader = document.getElementById("loader");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const themeToggle = document.getElementById("themeToggle");

const hideLoader = () => loader?.classList.add("hide");
document.addEventListener("DOMContentLoaded", () => {
  window.setTimeout(hideLoader, 650);
});
window.setTimeout(hideLoader, 1800);

menuToggle?.addEventListener("click", () => {
  nav?.classList.toggle("open");
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("light");
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    const isDecimal = String(target).includes(".");
    let current = 0;
    const steps = 42;
    const increment = target / steps;
    const timer = window.setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        window.clearInterval(timer);
      }
      el.textContent = isDecimal ? current.toFixed(1) : Math.round(current).toString();
    }, 28);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.8 });

document.querySelectorAll("[data-count]").forEach((item) => counterObserver.observe(item));

document.querySelectorAll(".before-after").forEach((slider) => {
  const range = slider.querySelector("input");
  const update = () => slider.style.setProperty("--split", `${range.value}%`);
  range.addEventListener("input", update);
  update();
});

const reviews = [...document.querySelectorAll("#reviewCarousel article")];
let reviewIndex = 0;
function showReview() {
  reviews.forEach((review, index) => review.classList.toggle("active", index === reviewIndex));
  reviewIndex = (reviewIndex + 1) % reviews.length;
}
if (reviews.length) {
  showReview();
  window.setInterval(showReview, 3600);
}

document.getElementById("bmiBtn")?.addEventListener("click", () => {
  const height = Number(document.getElementById("bmiHeight").value) / 100;
  const weight = Number(document.getElementById("bmiWeight").value);
  const result = document.getElementById("bmiResult");
  if (!height || !weight) {
    result.textContent = "Enter height and weight to calculate BMI.";
    return;
  }
  const bmi = weight / (height * height);
  const label = bmi < 18.5 ? "underweight" : bmi < 25 ? "healthy" : bmi < 30 ? "overweight" : "obese";
  result.textContent = `BMI ${bmi.toFixed(1)} - ${label}. Visit SPARK for a tailored plan.`;
});

document.getElementById("calBtn")?.addEventListener("click", () => {
  const weight = Number(document.getElementById("calWeight").value);
  const goal = document.getElementById("calGoal").value;
  const result = document.getElementById("calResult");
  if (!weight) {
    result.textContent = "Enter your weight for a quick calorie estimate.";
    return;
  }
  const base = weight * 32;
  const calories = goal === "Fat Loss" ? base - 400 : goal === "Muscle Gain" ? base + 350 : base;
  result.textContent = `${Math.round(calories)} kcal/day starter target for ${goal.toLowerCase()}.`;
});

document.getElementById("planBtn")?.addEventListener("click", () => {
  const goal = document.getElementById("workoutGoal").value;
  const days = Math.min(6, Math.max(2, Number(document.getElementById("workoutDays").value) || 4));
  const templates = {
    Strength: "compound lifts, progressive overload and mobility finishers",
    "Fat Loss": "strength circuits, HIIT intervals and steady cardio",
    "Muscle Gain": "push/pull/legs volume training with nutrition tracking",
    Flexibility: "yoga flows, core stability and recovery work"
  };
  document.getElementById("planResult").textContent = `${days} days/week: ${templates[goal]}. Book a trainer for form checks.`;
});

document.getElementById("assistantForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = event.currentTarget.querySelector("input");
  const chat = document.getElementById("chatBox");
  const text = input.value.trim().toLowerCase();
  if (!text) return;
  let answer = "Start with a free trial, fitness assessment and a trainer-made plan at SPARK FITNESS.";
  if (text.includes("fat") || text.includes("weight")) answer = "For fat loss, combine 3-4 strength sessions, 2 cardio blocks and a calorie target you can sustain.";
  if (text.includes("muscle") || text.includes("body")) answer = "For muscle gain, prioritize progressive weight training, protein, sleep and consistent quarterly tracking.";
  if (text.includes("time") || text.includes("hour")) answer = "SPARK is open Monday-Saturday 5:30 AM-11:00 PM and Sunday 7:00 AM-12:30 PM.";
  if (text.includes("price") || text.includes("membership")) answer = "Monthly, Quarterly, Half-Yearly and Annual memberships are available. Call or WhatsApp +91 87635 89199 for current offers.";
  chat.innerHTML = `<p><strong>You:</strong> ${input.value}</p><p><strong>SPARK AI:</strong> ${answer}</p>`;
  input.value = "";
});

document.querySelectorAll(".lead-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    const original = button.textContent;
    button.textContent = "Submitted";
    window.setTimeout(() => {
      button.textContent = original;
      form.reset();
    }, 1600);
  });
});

window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}
gtag("js", new Date());
gtag("config", "G-REPLACE-WITH-SPARK-ID");
