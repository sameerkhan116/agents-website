import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown, Clock3, Code2, ExternalLink, Layers3, Search, Shuffle, SlidersHorizontal, Sparkles, X } from 'lucide-react'
import { catalog, categories, featuredIds, repositories, searchCatalog, sourceUrl } from './data/catalog'
import { activities } from './data/activities'
import type { Collection, Entry, KitchenDraft } from './data/types'
import Illustration from './components/Illustration'
import MiniBuilder from './components/MiniBuilder'
import ActivityRenderer from './components/ActivityRenderer'
import CopyButton from './components/CopyButton'
import { captureGalleryOrigin, handleLocalLink, navigateExperiment, navigateGallery, readGalleryOrigin } from './lib/navigation'
import './App.css'

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function Wordmark() {
  return <a className="wordmark" href="#/" aria-label="Agent Fun home"><span className="brand-symbol"><Sparkles size={21} strokeWidth={2.2} /></span>agent<span className="brand-dot">.</span>fun<span className="beta-tag">a little AI playground</span></a>
}

function ExperimentCard({ entry, featured = false, number, onNavigate }: { entry: Entry; featured?: boolean; number?: number; onNavigate?: (id: string) => void }) {
  return <a className={`experiment-card ${featured ? 'featured-card' : ''}`} href={`#/experiment/${entry.id}`} data-entry={entry.id} onClick={event => { if (onNavigate) handleLocalLink(event, () => onNavigate(entry.id)) }}>
    <div className={`card-art tone-${entry.tone}`}>
      <span className="art-category">{entry.collection === 'skills' ? <Code2 size={12} /> : <Sparkles size={12} />}{entry.collection === 'skills' ? 'AGENT SKILL' : 'PROMPT TECHNIQUE'}</span>
      {number !== undefined && <span className="card-number">0{number}</span>}
      <Illustration kind={entry.art} />
      {featured && <span className="play-bubble"><ArrowUpRight size={20} /></span>}
    </div>
    <div className="card-content"><div className="card-title-row"><h3>{entry.title}</h3>{!featured && <ArrowUpRight size={17} />}</div><p>{entry.description}</p><div className="card-meta"><span>{entry.level}</span><span className="meta-dot" /><span><Clock3 size={12} />{entry.minutes} min</span>{featured && <span className="card-action">Let's try it <ArrowRight size={14} /></span>}</div></div>
  </a>
}

function Gallery({ params, kitchen, onKitchenChange, onOpenFull, onNavigate }: { params: URLSearchParams; kitchen: KitchenDraft; onKitchenChange: (draft: KitchenDraft) => void; onOpenFull: () => void; onNavigate: (id: string) => void }) {
  const [filtersOpen, setFiltersOpen] = useState(false)
  const collection = ['skills', 'prompts'].includes(params.get('collection') || '') ? params.get('collection')! : 'all'
  const query = params.get('q') || ''
  const category = params.get('category') || ''
  const entries = searchCatalog(query, collection, category)
  const isFiltering = !!query || collection !== 'all' || !!category
  const groupCategories = collection === 'all' ? [] : categories[collection as Collection]

  function updateFilters(values: Record<string, string>, replace = false) {
    const updated = new URLSearchParams(params)
    for (const [key, value] of Object.entries(values)) {
      if (value) updated.set(key, value)
      else updated.delete(key)
    }
    const next = `#/${updated.size ? `?${updated}` : ''}`
    if (replace) {
      window.history.replaceState(window.history.state, '', next)
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    }
    else window.location.hash = next
  }
  function surprise() {
    const pool = entries.length ? entries : catalog
    onNavigate(pool[Math.floor(Math.random() * pool.length)].id)
  }
  return <>
    <section className="hero wrapper" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={16} className="little-star" />LESS READING. MORE AHA.</div>
        <h1 id="hero-title">Big ideas.<br />Little <span className="playful-word">experiments.<svg viewBox="0 0 450 18" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12Q180-2 445 9M9 16Q220 4 421 15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg></span></h1>
        <p>A hands-on playground for working better with AI.<br className="desktop-break" /> Tinker with prompts. Give your agents superpowers.<br className="desktop-break" /> Learn something by actually doing it.</p>
        <div className="hero-actions"><button className="button dark" onClick={() => document.getElementById('explore')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>Find your next aha <ArrowDown size={16} /></button><button className="text-button surprise-hero" onClick={surprise}><Shuffle size={16} />Surprise me</button></div>
        <div className="hero-footnote"><span className="tiny-avatars"><i /><i /><i /></span><span><strong>37</strong> little experiments. <strong>Zero</strong> sign-ups.</span></div>
      </div>
      <MiniBuilder draft={kitchen} onChange={onKitchenChange} onOpenFull={onOpenFull} />
    </section>

    <section className="featured-section wrapper" aria-labelledby="featured-title">
      <div className="section-heading"><div><span className="tiny-label muted">PULL UP A CHAIR</span><h2 id="featured-title">A good place to start<span className="orange-dot">.</span></h2></div><span className="hand-note">pick one. follow your curiosity.<svg width="35" height="22" viewBox="0 0 35 22" fill="none" aria-hidden="true"><path d="M2 3q8 20 30 9m-8-4 9 3-4 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg></span></div>
      <div className="featured-grid">{featuredIds.map((id, i) => <ExperimentCard key={id} entry={catalog.find(e => e.id === id)!} featured number={i + 1} onNavigate={onNavigate} />)}</div>
    </section>

    <section className="explore-section wrapper" id="explore" aria-labelledby="explore-title">
      <div className="section-heading explore-heading"><div><span className="tiny-label muted">THE CURIOSITY COLLECTION</span><h2 id="explore-title">What will you play with?</h2><p>No right order. Follow what you're curious about.</p></div><button className="button light small surprise-button" onClick={surprise}><Shuffle size={15} />Surprise me</button></div>
      <div className="browse-toolbar">
        <div className="collection-tabs" aria-label="Collections">
          {[['all', 'Everything', 37], ['skills', 'Agent skills', 15], ['prompts', 'Prompt techniques', 22]].map(([value, label, count]) => <button key={value} aria-pressed={collection === value} onClick={() => { updateFilters({ collection: value === 'all' ? '' : String(value), category: '' }); setFiltersOpen(false) }}>{label}<span>{count}</span></button>)}
        </div>
        <label className="search-field"><Search size={16} /><span className="sr-only">Search experiments</span><input type="search" placeholder="Find a little inspiration..." value={query} onChange={event => updateFilters({ q: event.target.value }, true)} />{query && <button aria-label="Clear search" onClick={() => updateFilters({ q: '' }, true)}><X size={14} /></button>}</label>
      </div>
      <div className="filter-line"><span className="result-count" role="status">{entries.length} {entries.length === 1 ? 'experiment' : 'experiments'} to explore{query ? ` for "${query}"` : ''}</span><div className="filter-actions">{isFiltering && <button className="text-button clear-filter" onClick={() => updateFilters({ q: '', collection: '', category: '' })}>Reset filters <X size={12} /></button>}{collection !== 'all' && <button className="text-button category-toggle" aria-expanded={filtersOpen} aria-controls="category-filters" onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={13} />{category || 'Categories'}<ChevronDown size={13} /></button>}</div></div>
      {filtersOpen && collection !== 'all' && <div className="category-chips" id="category-filters"><button aria-pressed={!category} onClick={() => updateFilters({ category: '' })}>All categories</button>{groupCategories.map(group => <button key={group} aria-pressed={category === group} onClick={() => updateFilters({ category: group })}>{group}</button>)}</div>}
      {entries.length ? <div className="catalog-grid" data-testid="catalog">{entries.map(entry => <ExperimentCard key={entry.id} entry={entry} onNavigate={onNavigate} />)}</div> : <div className="empty-state"><Search size={30} /><h3>No experiments hiding here.</h3><p>Try a different word or clear your filters. Curiosity sometimes takes a detour.</p><button className="button dark small" onClick={() => updateFilters({ q: '', collection: '', category: '' })}>Show me everything <ArrowRight size={15} /></button></div>}
    </section>

    <section className="closing-note wrapper"><span className="closing-spark"><Sparkles size={25} /></span><h2>You don't have to be an expert.<br />Just a little curious.</h2><p>Small experiments. Useful ideas. Yours to take into the real world.</p><a className="text-button" href="#/experiment/using-superpowers" onClick={event => handleLocalLink(event, () => onNavigate('using-superpowers'))}>Not sure where to start? Start here <ArrowRight size={15} /></a></section>
  </>
}

function Experience({ entry, returnTo, onReturn, onNavigate, template, onTemplateChange, builderValues, onBuilderChange }: { entry: Entry; returnTo: string; onReturn: () => void; onNavigate: (id: string) => void; template: string; onTemplateChange: (value: string) => void; builderValues?: string[]; onBuilderChange: (values: string[]) => void }) {
  const activity = activities[entry.id]
  const related = catalog.filter(e => e.id !== entry.id && e.collection === entry.collection).sort((a, b) => Number(b.category === entry.category) - Number(a.category === entry.category)).slice(0, 3)
  return <main className="experience wrapper">
    <a className="text-button back-link" href={returnTo} onClick={event => handleLocalLink(event, onReturn)}><ArrowLeft size={15} />Back to the playground</a>
    <div className="experience-heading"><div><div className="entry-kicker"><span className={`collection-badge ${entry.collection}`}>{entry.collection === 'skills' ? <Code2 size={13} /> : <Sparkles size={13} />}{entry.collection === 'skills' ? 'AGENT SKILL' : 'PROMPT TECHNIQUE'}</span><span><Clock3 size={13} />{entry.minutes} MIN EXPERIMENT</span></div><h1 tabIndex={-1}>{entry.title}</h1><p>{entry.description}</p><div className="entry-tags"><span>{entry.category}</span><span>{entry.level}</span></div></div><div className={`experience-art tone-${entry.tone}`}><Illustration kind={entry.art} /></div></div>
    <div className="experience-layout">
      <section className="activity-panel" aria-labelledby="activity-title"><div className="panel-title"><span className="small-spark"><Sparkles size={17} /></span><div><span className="tiny-label muted">LEARNING BY DOING</span><h2 id="activity-title">{activity.type === 'schedule' ? 'A little teamwork experiment' : activity.title}</h2></div></div><ActivityRenderer activity={activity} builderValues={builderValues} onBuilderChange={onBuilderChange} /></section>
      <aside className="takeaway-panel"><span className="tiny-label muted">THE LITTLE BIG IDEA</span><h2>Take this with you.</h2><p className="takeaway"><span><Check size={17} /></span>{entry.takeaway}</p><h3>When it comes in handy</h3><p>{entry.use}</p><h3>A useful reality check</h3><p>{entry.limitation}</p><div className="source-note"><BookOpen size={16} /><span>Inspired by {entry.collection === 'skills' ? 'Jesse Vincent\'s Superpowers' : 'Nir Diamant\'s Prompt Engineering'}.<a href={sourceUrl(entry)} target="_blank" rel="noreferrer">Explore the original {entry.collection === 'skills' ? 'skill' : 'notebook'} <ArrowUpRight size={12} /></a></span></div></aside>
    </div>
    <section className="use-it-panel"><div><span className="tiny-label muted">FROM PLAYGROUND TO REAL WORLD</span><h2>{entry.collection === 'skills' ? 'Put the workflow to work.' : 'Make the prompt your own.'}</h2><p>{entry.collection === 'skills' ? 'An original example request, not the skill itself. Read the upstream instructions before installing or invoking a skill.' : 'An original starter template, not copied from the notebook. Replace the placeholders and adapt it to your task.'}</p>{entry.collection === 'skills' && <a className="text-button" href={`${repositories.skills}#installation`} target="_blank" rel="noreferrer">Upstream installation guide <ExternalLink size={13} /></a>}</div><div className="template-editor"><label htmlFor="usable-template" className="tiny-label">YOUR EDITABLE STARTING POINT</label><textarea id="usable-template" value={template} rows={5} onChange={event => onTemplateChange(event.target.value)} /><CopyButton text={template} /></div></section>
    <section className="related-section"><div className="section-heading"><h2>Follow that curiosity.</h2><a href="#/" className="text-button">All experiments <ArrowRight size={15} /></a></div><div className="featured-grid">{related.map(e => <ExperimentCard key={e.id} entry={e} onNavigate={onNavigate} />)}</div></section>
  </main>
}

function App() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash || '#/')
  const [path, query] = hash.slice(1).split('?')
  const params = new URLSearchParams(query)
  const entryId = path.startsWith('/experiment/') ? path.slice('/experiment/'.length) : null
  const entry = catalog.find(e => e.id === entryId)
  const aboutRef = useRef<HTMLDialogElement>(null)
  const [kitchen, setKitchen] = useState<KitchenDraft>({ topic: 'Why is the sky blue?', ingredients: ['Plain English'] })
  const [templates, setTemplates] = useState<Record<string, string>>({})
  const [builders, setBuilders] = useState<Record<string, string[]>>({})
  const gallery = readGalleryOrigin()
  const lastKitchenTransfer = useRef(JSON.stringify(kitchen))
  const previousPath = useRef(path)

  function navigateFromGallery(id: string) {
    navigateExperiment(id, captureGalleryOrigin())
  }
  function openFullBuilder() {
    const signature = JSON.stringify(kitchen)
    const hasDraft = !!builders['instruction-engineering-notebook']
    if (hasDraft && signature !== lastKitchenTransfer.current && !window.confirm('Replace your full-builder draft with these kitchen ingredients? Your existing builder edits will be replaced; the separate starter template will not change.')) return
    if (!hasDraft || signature !== lastKitchenTransfer.current) setBuilders(current => ({ ...current, 'instruction-engineering-notebook': [
      kitchen.topic,
      kitchen.ingredients.includes('Plain English') ? 'Use plain English for a general reader' : '',
      [kitchen.ingredients.includes('An analogy') ? 'Use a playful analogy' : '', kitchen.ingredients.includes('3 sentences') ? 'Keep it to three sentences' : ''].filter(Boolean).join('. '),
      '',
    ] }))
    lastKitchenTransfer.current = signature
    navigateFromGallery('instruction-engineering-notebook')
  }

  useEffect(() => {
    const origin = readGalleryOrigin()
    if (path !== previousPath.current) window.scrollTo(0, path === '/' && window.location.hash === origin.url ? origin.scroll : 0)
    previousPath.current = path
    document.title = entry ? `${entry.title} - agent.fun` : 'agent.fun - Big ideas. Little experiments.'
    if (entryId) document.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true })
  }, [path, entry, entryId])

  return <>
    <a className="skip-link" href="#main-content" onClick={e => { e.preventDefault(); document.getElementById('main-content')?.focus() }}>Skip to content</a>
    <header className="site-header wrapper"><Wordmark /><nav aria-label="Main navigation"><a href="#/" className={!entryId ? 'nav-active' : ''}>The playground</a><button onClick={() => aboutRef.current?.showModal()}>The idea <ArrowUpRight size={13} /></button><span className="nav-divider" /><a className="github-link" href={repositories.skills} target="_blank" rel="noreferrer" aria-label="Explore Superpowers on GitHub"><Code2 size={19} /></a></nav></header>
    <div id="main-content" tabIndex={-1}>{entryId ? entry ? <Experience key={entry.id} entry={entry} returnTo={gallery.url} onReturn={() => navigateGallery(gallery)} onNavigate={id => navigateExperiment(id, gallery)} template={templates[entry.id] ?? entry.template} onTemplateChange={value => setTemplates(current => ({ ...current, [entry.id]: value }))} builderValues={builders[entry.id]} onBuilderChange={values => setBuilders(current => ({ ...current, [entry.id]: values }))} /> : <main className="not-found wrapper"><h1>This experiment wandered off.</h1><p>That link does not match an experiment in this collection.</p><a className="button dark" href="#/">Back to the playground <ArrowRight size={15} /></a></main> : <main><Gallery params={params} kitchen={kitchen} onKitchenChange={setKitchen} onOpenFull={openFullBuilder} onNavigate={navigateFromGallery} /></main>}</div>
    <footer className="site-footer wrapper"><div><Wordmark /><p>A small corner of the internet for a little AI curiosity.</p></div><div className="footer-links"><span>BUILT ON GOOD IDEAS</span><a href={repositories.skills} target="_blank" rel="noreferrer">Superpowers <ArrowUpRight size={13} /></a><a href={repositories.prompts} target="_blank" rel="noreferrer">Prompt Engineering <ArrowUpRight size={13} /></a><button onClick={() => aboutRef.current?.showModal()}>About & credits <ArrowUpRight size={13} /></button></div><span className="footer-note"><span className="status-dot" />Free to explore. Made for humans.</span></footer>
    <dialog ref={aboutRef} className="about-dialog" aria-label="About agent.fun" onClick={e => { if (e.target === e.currentTarget) aboutRef.current?.close() }}>
      <button className="dialog-close" onClick={() => aboutRef.current?.close()} aria-label="Close about"><X size={20} /></button>
      <span className="brand-symbol"><Sparkles size={22} /></span><h2>A little less theory.<br />A little more tinkering.</h2><p>agent.fun is an independent, interactive guide to agent workflows and prompt-engineering techniques. No account, no API key, no live model calls. Your inputs stay in this page.</p>
      <h3>Good ideas have roots.</h3><p>The catalog links to 15 skills from <a href={repositories.skills} target="_blank" rel="noreferrer">Jesse Vincent's Superpowers</a> and 22 tutorials from <a href={repositories.prompts} target="_blank" rel="noreferrer">Nir Diamant's Prompt Engineering</a>. Our examples, illustrations and exercises are independently authored.</p>
      <p>Experiments use fictional scenarios and illustrative outputs, not live model responses. They demonstrate an idea, not a guarantee of reliability. This project is not affiliated with or endorsed by either author or Neal.fun.</p>
      <p className="license-disclosure">Superpowers is MIT licensed. The Prompt Engineering repository has a custom non-commercial license; commercial adaptations require the author's written permission. Follow the source license when reusing its material.</p>
      <button className="button dark small" onClick={() => aboutRef.current?.close()}>Back to playing <Layers3 size={15} /></button>
    </dialog>
  </>
}

export default App
