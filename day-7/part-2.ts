/*
 * https://adventofcode.com/2025/day/7#part2
 * Status: Solved
 * Answer: 40941112789504
 */

const INPUT_FILE_PATH = './resources/input-7.txt'

async function main() {
  console.log('-- Running Day 7 Part 2 --')

  const file = Bun.file(INPUT_FILE_PATH)
  const input = await file.text()

  const formattedInput = input
    .trim()
    .split(/\s+/)
    .map((row) => row.split(''))
  const numOfTimelines = getNumOfTimelines(formattedInput)

  console.log('Answer:', numOfTimelines)
}

// Not my solution but it's fast as hell
function getNumOfTimelines(input: string[][]) {
  const splits = new Array(input[0].length).fill(0)
  const startingCol = Math.floor(input[0].length / 2)
  splits[startingCol] = 1

  for (let row = 0; row < input.length; row += 1) {
    for (let col = 0; col < input[0].length; col++) {
      const char = input[row][col]

      if (char === '^') {
        const numOfSplits = splits[col]

        if (col > 0) splits[col - 1] += numOfSplits
        if (col < splits.length - 1) splits[col + 1] += numOfSplits

        splits[col] = 0
      }
    }
  }

  return splits.reduce((sum, numOfSplits) => sum + numOfSplits, 0)
}

// I ran this for 30 minutes on the real input and it still didn't finish :(
function depthFirstSearch(input: string[][]) {
  const startingCol = Math.floor(input[0].length / 2)
  const numOfTimelines = doDepthFirstSearch(0, startingCol, input, 0)

  console.log(input)

  return numOfTimelines
}

function doDepthFirstSearch(
  row: number,
  col: number,
  input: string[][],
  numOfTimelines: number,
): number {
  const char = input[row]?.[col]

  // Base case: At the end of the input
  if (!char) return numOfTimelines + 1

  // If we're at a splitter, recurse
  if (char === '^') {
    const left = doDepthFirstSearch(row, col - 1, input, numOfTimelines)
    const right = doDepthFirstSearch(row, col + 1, input, numOfTimelines)

    return left + right
  }

  return doDepthFirstSearch(row + 1, col, input, numOfTimelines)
}

main()
