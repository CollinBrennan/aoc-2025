/*
 * https://adventofcode.com/2025/day/6
 * Status: Solved
 * Answer: 4951502530386
 */

type Problem = {
  operator: string
  operands: number[]
}

const INPUT_FILE_PATH = './resources/input-6.txt'

async function main() {
  console.log('-- Running Day 6 Part 1 --')

  const file = Bun.file(INPUT_FILE_PATH)
  const input = await file.text()

  const problems = getProblemsFromInput(input.trim().split(/\n+/))
  const sum = problems.reduce(
    (total, problem) => total + solveProblem(problem),
    0,
  )

  console.log('Answer:', sum)
}

function getProblemsFromInput(input: string[]): Problem[] {
  const colLength = input[0].trim().split(/\s+/).length

  const problems: Problem[] = Array.from({ length: colLength }, () => ({
    operator: '',
    operands: [],
  }))

  for (let row = 0; row < input.length; row += 1) {
    const isLastRow = row === input.length - 1
    const cols = input[row].trim().split(/\s+/)

    for (let col = 0; col < colLength; col += 1) {
      if (isLastRow) problems[col].operator = cols[col]
      else problems[col].operands.push(parseInt(cols[col]))
    }
  }

  return problems
}

function solveProblem(problem: Problem): number {
  const { operator, operands } = problem

  if (operator === '+') return operands.reduce((sum, num) => sum + num, 0)
  if (operator === '*')
    return operands.reduce((product, num) => product * num, 1)

  throw Error(`Invalid operator: ${operator}`)
}

main()
