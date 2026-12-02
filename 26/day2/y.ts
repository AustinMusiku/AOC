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

function computeDistance(from: string, to: string) {
    let diff = waypointsMap[to] - waypointsMap[from];
    if (Number.isNaN(diff)) {
        return 0
    }

    let distance = diff < 1 ? diff + 6 : diff;

    return distance
}

function GetFarthestNeighbour(from: string, ...candidates: string[]) {
    let candidateDistances = candidates
        .map((candidate) => {
            return {
                candidate,
                distance: computeDistance(from, candidate)
            }
        })
        .sort((a, b) => b.distance - a.distance)

    return candidateDistances[0].candidate
}

function go(from: string, to: number, moves: string[]): number {
    let curr = moves[to]
    let diff = waypointsMap[curr] - waypointsMap[from];
    if (Number.isNaN(diff)) {
        return 0
    }

    let distance = diff < 1 ? diff + 6 : diff;

    return distance + go(curr, to + 1, moves);
}

const start = "r"
let rearrangedMoves: string[] = [start];

let movesCopy = Array.from(moves.join("").split(""));

while (rearrangedMoves.length <= moves.length) {
    let curr = rearrangedMoves[rearrangedMoves.length - 1];

    let farthestNeighbour = GetFarthestNeighbour(curr, ...movesCopy);

    rearrangedMoves.push(farthestNeighbour);
    movesCopy.splice(movesCopy.indexOf(farthestNeighbour), 1);
}


let total = go(rearrangedMoves[0], 1, rearrangedMoves);

console.log(total);