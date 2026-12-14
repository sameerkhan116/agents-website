export const scenarios = [
  { name: 'Independent investigations', description: 'One agent traces a parser bug. Another checks an unrelated documentation issue. Separate files, no dependencies.', tasks: ['Trace parser', 'Check docs'], duration: [6, 4], overhead: 1, conflict: false },
  { name: 'A hidden collision', description: 'Two agents rewrite the same configuration file. Their task names differ, but the mutable resource is shared.', tasks: ['Update theme config', 'Update routing config'], duration: [6, 4], overhead: 1, conflict: true },
  { name: 'Tiny tasks, big overhead', description: 'Both tasks are independent, but setting up and coordinating agents costs more than the work itself.', tasks: ['Check a heading', 'Fix a label'], duration: [1, 1], overhead: 3, conflict: false },
]

export function calculateSchedule(index: number, parallel: boolean) {
  const scenario = scenarios[index]
  if (!scenario) throw new Error('Unknown scenario')
  const sequential = scenario.duration.reduce((sum, duration) => sum + duration, 0)
  return {
    safe: !(parallel && scenario.conflict),
    duration: parallel ? Math.max(...scenario.duration) + scenario.overhead : sequential,
    sequential,
    overhead: parallel ? scenario.overhead : 0,
  }
}
