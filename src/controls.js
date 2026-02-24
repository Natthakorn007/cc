export function setupControls(state, callback){

const rSlider=document.getElementById("radius");
const hSlider=document.getElementById("h");
const kSlider=document.getElementById("k");

function update(){
    state.r=parseFloat(rSlider.value);
    state.h=parseFloat(hSlider.value);
    state.k=parseFloat(kSlider.value);
    state.targetH = parseFloat(hSlider.value);
    state.targetK = parseFloat(kSlider.value);

    document.getElementById("rVal").innerText=state.r;
    document.getElementById("hVal").innerText=state.h;
    document.getElementById("kVal").innerText=state.k;

    callback();
}

rSlider.oninput=update;
hSlider.oninput=update;
kSlider.oninput=update;
}