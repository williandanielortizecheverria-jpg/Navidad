const colors = ["#ff5a5f","#f5c542","#4fc3f7","#ff9ff3","#ffffff"];
// Posiciones (x, y) de las bolitas, de arriba hacia abajo
const spots = [[200,110],[175,160],[225,170],[150,215],[200,225],[250,215],[120,260],[175,270],[230,275],[280,260],[90,335],[150,345],[205,330],[260,345],[315,335],[130,300],[270,300]];
const g = document.getElementById("bulbs");
const NS = "http://www.w3.org/2000/svg";

// Crear las bolitas
spots.forEach(([x, y], i) => {
  const c = document.createElementNS(NS, "circle");
  c.setAttribute("cx", x);
  c.setAttribute("cy", y);
  c.setAttribute("r", 8);
  c.setAttribute("fill", colors[i % colors.length]);
  c.setAttribute("class", "bulb");
  c.setAttribute("tabindex", "0");
  c.setAttribute("role", "button");
  c.setAttribute("aria-label", "Cambiar color de la bolita");
  const next = () => {
    const k = (colors.indexOf(c.getAttribute("fill")) + 1) % colors.length;
    c.setAttribute("fill", colors[k]);
  };
  c.addEventListener("click", next);
  c.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); }
  });
  g.appendChild(c);
});

// Encendido gradual
const star = document.querySelector(".star");
const tree = document.getElementById("tree");
function lightUp() {
  const bs = [...g.querySelectorAll("circle")];
  bs.forEach(b => { b.classList.remove("on", "twinkle"); b.style.animationDelay = ""; });
  tree.classList.remove("lit");
  setTimeout(() => tree.classList.add("lit"), 60);
  star.classList.remove("lit");
  bs.forEach((b, i) => {
    setTimeout(() => b.classList.add("on"), 2500 + i * 450);
    setTimeout(() => { b.style.animationDelay = (i % 4) * .5 + "s"; b.classList.add("twinkle"); }, 2500 + i * 450 + 3100);
  });
  setTimeout(() => star.classList.add("lit"), 2500 + bs.length * 450);
}
lightUp();
document.getElementById("replay").onclick = lightUp;

// Botón: colores al azar
document.getElementById("btn").onclick = () => {
  g.querySelectorAll("circle").forEach(c => c.setAttribute("fill", colors[Math.floor(Math.random() * colors.length)]));
};

// Nieve
for (let i = 0; i < 30; i++) {
  const f = document.createElement("div");
  f.className = "flake";
  f.textContent = "❄";
  f.style.left = Math.random() * 100 + "vw";
  f.style.fontSize = (8 + Math.random() * 14) + "px";
  f.style.animationDuration = (6 + Math.random() * 8) + "s";
  f.style.animationDelay = (-Math.random() * 12) + "s";
  document.body.appendChild(f);
}
