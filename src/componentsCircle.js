export function drawComponentsCircle(state){

const canvas = document.getElementById("componentsCanvas");
const ctx = canvas.getContext("2d");

ctx.clearRect(0,0,canvas.width,canvas.height);

const padding = 50;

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

// ================= CENTER =================
let cx = originX + state.h * scale;
let cy = originY - state.k * scale;

// ================= RESET DIAMETER IF R CHANGED =================
if(state.prevR !== state.r){
    state.diameterProgress = 0;
    state.prevR = state.r;
}

// ================= SMOOTH RADIUS ANIMATION =================
if(state.animatedR === undefined) state.animatedR = 0;
state.animatedR += (state.r - state.animatedR) * 0.08;

let drawRadius = state.animatedR * scale;

// ================= DRAW CIRCLE =================
ctx.beginPath();
ctx.arc(cx,cy,drawRadius,0,Math.PI*2);
ctx.strokeStyle="#38BDF8";
ctx.lineWidth=3;
ctx.stroke();

// ================= ROTATING POINT =================
state.theta = (state.theta || 0) + 0.03;

let px = cx + drawRadius * Math.cos(state.theta);
let py = cy - drawRadius * Math.sin(state.theta);

// Point P
ctx.beginPath();
ctx.arc(px,py,6,0,Math.PI*2);
ctx.fillStyle="#A78BFA";
ctx.fill();

ctx.fillStyle="white";
ctx.font="15px Prompt";
ctx.fillText("P", px+8, py-8);

// ================= RADIUS LINE =================
ctx.strokeStyle="#FACC15";
ctx.lineWidth=2;
ctx.beginPath();
ctx.moveTo(cx,cy);
ctx.lineTo(px,py);
ctx.stroke();

ctx.fillStyle="#FACC15";
ctx.fillText("รัศมี", (cx+px)/2, (cy+py)/2 - 5);

// ================= DIAMETER ONE-TIME ANIMATION =================
if(state.diameterProgress === undefined){
    state.diameterProgress = 0;
}

if(state.diameterProgress < 1){
    state.diameterProgress += 0.03;
    if(state.diameterProgress > 1){
        state.diameterProgress = 1;
    }
}

let dProgress = state.diameterProgress;

ctx.strokeStyle="#F87171";
ctx.lineWidth=2;
ctx.beginPath();
ctx.moveTo(cx - drawRadius * dProgress, cy);
ctx.lineTo(cx + drawRadius * dProgress, cy);
ctx.stroke();

ctx.fillStyle="#F87171";
ctx.fillText("เส้นผ่าศูนย์กลาง", cx-15, cy+25);

// ================= CIRCUMFERENCE LABEL =================
ctx.fillStyle="#22D3EE";
ctx.fillText("เส้นรอบวง", cx - 40, cy - drawRadius - 10);

}