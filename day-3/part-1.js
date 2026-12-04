const { part1Input } = require('./part-1-input');

function isTree(input) {
    return input === '#';
}

function moveAlongOne(rows, x, y) {
    x++;
    if (x >= rows) {
        x = 0;
        y++;
    }

    return [x, y];
}

function countSquaresAtPosition(grid, rowLength, colLength, x, y) {
    let squareCount = 0;
    let size = 1;
    while ((x + size) < rowLength && (y + size) < colLength) {
        const potentialTopRight = grid[y][x + size];
        const potentialBottomRight = grid[y + size][x + size];
        const potentialBottomLeft = grid[y + size][x];

        if (isTree(potentialTopRight) && isTree(potentialBottomRight) && isTree(potentialBottomLeft)) {
            //square!
            squareCount++;
        }
        size++;
    }
    return squareCount;
}

function countSquaresInGrid(grid) {

    let squaresCounter = 0;
    let xPointer = 0;
    let yPointer = 0;

    const colLength = grid.length;
    const rowLength = grid[0].length;

    while (xPointer < rowLength && yPointer < colLength) {


        const currentPosition = grid[yPointer][xPointer];

        if (isTree(currentPosition)) {
            squaresCounter += countSquaresAtPosition(grid, rowLength, colLength, xPointer, yPointer);
        }

        [xPointer, yPointer] = moveAlongOne(rowLength, xPointer, yPointer);
    }

    return squaresCounter;
}

//console.log(`squares: ${countSquaresInGrid(part1Input.split("\n"))}`);

module.exports = { isTree, moveAlongOne, countSquaresAtPosition };