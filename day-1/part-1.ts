/*
 * Status: Solved
 * https://adventofcode.com/2025/day/1#part2
 */

const INPUT_FILE_PATH = './resources/input-1.txt'
const STARTING_STEP = 50
const MAX_STEP = 99

async function main() {
  console.log('-- Running Day 1 Part 1 --')

  const file = Bun.file(INPUT_FILE_PATH)
  const text = await file.text()
  const rotations = text.trim().split(/\s+/)

  let step = STARTING_STEP
  let numOfZeros = 0
  for (const rotation of rotations) {
    const int = getIntFromRotation(rotation)
    const newStep = rotate(step, int)

    // console.log(`Rotation: ${rotation}, From: ${step} To: ${newStep}`)

    step = newStep
    if (step === 0) numOfZeros += 1
  }

  console.log('Answer: ', numOfZeros)
}

function getIntFromRotation(rotation: string): number {
  // Right rotation is positive, left is negative
  const sign = rotation[0] === 'R' ? 1 : -1
  const numOfSteps = parseInt(rotation.slice(1))

  return sign * numOfSteps
}

function rotate(currentStep: number, rotation: number): number {
  let newStep = (currentStep + rotation) % (MAX_STEP + 1)

  // Handle negative wrap-around
  if (newStep < 0) newStep += MAX_STEP + 1

  return newStep
}

main()
