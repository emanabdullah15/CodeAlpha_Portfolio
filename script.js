// Typing effect
const text = ["Web Developer", "Frontend Developer", "Full-Stack developer", "BS Computer Science"];
let i = 0, j = 0;

function type() {
  let current = text[i];
  document.querySelector(".typing").textContent = current.slice(0, j++);
  if (j > current.length) {
    i = (i + 1) % text.length;
    j = 0;
    setTimeout(type, 1500);
  } else {
    setTimeout(type, 100);
  }
}
type();

// Counter animation
document.querySelectorAll(".count").forEach(counter => {
  let update = () => {
    let target = +counter.dataset.target;
    let count = +counter.innerText;
    let inc = target / 100;
    if (count < target) {
      counter.innerText = Math.ceil(count + inc);
      setTimeout(update, 20);
    } else {
      counter.innerText = target;
    }
  };
  update();
});