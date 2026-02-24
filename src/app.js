import { drawMainCircle } from "./mainCircle.js";
import { drawComponentsCircle } from "./componentsCircle.js";
import { updateEquationsPanel } from "./equationsPanel.js";
import { setupControls } from "./controls.js";

let state = {
    r:3,
    targetR:3,

    h:0,
    k:0,
    targetH:0,
    targetK:0,

    theta:0,
    animate:true
};
function animate(){
    drawMainCircle(state);
    drawComponentsCircle(state);
    updateEquationsPanel(state);
    requestAnimationFrame(animate);
}

animate();

// =====================
// SETUP CONTROLS
// =====================

setupControls(state);

// =====================
// ZOOM SYSTEM
// =====================

const mainCanvas = document.getElementById("mainCanvas");

mainCanvas.addEventListener("wheel",(e)=>{
    e.preventDefault();

    if(e.deltaY < 0){
        state.zoom *= 1.1;
    } else {
        state.zoom *= 0.9;
    }

    state.zoom = Math.max(0.5, Math.min(3, state.zoom));
});

// =====================
// RENDER LOOP
// =====================

function render(){
    drawMainCircle(state);
    drawComponentsCircle(state);
    updateEquationsPanel(state);

    requestAnimationFrame(render);
}

render();
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js");
  });
}