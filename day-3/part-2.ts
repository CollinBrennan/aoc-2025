/*
 * Status: Solved
 * https://adventofcode.com/2025/day/3#part2
 */

const INPUT_FILE_PATH = './resources/input-3.txt'
const BATTERIES_TO_ENABLE = 12

async function main() {
  console.log('-- Running Day 3 Part 2 --')

  const file = Bun.file(INPUT_FILE_PATH)
  const input = await file.text()

  const banks = input.trim().split(/\s+/)
  const maxJoltages = banks.map(getMaxJoltage)
  const sumOfMaxJoltages = maxJoltages.reduce(
    (sum, joltage) => sum + joltage,
    0,
  )

  console.log('Answer:', sumOfMaxJoltages)
}

function getMaxJoltage(bank: string): number {
  const max = Array(BATTERIES_TO_ENABLE).fill(0)

  for (let i = 0; i < bank.length; i += 1) {
    const rating = parseInt(bank[i]!)
    const remainingRatings = bank.length - i

    // If we don't have enough remaining ratings to fill the array then start the check towards the end of the array
    const startingIndex = Math.max(0, max.length - remainingRatings)

    let foundNewMaxRating = false
    for (let j = startingIndex; j < max.length; j += 1) {
      // If we already found a new max rating then fill the rest of the array with 0s
      if (foundNewMaxRating) {
        max[j] = 0
        continue
      }
      // Set new max rating
      if (rating > max[j]) {
        max[j] = rating
        foundNewMaxRating = true
      }
    }
  }

  return parseInt(max.join(''))
}

main()
