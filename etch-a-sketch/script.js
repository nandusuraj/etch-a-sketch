
const container = document.querySelector("#container");
const resizeBtn = document.querySelector("#resize-btn");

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
    for (let j = 0; j < size; j++) {
        for (let i = 0; i < size; i++) {
            const square = document.createElement("div");

            square.classList.add("square");
            square.style.width = `${480 / size}px`;
            square.style.height = `${480 / size}px`;

            container.appendChild(square);

            square.addEventListener("mouseover", function() {
                square.style.backgroundColor = "black";
            });
        }
    }
}

// Default grid: 16 × 16
createGrid(16);
