/*
 * https://adventofcode.com/2025/day/7
 * Status: Solved
 * Answer: 1662
 */

const INPUT_FILE_PATH = './resources/input-7.txt'

async function main() {
  console.log('-- Running Day 7 Part 1 --')

  const file = Bun.file(INPUT_FILE_PATH)
  const input = await file.text()

  const formattedInput = input
    .trim()
    .split(/\s+/)
    .map((row) => row.split(''))
  const numOfSplits = getNumOfSplitsFromInput(formattedInput)

  console.log('Answer:', numOfSplits)
}

function getNumOfSplitsFromInput(input: string[][]) {
  let numOfSplits = 0

  for (let i = 1; i < input[0].length; i += 1) {
    const rowAbove = input[i - 1]
    const row = input[i]

    for (let j = 0; j < row.length; j += 1) {
      const charAbove = rowAbove[j]
      const char = row[j]

      // If current char is a splitter, check if there's a beam above
      if (char === '^' && charAbove === '|') {
        // Add to the split counter and make adjacent chars a beam
        numOfSplits += 1
        if (input[i][j - 1]) input[i][j - 1] = '|'
        if (input[i][j + 1]) input[i][j + 1] = '|'

        // Otherwise make the current char a beam if there's a beam above
      } else if (charAbove === '|' || charAbove === 'S') {
        input[i][j] = '|'
      }
    }
  }

  return numOfSplits
}

main()
