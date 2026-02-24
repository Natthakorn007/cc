export function drawMainCircle(state){

const canvas = document.getElementById("mainCanvas");
const ctx = canvas.getContext("2d");

ctx.clearRect(0,0,canvas.width,canvas.height);

const padding = 60;

// ================= AUTO SCALE =================
const maxX = Math.abs(state.h) + state.r;
const maxY = Math.abs(state.k) + state.r;
const visibleRange = Math.max(maxX, maxY) || 1;

let scale = Math.min(
    (canvas.width/2 - padding) / visibleRange,
    (canvas.height/2 - padding) / visibleRange
);

let originX = canvas.width / 2;
let originY = canvas.height / 2;

// ================= GRID STEP (Smart Step) =================
let gridStep = Math.pow(10, Math.floor(Math.log10(visibleRange)));
if(visibleRange/gridStep < 2) gridStep/=2;
if(visibleRange/gridStep > 5) gridStep*=2;

// ================= GRID =================
ctx.strokeStyle="#1E293B";
ctx.lineWidth=1;

for(let x=-visibleRange; x<=visibleRange; x+=gridStep){
    let px = originX + x*scale;
    ctx.beginPath();
    ctx.moveTo(px,0);
    ctx.lineTo(px,canvas.height);
    ctx.stroke();
}

for(let y=-visibleRange; y<=visibleRange; y+=gridStep){
    let py = originY - y*scale;
    ctx.beginPath();
    ctx.moveTo(0,py);
    ctx.lineTo(canvas.width,py);
    ctx.stroke();
}

// ================= AXIS =================
ctx.strokeStyle="#475569";
ctx.lineWidth=2;

ctx.beginPath();
ctx.moveTo(0,originY);
ctx.lineTo(canvas.width,originY);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(originX,0);
ctx.lineTo(originX,canvas.height);
ctx.stroke();

// ================= NUMBER LABELS =================
ctx.fillStyle="#94A3B8";
ctx.font="14px Prompt";
ctx.textAlign="center";
ctx.textBaseline="middle";

// X-axis numbers
for(let x=-visibleRange; x<=visibleRange; x+=gridStep){
    let px = originX + x*scale;

    if(px>=0 && px<=canvas.width && Math.abs(x)>1e-6){
        ctx.fillText(parseFloat(x.toFixed(2)), px, originY+18);
    }
}

// Y-axis numbers
for(let y=-visibleRange; y<=visibleRange; y+=gridStep){
    let py = originY - y*scale;

    if(py>=0 && py<=canvas.height && Math.abs(y)>1e-6){
        ctx.fillText(parseFloat(y.toFixed(2)), originX-22, py);
    }
}

// Origin 0
ctx.fillText("0", originX-15, originY+18);

// ================= CIRCLE =================
let cx = originX + state.h * scale;
let cy = originY - state.k * scale;

ctx.beginPath();
ctx.arc(cx,cy,state.r*scale,0,Math.PI*2);
ctx.strokeStyle="#22D3EE";
ctx.lineWidth=3;
ctx.stroke();

// ================= CENTER =================
ctx.beginPath();
ctx.arc(cx,cy,6,0,Math.PI*2);
ctx.fillStyle="#FACC15";
ctx.fill();

ctx.fillStyle="white";
ctx.fillText(`C(${state.h.toFixed(2)}, ${state.k.toFixed(2)})`, cx+12, cy-12);
}