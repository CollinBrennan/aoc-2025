/*
 * Status: Solved
 * https://adventofcode.com/2025/day/2
 */

const INPUT_FILE_PATH = './resources/input-2.txt'

async function main() {
  console.log('-- Running Day 2 Part 1 --')

  const file = Bun.file(INPUT_FILE_PATH)
  const ranges = await file.text()

  const ids = getIdsFromInput(ranges.trim())
  const invalidIds = ids.filter(isIdInvalid)
  const sumOfInvalidIds = invalidIds.reduce((sum, id) => sum + id, 0)

  console.log('Answer: ', sumOfInvalidIds)
}

function getIdsFromInput(input: string): number[] {
  const ranges = input.split(',')

  let ids: number[] = []

  for (const range of ranges) {
    const [startIdStr, endIdStr] = range.split('-')

    if (!startIdStr || !endIdStr) throw new Error(`Invalid range: ${range}`)

    const startId = parseInt(startIdStr)
    const endId = parseInt(endIdStr)

    for (let id = startId; id <= endId; id++) ids.push(id)
  }

  return ids
}

function isIdInvalid(id: number): boolean {
  const idStr = id.toString()
  const first = idStr.substring(0, idStr.length / 2)
  const second = idStr.substring(idStr.length / 2)

  return first === second
}

main()
