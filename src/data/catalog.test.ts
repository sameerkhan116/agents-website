import { describe, expect, it } from 'vitest'
import { catalog, categories, searchCatalog, sourceUrl } from './catalog'
import inventory from './source-inventory.json'

describe('source-backed catalog', () => {
  it('covers the independently captured pinned inventories exactly once', () => {
    for (const collection of ['skills', 'prompts'] as const) {
      expect(catalog.filter(e => e.collection === collection).map(e => e.id).sort()).toEqual([...inventory[collection]].sort())
    }
    expect(new Set(catalog.map(e => e.id)).size).toBe(37)
    for (const entry of catalog) {
      expect(categories[entry.collection]).toContain(entry.category)
      expect(sourceUrl(entry)).toContain(entry.sourceFile)
    }
  })

  it('combines search words, collection and category filters', () => {
    expect(searchCatalog('code review', 'skills', 'Review & Feedback')).toHaveLength(2)
    expect(searchCatalog('self consistency', 'prompts', '')[0].id).toBe('self-consistency')
    expect(searchCatalog('systematic', 'prompts', '')).toEqual([])
    expect(searchCatalog('not-an-existing-technique', 'all', '')).toEqual([])
  })

  it('finds the original technique names behind playful experiment titles', () => {
    expect(searchCatalog('chain of thought', 'prompts', '').map(e => e.id)).toEqual(['cot-prompting'])
    expect(searchCatalog('effectiveness evaluation', 'prompts', '').map(e => e.id)).toEqual(['evaluating-prompt-effectiveness'])
    expect(searchCatalog('TDD', 'skills', '').map(e => e.id)).toEqual(['test-driven-development'])
  })
})
