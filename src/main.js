import * as THREE from "three";

const app = document.querySelector("#app");

app.dataset.engine = "three.js";
app.dataset.engineRevision = THREE.REVISION;

console.info(`Survival Frontier inicializado com Three.js r${THREE.REVISION}`);
