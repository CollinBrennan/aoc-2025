/*
 * Status: Solved
 * https://adventofcode.com/2025/day/5
 */

const INPUT_FILE_PATH = './resources/input-5.txt'

async function main() {
  console.log('-- Running Day 5 Part 1 --')

  const file = Bun.file(INPUT_FILE_PATH)
  const input = await file.text()

  const [idRanges, availableIds] = input.trim().split(/\n\n/)
  if (!idRanges || !availableIds) throw Error('Invalid input.')

  const ranges = getRangesFromInput(idRanges.split(/\s+/))
  const numOfFreshIngredientIds = availableIds
    .split(/\s+/)
    .reduce((sum, idStr) => {
      const id = parseInt(idStr)
      if (isIdInRange(id, ranges)) return sum + 1

      return sum
    }, 0)

  console.log('Answer:', numOfFreshIngredientIds)
}

// ["1-2", "3, 4"] => [[1, 2], [3, 4]]
function getRangesFromInput(ranges: string[]): [number, number][] {
  return ranges.map((range) => {
    const [startStr, endStr] = range.split('-')
    if (!startStr || !endStr) throw Error('Invalid range.')

    const start = parseInt(startStr)
    const end = parseInt(endStr)

    return [start, end]
  })
}

function isIdInRange(id: number, ranges: [number, number][]) {
  for (let [start, end] of ranges) {
    if (id >= start && id <= end) return true
  }

  return false
}

main()
