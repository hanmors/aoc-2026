const { isTree, countSquaresAtPosition, moveAlongOne } = require('./part-1');
const { part1Input } = require('./part-1-input');

function countRotatedSquaresAtPosition(grid, rowLength, colLength, x, y) {

    let squareCount = 0;
    let searchingForTopRight = true;
    let xPointer = x;
    let yPointer = y;

    function moveSearchPointer() {
        xPointer++;
        if (xPointer === rowLength) {
            xPointer = x;
            yPointer++;
        }
    }

    while (searchingForTopRight) {
        moveSearchPointer();
        if (yPointer > colLength) {
            searchingForTopRight = false;
            break;
        }

        const searchPosition = grid[yPointer]?.[xPointer];
        if (isTree(searchPosition) && xPointer > x && yPointer > y) {
            const xLength = xPointer - x;
            const yLength = yPointer - y;

            const potentialBottomRightX = xPointer - yLength;
            const potentialBottomRightY = yPointer + xLength;
            const potentialBottomRight = grid[potentialBottomRightY]?.[potentialBottomRightX];

            const potentialBottomLeftX = potentialBottomRightX - xLength;
            const potentialBottomLeftY = potentialBottomRightY - yLength;
            const potentialBottomLeft = grid[potentialBottomLeftY]?.[potentialBottomLeftX];

            if (isTree(potentialBottomRight) && isTree(potentialBottomLeft)) {
                //square!
                squareCount++;
            }
        }
    }

    return squareCount;
}

function countAllSquaresInGrid(grid) {
    const colLength = grid.length;
    const rowLength = grid[0].length;

    let squaresCounter = 0;
    let xPointer = 0;
    let yPointer = 0;

    while (xPointer < rowLength && yPointer < colLength) {
        const currentPosition = grid[yPointer][xPointer];

        if (isTree(currentPosition)) {
            squaresCounter += countSquaresAtPosition(grid, rowLength, colLength, xPointer, yPointer);
            squaresCounter += countRotatedSquaresAtPosition(grid, rowLength, colLength, xPointer, yPointer);
        }

        [xPointer, yPointer] = moveAlongOne(rowLength, xPointer, yPointer);
    }

    return squaresCounter;
}

console.log(countAllSquaresInGrid(part1Input.split("\n")));