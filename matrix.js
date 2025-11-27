const canvas = document.createElement("canvas");
canvas.id = "matrix";
document.body.prepend(canvas);
const ctx = canvas.getContext("2d");

let darkMode = true;
let matrixEnabled = true;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()*&^%";
const fontSize = 16;
const columns = Math.floor(window.innerWidth / fontSize);
const drops = Array.from({length: columns}, () => 1);

const panel = document.createElement("div");
panel.style.position = "fixed";
panel.style.top = "10px";
panel.style.right = "10px";
panel.style.zIndex = "9999";
panel.style.background = "rgba(0,0,0,0.5)";
panel.style.padding = "8px";
panel.style.borderRadius = "8px";
panel.style.color = "#fff";
panel.innerHTML = `
<button id="toggleMatrix">Матрица: ON</button>
<button id="toggleTheme">Тема: Тёмная</button>
`;
document.body.append(panel);

const toggleMatrixBtn = document.getElementById("toggleMatrix");
const toggleThemeBtn = document.getElementById("toggleTheme");

toggleMatrixBtn.onclick = () => {
    matrixEnabled = !matrixEnabled;
    toggleMatrixBtn.textContent = "Матрица: " + (matrixEnabled ? "ON" : "OFF");
};

toggleThemeBtn.onclick = () => {
    darkMode = !darkMode;
    document.body.style.background = darkMode ? "#111" : "#fff";
    toggleThemeBtn.textContent = "Тема: " + (darkMode ? "Тёмная" : "Светлая");
};

function drawMatrix() {
    if (!matrixEnabled) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
    }

    ctx.fillStyle = darkMode ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < drops.length; i++) {
        const text = letters[Math.floor(Math.random() * letters.length)];
        if (darkMode) {
            ctx.fillStyle = i % 2 === 0 ? "rgba(255,0,0,0.7)" : "rgba(0,0,255,0.7)";
        } else {
            ctx.fillStyle = i % 2 === 0 ? "rgba(150,0,0,0.8)" : "rgba(0,0,150,0.8)";
        }
        ctx.font = fontSize + "px monospace";
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    }
}
setInterval(drawMatrix, 50);
