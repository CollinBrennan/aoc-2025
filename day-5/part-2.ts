/*
 * Status: In Progress
 * https://adventofcode.com/2025/day/5#part2
 */

const INPUT_FILE_PATH = './resources/input-5.txt'

type Range = [start: number, end: number]

async function main() {
  console.log('-- Running Day 5 Part 2 --')

  const file = Bun.file(INPUT_FILE_PATH)
  const input = await file.text()

  const [idRanges] = input.trim().split(/\n\n/)
  if (!idRanges) throw Error('Invalid input.')

  const ranges = getRangesFromInput(idRanges.split(/\s+/))
  const sortedRanges = ranges.sort((a, b) => a[0] - b[0])
  const mergedRanges: Range[] = []

  for (let range of sortedRanges) {
    mergeRange(mergedRanges, range)
  }

  console.log(mergedRanges)

  console.log('Answer:')
}

function getRangesFromInput(ranges: string[]): Range[] {
  return ranges.map((range) => {
    const [startStr, endStr] = range.split('-')
    if (!startStr || !endStr) throw Error('Invalid range.')

    const start = parseInt(startStr)
    const end = parseInt(endStr)

    return [start, end]
  })
}

// Assumes ranges are sorted by starting value and that ranges cannot completely overlap
function mergeRange(ranges: Range[], rangeToMerge: Range) {
  let [mergeStart, mergeEnd] = rangeToMerge

  if (ranges.length === 0) {
    ranges.push(rangeToMerge)
    return
  }

  for (let i = 0; i < ranges.length; i += 1) {
    const range = ranges[i]
    if (!range) throw Error('Invalid range index')

    const [start, end] = range
  }
}

main()
