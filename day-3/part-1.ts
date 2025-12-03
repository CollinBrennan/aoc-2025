/*
 * Status: Solved
 * https://adventofcode.com/2025/day/3
 */

const INPUT_FILE_PATH = './resources/input-3.txt'

async function main() {
  console.log('-- Running Day 3 Part 1 --')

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
  let first = 0
  let second = 0

  for (let i = 0; i < bank.length; i += 1) {
    const rating = parseInt(bank[i]!)
    const isLastIndex = i === bank.length - 1

    if (!isLastIndex) {
      if (rating > first) {
        first = rating
        second = 0
      } else if (rating > second) second = rating
    } else if (rating > second) second = rating
  }

  const firstStr = first.toString()
  const secondStr = second.toString()

  return parseInt(firstStr + secondStr)
}

main()
