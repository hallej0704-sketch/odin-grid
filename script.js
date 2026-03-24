let container = document.getElementById("container");

// function to create grid
function createGrid(size) {

    container.innerHTML = ""; // clear old grid

    let squareSize = 960 / size;

    for (let i = 0; i < size * size; i++) {

        let div = document.createElement("div");
        div.classList.add("square");

        div.style.width = squareSize + "px";
        div.style.height = squareSize + "px";

        // hover effect
        div.addEventListener("mouseover", function () {
            div.style.backgroundColor = "#fbcfe8"; // pastel pink
        });

        container.appendChild(div);
    }
}

// button function
function newGrid() {
    let size = prompt("Enter number of squares per side (max 100):");

    size = Number(size);

    if (size > 0 && size <= 100) {
        createGrid(size);
    } else {
        alert("Enter a number between 1 and 100");
    }
}

// default grid
createGrid(16);
