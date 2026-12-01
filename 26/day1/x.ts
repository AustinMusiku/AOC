import { readFileSync } from 'fs';

let rawInput: string = readFileSync('input.txt', 'utf-8');
let numbersList = rawInput.split('\n').map(Number)

let IDCounts = numbersList
    .reduce((acc, curr) => {
        return {
            ...acc,
            [Number(curr)]: (acc[curr] ?? 0) + 1
        }
    }, {} as { [key: number]: number })


let MultipleOfThreeMostCommon = Object.entries(IDCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .reduce((acc, curr) => {
        return acc * Number(curr[0])
    }, 1)

console.log(MultipleOfThreeMostCommon);