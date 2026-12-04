import { readFileSync } from 'fs';

let rawInput: string = readFileSync('input.txt', 'utf-8');
let grid = rawInput.split("\n").map(line => line.split(""));

function checkFromCell(y: number, x: number) {
    let i = 1;
    let totalFromCell = 0;

    if (grid[y][x] && grid[y][x] == ".") {
        return totalFromCell;
    }

    while (grid[y + i] && grid[x + i]) {
        if (grid[y + i][x + i] && grid[y + i][x + i] == ".") {
            i += 1
            continue
        }

        if (
            grid[y + i][x] && grid[y + i][x] == "#" &&
            grid[y][x + i] && grid[y][x + i] == "#"
        ) {
            totalFromCell++;
        }

        i += 1;
    }

    return totalFromCell
}

let squares = 0;

grid.forEach((row, rowIdx) => {
    row.forEach((col, colIdx) => {
        squares += checkFromCell(rowIdx, colIdx)
    })
})

console.log(squares);