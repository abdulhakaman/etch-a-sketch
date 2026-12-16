const container = document.getElementById("container");
const clearBtn = document.getElementById("clearBtn");
const resizeBtn = document.getElementById("resizeBtn");

function getRandomColor() {
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);

    return `rgb(${red}, ${green}, ${blue})`;
}

function createGrid(size) {

    container.innerHTML = "";

    container.style.gridTemplateColumns =
        `repeat(${size}, 1fr)`;

    container.style.gridTemplateRows =
        `repeat(${size}, 1fr)`;

    const totalSquares = size * size;

    for (let i = 0; i < totalSquares; i++) {

        const square =
            document.createElement("div");

        square.classList.add("square");

        square.addEventListener(
            "mouseover",
            function () {

                square.style.backgroundColor =
                    getRandomColor();

            }
        );

        container.appendChild(square);
    }
}

createGrid(16);

clearBtn.addEventListener(
    "click",
    function () {

        const squares =
            document.querySelectorAll(".square");

        squares.forEach(function (square) {

            square.style.backgroundColor = "";

        });

    }
);

resizeBtn.addEventListener(
    "click",
    function () {

        let size =
            prompt("Enter grid size (1-100)");

        size = Number(size);

        if (
            Number.isInteger(size) &&
            size > 0 &&
            size <= 100
        ) {

            createGrid(size);

        } else {

            alert(
                "Please enter a number between 1 and 100."
            );

        }

    }
);