const envelope = document.getElementById("envelope");
const wrap = document.getElementById("envelopeWrap");
const letter = document.getElementById("letter");

function spawnHearts(count) {
  for (let i = 0; i < count; i++) {
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = "♥";
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = 12 + Math.random() * 22 + "px";
    h.style.animationDuration = 4 + Math.random() * 4 + "s";
    h.style.animationDelay = Math.random() * 1.5 + "s";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 10000);
  }
}

envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  spawnHearts(18);
  setTimeout(() => {
    wrap.style.display = "none";
    letter.classList.add("show");
    letter.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 650);
});
