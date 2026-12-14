import { ArrowUpRight, Check, Plus, Sparkles } from 'lucide-react'
import CopyButton from './CopyButton'
import type { KitchenDraft } from '../data/types'
import { handleLocalLink } from '../lib/navigation'

export default function MiniBuilder({ draft, onChange, onOpenFull }: { draft: KitchenDraft; onChange: (draft: KitchenDraft) => void; onOpenFull: () => void }) {
  const { topic, ingredients } = draft
  const options = ['Plain English', 'An analogy', '3 sentences']
  const prompt = `${topic.trim() || '[Add your question]'}${ingredients.includes('Plain English') ? ' Explain it in plain English.' : ''}${ingredients.includes('An analogy') ? ' Use a playful analogy.' : ''}${ingredients.includes('3 sentences') ? ' Keep it to three sentences.' : ''}`
  function toggle(option: string) {
    onChange({ ...draft, ingredients: ingredients.includes(option) ? ingredients.filter(i => i !== option) : [...ingredients, option] })
  }
  return <div className="mini-builder">
    <div className="builder-card-header"><span className="builder-icon"><Sparkles size={18} /></span><span>The prompt kitchen</span><span className="live-label"><i />LIVE PREVIEW</span></div>
    <div className="mini-builder-body">
      <label htmlFor="hero-question" className="tiny-label">START WITH A LITTLE CURIOSITY</label>
      <input id="hero-question" maxLength={180} value={topic} onChange={e => onChange({ ...draft, topic: e.target.value })} />
      <span className="tiny-label ingredients-label">NOW, ADD YOUR INGREDIENTS</span>
      <div className="ingredients">{options.map((option, i) => <button key={option} className={`ingredient ingredient-${i} ${ingredients.includes(option) ? 'active' : ''}`} aria-pressed={ingredients.includes(option)} onClick={() => toggle(option)}>
        {ingredients.includes(option) ? <Check size={13} /> : <Plus size={13} />}{option}
      </button>)}</div>
      <div className="mini-output"><div className="output-heading"><span className="tiny-label">A LITTLE CLEARER ALREADY</span><CopyButton text={prompt} label="Copy" /></div><p aria-live="polite">{prompt}</p></div>
      <div className="mini-builder-footer"><span>No AI magic. Just a better ask.</span><a href="#/experiment/instruction-engineering-notebook" aria-label="Open the full prompt builder" onClick={event => handleLocalLink(event, onOpenFull)}>Full experiment <ArrowUpRight size={14} /></a></div>
    </div>
    <div className="try-me" aria-hidden="true"><span>go on, mix it up</span><svg width="48" height="35" viewBox="0 0 48 35" fill="none"><path d="M3 2c29 0 39 11 31 28m-6-10 6 11 11-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
  </div>
}
