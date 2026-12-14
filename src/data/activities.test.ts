import { describe, expect, it } from 'vitest'
import { activities, validateActivities } from './activities'
import { catalog } from './catalog'

describe('consequential activities', () => {
  it('gives every source entry a complete activity', () => {
    expect(Object.keys(activities).sort()).toEqual(catalog.map(e => e.id).sort())
    expect(() => validateActivities(catalog.map(e => e.id), activities)).not.toThrow()
    expect(new Set(Object.values(activities).map(a => a.type)).size).toBe(5)
  })

  it('rejects missing and inert activities rather than silently passing coverage', () => {
    expect(() => validateActivities(['missing'], activities)).toThrow('missing')
    expect(() => validateActivities(['bad'], { bad: { type: 'decision', title: 'Bad', scenario: 'Test', context: 'Test', choices: [] } })).toThrow('bad')
    expect(() => validateActivities(['bad'], { bad: { type: 'sequence', title: 'Bad', scenario: 'Test', steps: ['Same', 'Same'], explanation: 'Test' } })).toThrow('bad')
  })
})
