import { readFileSync } from 'fs';

const Seed = "nvwdmbkh"
const PasswordStart = 1240
const PasswordLength = 16

function expand(candidate: string, round = 1) {
    if (candidate.length > PasswordStart + PasswordLength) {
        return candidate.slice(PasswordStart - 1, (PasswordStart - 1) + PasswordLength)
    }

    let roundSuffix = candidate.slice(round - 1, (round - 1) + round)

    return expand(candidate + reverse(roundSuffix), round + 1)
}

function reverse(s: string): string {
    let arr = s.split('')
    for (let i = 0; i <= Math.floor(s.length / 2); i++) {
        let temp = s[i]
        arr[i] = s[s.length - i]
        arr[s.length - i] = temp
    }
    return arr.join('')
}

console.log(expand(Seed))