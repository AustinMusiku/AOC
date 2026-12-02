import { readFileSync } from 'fs';

let rawInput: string = readFileSync('input.txt', 'utf-8');
let moves = rawInput.split("")

const waypointsMap: { [key: string]: number } = {
    r: 1,
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6,
}

function go(from: string, to: number): number {
    let curr = moves[to]
    let diff = waypointsMap[curr] - waypointsMap[from];
    if (Number.isNaN(diff)) {
        return 0
    }

    let distance = diff < 1 ? diff + 6 : diff;

    return distance + go(curr, to + 1);
}

const start = "r"
let total = go(start, 0);

console.log(total);