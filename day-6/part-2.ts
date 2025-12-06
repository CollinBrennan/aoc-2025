/*
 * https://adventofcode.com/2025/day/6#part2
 * Status: Solved
 * Answer: 8486156119946
 */

type Problem = {
  operator: string
  operands: string[]
}

const INPUT_FILE_PATH = './resources/input-6.txt'

async function main() {
  console.log('-- Running Day 6 Part 2 --')

  const file = Bun.file(INPUT_FILE_PATH)
  const input = await file.text()

  const problems = getProblemsFromInput(input.split(/\n+/))
  const sum = problems.reduce(
    (total, problem) => total + solveProblem(problem),
    0,
  )

  console.log('Answer:', sum)
}

function getProblemsFromInput(input: string[]): Problem[] {
  const lastRow = input[input.length - 1]
  const colLengths = getColLengths(lastRow)
  const numOfCols = colLengths.length

  const problems: Problem[] = Array.from({ length: numOfCols }, () => ({
    operator: '',
    operands: [],
  }))

  for (let i = 0; i < input.length; i += 1) {
    const row = input[i]
    const isLastRow = i === input.length - 1
    const chunks = getChunks(row, colLengths)

    for (let j = 0; j < chunks.length; j += 1) {
      const chunk = chunks[j]

      if (isLastRow) problems[j].operator = chunk.trim()
      else
        for (let k = 0; k < chunk.length; k += 1) {
          const operand = problems[j].operands[k]
          const char = chunk[k]

          if (char !== ' ') {
            if (operand) problems[j].operands[k] = operand + char
            else problems[j].operands[k] = char
          }
        }
    }
  }

  return problems
}

function solveProblem(problem: Problem): number {
  const { operator, operands } = problem

  if (operator === '+')
    return operands.reduce((sum, num) => sum + parseInt(num), 0)

  if (operator === '*')
    return operands.reduce((product, num) => product * parseInt(num), 1)

  throw Error(`Invalid operator: ${operator}`)
}

function getColLengths(cols: string) {
  const colLengths = []

  let lastIndex = 0
  for (let i = 0; i < cols.length; i += 1) {
    const isFirstCol = i === 0
    const isLastCol = i === cols.length - 1
    const char = cols[i]

    if (isLastCol) {
      if (char === ' ') colLengths.push(i - lastIndex + 1)
      else colLengths.push(i - lastIndex, 1)
      return colLengths
    }

    if (!isFirstCol && char !== ' ') {
      colLengths.push(i - lastIndex - 1)
      lastIndex = i
    }
  }

  return colLengths
}

function getChunks(row: string, colLengths: number[]) {
  const chunks = []

  let prevIndex = 0
  for (let colLength of colLengths) {
    chunks.push(row.substring(prevIndex, prevIndex + colLength))
    prevIndex += colLength + 1
  }

  return chunks
}

main()
