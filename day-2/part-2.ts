/*
 * Status: Solved
 * https://adventofcode.com/2025/day/2#part2
 */

const INPUT_FILE_PATH = './resources/input-2.txt'

async function main() {
  console.log('-- Running Day 2 Part 2 --')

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
  const maxSeqLength = idStr.length / 2

  for (let seqLength = 1; seqLength <= maxSeqLength; seqLength += 1) {
    const sequence = idStr.substring(0, seqLength)
    const numOfParts = idStr.length / seqLength

    let allPartsMatch = true
    for (let part = 1; part < numOfParts; part++) {
      const substring = idStr.substring(
        part * seqLength,
        (part + 1) * seqLength,
      )
      if (substring !== sequence) {
        allPartsMatch = false
        break
      }
    }

    if (allPartsMatch) return true
  }

  return false
}

main()
