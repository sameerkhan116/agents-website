import { expect, it } from 'vitest'
import { calculateSchedule } from './schedule'

it('accounts for independence, shared-state conflicts and coordination cost', () => {
  expect(calculateSchedule(0, true)).toMatchObject({ safe: true, duration: 7, sequential: 10 })
  expect(calculateSchedule(1, true).safe).toBe(false)
  expect(calculateSchedule(1, false)).toMatchObject({ safe: true, duration: 10 })
  expect(calculateSchedule(2, true).duration).toBeGreaterThan(calculateSchedule(2, false).duration)
  expect(() => calculateSchedule(99, true)).toThrow('Unknown scenario')
})
