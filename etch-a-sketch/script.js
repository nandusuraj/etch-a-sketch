
const container = document.querySelector("#container");
const resizeBtn = document.querySelector("#resize-btn");
let isDrawing = false;

document.addEventListener("pointerdown", function() {
    isDrawing = true;
});

document.addEventListener("pointerup", function() {
    isDrawing = false;
});

document.addEventListener("pointercancel", function() {
    isDrawing = false;
});

// Resize button
resizeBtn.addEventListener("click", function() {
    const input = prompt("Enter the number of squares per side (max 100):");

    if (input === null) return;

    const size = Number(input);

    if (Number.isInteger(size) && size > 0 && size <= 100) {
        container.innerHTML = "";
        createGrid(size);
    } else {
        alert("Please enter a number between 1 and 100.");
    }
});

// Create grid
function createGrid(size) {
    container.style.gridTemplateColumns = `repeat(${size}, 1fr)`;

    for (let j = 0; j < size; j++) {
        for (let i = 0; i < size; i++) {
            const square = document.createElement("div");

            square.classList.add("square");

            container.appendChild(square);

            square.addEventListener("pointerdown", function() {
                square.classList.add("drawn");
            });

                square.addEventListener("pointerenter", function() {
                    if (isDrawing) {
                    square.classList.add("drawn");
                }
            });
        }
    }
}
// Default grid: 16 × 16
createGrid(16);
