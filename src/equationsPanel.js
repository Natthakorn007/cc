export function updateEquationsPanel(state){

let { r, h, k } = state;

// ===== รูปเชิงสัญลักษณ์ (ไม่แทนค่า) =====
let basicSymbolic = `(x - a)^2 + (y - b)^2 = r^2`;
let standardSymbolic = `(x - h)^2 + (y - k)^2 = r^2`;

// ===== รูปแทนค่าจริง =====
let standardNumeric = `(x - ${h})^2 + (y - ${k})^2 = ${r*r}`;

// ===== General form =====
let D = -2*h;
let E = -2*k;
let F = h*h + k*k - r*r;

let general = `x^2 + y^2 ${D>=0?'+':''}${D}x ${E>=0?'+':''}${E}y ${F>=0?'+':''}${F} = 0`;

// ===== ค่าคำนวณ =====
let diameter = 2*r;
let area = (Math.PI*r*r).toFixed(2);
let circumference = (2*Math.PI*r).toFixed(2);

document.getElementById("equationsPanel").innerHTML = `

<h2>สมการของวงกลม</h2>

<hr>

<h3>1️⃣ สมการพื้นฐาน (Basic Form)</h3>

\\[
${basicSymbolic}
\\]

<p>
โดยที่  
a , b = พิกัดศูนย์กลางทั่วไป  
r = รัศมี
</p>

<hr>

<h3>2️⃣ สมการมาตรฐาน (Standard Form)</h3>

รูปทั่วไป:
\\[
${standardSymbolic}
\\]

แทนค่าปัจจุบัน:
\\[
${standardNumeric}
\\]

<p>
C = (${h}, ${k})
</p>

<hr>

<h3>3️⃣ สมการทั่วไป (General Form)</h3>

\\[
${general}
\\]

<hr>

<h3>4️⃣ ค่าทางเรขาคณิต</h3>

\\[
r = ${r}
\\]

\\[
2r = ${diameter}
\\]

\\[
พื้นที่ = \\pi r^2 = ${area}
\\]

\\[
เส้นรอบวง = 2\\pi r = ${circumference}
\\]

`;

if(window.MathJax){
MathJax.typeset();
}

}