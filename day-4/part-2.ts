/*
 * Status: Solved
 * https://adventofcode.com/2025/day/4#part2
 */

const INPUT_FILE_PATH = './resources/input-4.txt'
const ROLL_CHAR = '@'
const MAX_NEIGHBORS = 4

async function main() {
  console.log('-- Running Day 4 Part 2 --')

  const file = Bun.file(INPUT_FILE_PATH)
  const input = await file.text()

  const grid = input.trim().split(/\s+/)
  const validRolls = getValidRolls(grid.map((row) => row.split('')))

  console.log('Answer:', validRolls)
}

function getValidRolls(grid: string[][]) {
  if (!grid[0]) return 0

  let total = 0

  while (true) {
    const newGrid = grid
    let currentTotal = 0

    for (let x = 0; x < grid.length; x += 1) {
      for (let y = 0; y < grid[0].length; y += 1) {
        // Skip if not a roll
        const isRoll = grid[x]?.[y] === ROLL_CHAR
        if (!isRoll) continue

        const numOfAdjacentRolls = getNumOfAdjacentRolls(x, y, newGrid)
        if (numOfAdjacentRolls < MAX_NEIGHBORS) {
          currentTotal += 1
          grid[x]![y] = 'x'
        }
      }
    }

    if (currentTotal === 0) break

    total += currentTotal
  }

  return total
}

function getNumOfAdjacentRolls(x: number, y: number, grid: string[][]) {
  const xOffsets = [-1, 0, 1]
  const yOffsets = [-1, 0, 1]

  let numOfAdjacentRolls = 0

  for (let xOffset of xOffsets) {
    for (let yOffset of yOffsets) {
      // Skip the center roll
      if (xOffset === 0 && yOffset === 0) continue
      const adjacentRoll = grid[x + xOffset]?.[y + yOffset]
      if (adjacentRoll === ROLL_CHAR) numOfAdjacentRolls += 1
    }
  }

  return numOfAdjacentRolls
}

main()
