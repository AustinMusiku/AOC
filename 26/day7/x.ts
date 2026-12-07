import { readFileSync } from 'fs';

let rawInput: string = readFileSync('input.txt', 'utf-8');
let instructions = rawInput.split('\n')

type Coordinate = {
    x: number,
    y: number
}

let map: { [key: string]: Coordinate } = {}

function execute(instruction: string): Coordinate {
    let point: Coordinate = { x: 0, y: 0 }
    console.log('executing instruction: ', instruction);

    if (instruction.includes('is at')) {
        let [location, coordinate] = instruction.split(' is at ');
        map[location] = toCoordinate(coordinate);
        point = map[location];
    }

    else if (instruction.includes('is') && instruction.includes('from')) {
        let [location, coordinate] = instruction.split(' is ');
        let [offset, anchor] = coordinate.split(' from ');

        map[location] = applyOffset(resolveCoordinate(anchor), offset)
        point = map[location];
    }

    else if (instruction.includes('is between') && instruction.includes('and')) {
        let [location, coordinate] = instruction.split(' is between ');
        let [A, B] = coordinate.split(' and ');

        let anchorA = resolveCoordinate(A);
        let anchorB = resolveCoordinate(B);

        map[location] = calculateMidPoint(anchorB, anchorA);
        point = map[location];
    }

    return point;
}

function resolveCoordinate(location: string): Coordinate {
    if (map[location]) {
        return map[location]
    }

    let instruction = instructions.find((instruction) => instruction.startsWith(`${location} `)) as string;

    return execute(instruction);
}

function toCoordinate(location: string): Coordinate {
    let [x, y] = location.split(",").map(Number)
    return { x, y }
}

function applyOffset(anchor: Coordinate, offset: string): Coordinate {
    let [offsetX, offsetY] = offset.split(",").map(Number)

    return {
        x: anchor.x + offsetX,
        y: anchor.y + offsetY
    }
}

function calculateMidPoint(to: Coordinate, from: Coordinate): Coordinate {
    return {
        x: Math.abs(from.x + to.x) / 2,
        y: Math.abs(from.y + to.y) / 2
    }
}

console.log(resolveCoordinate('SHOVEL'));

console.log(map);