const { silverInput } = require('./part-1-input');

function countSquaresInGrid(grid) {

    let squaresCounter = 0;
    let xPointer = 0;
    let yPointer = 0;

    const colLength = grid.length;
    const rowLength = grid[0].length;

    function moveAlongOne() {
        xPointer++;
        if (xPointer >= rowLength) {
            xPointer = 0;
            yPointer++;
        }
    }

    while (xPointer < rowLength && yPointer < colLength) {
        const currentPosition = grid[yPointer][xPointer];

        if (currentPosition === "#") {
            // check for square, search for top right
            let topRightCornerXPointer = xPointer;
            let keepSearching = true;

            while (keepSearching) {
                topRightCornerXPointer++;

                if (topRightCornerXPointer >= rowLength) {
                    // we're out of bounds, no square
                    keepSearching = false;
                    break;
                }

                const newPosition = grid[yPointer][topRightCornerXPointer];
                if (newPosition === '#') {

                    const size = topRightCornerXPointer - xPointer;

                    if ((yPointer + size) >= colLength || (xPointer + size) >= rowLength) {
                        // if either of these would go out of bounds, not a square
                        break;
                    }

                    // we have a potential new square
                    const potentialBottomRight = grid[yPointer + size][xPointer + size];
                    const potentialBottomLeft = grid[yPointer + size][xPointer];

                    if (potentialBottomRight === '#' && potentialBottomLeft === `#`) {
                        // square!
                        squaresCounter++;
                    }
                }
            }
        }
        moveAlongOne();
    }

    return squaresCounter;
}

console.log(`squares: ${countSquaresInGrid(silverInput.split("\n"))}`);
