function setup() {
createCanvas(800, 800);
}

function draw() {
background("#050505");

let cx = 400;
let cy = 400;

fill("#DFA66B");
circle(cx, cy, 600); // rosto

// olhos
let olhoEsqX = cx - 100;
let olhoDirX = cx + 100;
let olhoY = cy - 100;

fill("#FFFDFD");
circle(olhoEsqX, olhoY, 120);
circle(olhoDirX, olhoY, 120);

// função pra desenhar pupila limitada
function desenhaPupila(ox, oy) {
let dx = mouseX - ox;
let dy = mouseY - oy;

let distancia = sqrt(dx * dx + dy * dy);

let limite = 15; // quanto a pupila pode se mover

if (distancia > limite) {
dx = (dx / distancia) * limite;
dy = (dy / distancia) * limite;
}

fill(0);
circle(ox + dx, oy + dy, 15);
}

desenhaPupila(olhoEsqX, olhoY);
desenhaPupila(olhoDirX, olhoY);

// nariz
fill("#D6BA66");
triangle(cx, cy - 20, cx - 30, cy + 20, cx + 30, cy + 20);

// boca
line(cx - 90, cy + 50, cx + 20, cy + 90);

// sobrancelhas
line(cx - 120, cy - 190, cx - 60, cy - 160);
line(cx + 60, cy - 180, cx + 140, cy - 160);
}