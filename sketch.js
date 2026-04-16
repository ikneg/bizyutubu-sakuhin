let canvas = createCanvas(300, 300);
canvas.parent("canvas");

const file = document.getElementById("file").files[0];
const arrayBuffer = await file.arrayBuffer();