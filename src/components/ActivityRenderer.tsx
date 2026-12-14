import { useId, useState } from 'react'
import { ArrowDown, ArrowUp, Check, ChevronRight, FileSearch, RotateCcw, Sparkles } from 'lucide-react'
import type { Activity, BuilderActivity, DecisionActivity, InvestigationActivity, SequenceActivity } from '../data/types'
import CopyButton from './CopyButton'
import { calculateSchedule, scenarios } from '../lib/schedule'

function Decision({ activity }: { activity: DecisionActivity }) {
  const [selected, setSelected] = useState<number | null>(null)
  const choice = selected === null ? null : activity.choices[selected]
  return <div className="decision-activity">
    <div className="scenario-context"><span className="tiny-label">THE SCENARIO</span><p>{activity.context}</p></div>
    <p className="activity-question">{activity.scenario}</p>
    <div className="choices" aria-label="Possible next actions">
      {activity.choices.map((option, i) => <button key={option.label} className={`choice ${selected === i ? 'selected' : ''}`} aria-pressed={selected === i} onClick={() => setSelected(i)}>
        <span className="choice-letter">{String.fromCharCode(65 + i)}</span><span>{option.label}</span><ChevronRight size={17} />
      </button>)}
    </div>
    {choice && <div role="status" className={`activity-feedback ${choice.recommended ? 'positive' : 'reflect'}`}>
      <strong>{choice.recommended ? 'That follows the evidence.' : 'Here is what happens.'}</strong>
      <p className="consequence">{choice.result}</p><p>{choice.explanation}</p>
    </div>}
    <button className="text-button reset" onClick={() => setSelected(null)}><RotateCcw size={14} />Reset experiment</button>
  </div>
}

function Sequence({ activity }: { activity: SequenceActivity }) {
  const initial = () => [...activity.steps.slice(1), activity.steps[0]]
  const [steps, setSteps] = useState(initial)
  const [checked, setChecked] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const correct = steps.every((step, i) => step === activity.steps[i])
  function move(index: number, direction: number) {
    const updated = [...steps]
    ;[updated[index], updated[index + direction]] = [updated[index + direction], updated[index]]
    setSteps(updated)
    setChecked(false)
    setAnnouncement(`Moved ${steps[index]} to position ${index + direction + 1}`)
  }
  return <div className="sequence-activity">
    <p className="activity-question">{activity.scenario}</p>
    <p className="activity-instruction">Use the arrows to arrange the steps. Then check your workflow.</p>
    <ol className="sequence-list">{steps.map((step, i) => <li key={step}>
      <span className="step-number">{i + 1}</span><span>{step}</span>
      <span className="step-controls">
        <button aria-label={`Move ${step} up`} disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp size={16} /></button>
        <button aria-label={`Move ${step} down`} disabled={i === steps.length - 1} onClick={() => move(i, 1)}><ArrowDown size={16} /></button>
      </span>
    </li>)}</ol>
    <span className="sr-only" role="status">{announcement}</span>
    <button className="button dark small" onClick={() => setChecked(true)}>Check my workflow <Check size={15} /></button>
    {checked && <div className={`activity-feedback ${correct ? 'positive' : 'reflect'}`} role="status"><strong>{correct ? 'A workflow with a solid foundation.' : 'A dependency is out of order.'}</strong><p>{correct ? activity.explanation : `Start with: "${activity.steps[0]}". Ask which later step needs that evidence or input first.`}</p></div>}
    <button className="text-button reset" onClick={() => { setSteps(initial()); setChecked(false); setAnnouncement('Workflow reset') }}><RotateCcw size={14} />Reset experiment</button>
  </div>
}

function Builder({ activity, values, onChange }: { activity: BuilderActivity; values: string[]; onChange: (values: string[]) => void }) {
  const id = useId()
  const prompt = activity.fields.map((field, i) => `${field.label}: ${values[i].trim() || `[Add ${field.label.toLowerCase()}]`}`).join('\n\n')
  return <div className="builder-activity">
    <p className="activity-question">{activity.scenario}</p>
    <div className="builder-fields">{activity.fields.map((field, i) => <label key={field.label} htmlFor={`${id}-${i}`}>
      <span id={`${id}-${i}-label`}>{field.label}</span><input id={`${id}-${i}`} aria-labelledby={`${id}-${i}-label`} aria-describedby={`${id}-${i}-hint`} value={values[i]} maxLength={500} onChange={event => onChange(values.map((value, j) => i === j ? event.target.value : value))} /><small id={`${id}-${i}-hint`}>{field.hint}</small>
    </label>)}</div>
    <div className="prompt-output"><div className="output-heading"><span className="tiny-label">YOUR PROMPT, ASSEMBLED</span><CopyButton text={prompt} /></div><pre aria-live="polite">{prompt}</pre></div>
    <p className="activity-note"><Sparkles size={15} />{activity.explanation}</p>
    <button className="text-button reset" onClick={() => onChange(activity.fields.map(f => f.value))}><RotateCcw size={14} />Reset experiment</button>
  </div>
}

function Schedule() {
  const [index, setIndex] = useState(0)
  const [parallel, setParallel] = useState(true)
  const [ran, setRan] = useState(false)
  const scenario = scenarios[index]
  const result = calculateSchedule(index, parallel)
  return <div className="schedule-activity">
    <label className="field-label" htmlFor="schedule-scenario">Choose a little universe</label>
    <select id="schedule-scenario" value={index} onChange={event => { setIndex(Number(event.target.value)); setRan(false) }}>
      {scenarios.map((s, i) => <option value={i} key={s.name}>{s.name}</option>)}
    </select>
    <p className="activity-question">{scenario.description}</p>
    <div className="segmented scheduler-mode" aria-label="Execution mode">
      <button aria-pressed={!parallel} onClick={() => { setParallel(false); setRan(false) }}>One after another</button>
      <button aria-pressed={parallel} onClick={() => { setParallel(true); setRan(false) }}>In parallel</button>
    </div>
    <div className="timeline" aria-label="Illustrative task timeline">
      {scenario.tasks.map((task, i) => <div className="timeline-row" key={task}><span>{task}</span><div className="timeline-track"><div className={`timeline-bar lane-${i}`} style={{ width: `${scenario.duration[i] / 11 * 100}%`, marginLeft: `${!parallel && i === 1 ? scenario.duration[0] / 11 * 100 : 0}%` }}>{scenario.duration[i]} units</div></div></div>)}
      <small>Parallel coordination overhead: {scenario.overhead} {scenario.overhead === 1 ? 'unit' : 'units'}. Times are invented for this exercise.</small>
    </div>
    <button className="button dark small" onClick={() => setRan(true)}>Run the thought experiment <ChevronRight size={15} /></button>
    {ran && <div role="status" className={`activity-feedback ${result.safe && result.duration <= result.sequential ? 'positive' : 'reflect'}`}>
      <strong>{!result.safe ? 'Collision! Both agents edit the same resource.' : `${result.duration} illustrative time units`}</strong>
      <p>{!result.safe ? 'Different task names do not make work independent. Isolate the edits or run them sequentially.' : result.duration > result.sequential ? `Sequential work takes ${result.sequential} units. Here, coordination costs more than parallel execution saves.` : parallel ? `Sequential work takes ${result.sequential} units. Independent tasks can overlap; include the ${result.overhead}-unit coordination cost.` : 'No overlap means no shared-state collision. You still need to verify the combined result.'}</p>
      <p>This is a scheduling model, not an actual agent run or a real speed prediction.</p>
    </div>}
    <button className="text-button reset" onClick={() => { setIndex(0); setParallel(true); setRan(false) }}><RotateCcw size={14} />Reset experiment</button>
  </div>
}

function Investigation({ activity }: { activity: InvestigationActivity }) {
  const [inspected, setInspected] = useState<number[]>([])
  const [opened, setOpened] = useState<number[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [verified, setVerified] = useState(false)
  const choice = selected === null ? null : activity.choices[selected]
  return <div className="investigation-activity">
    <div className="scenario-context"><span className="tiny-label">THE CASE FILE</span><p>{activity.scenario}</p></div>
    <h3 className="investigation-step"><span>01</span>Follow the evidence</h3>
    <div className="evidence-grid">{activity.evidence.map((evidence, i) => <div className="evidence-card" key={evidence.label}>
      <button aria-expanded={opened.includes(i)} onClick={() => { setOpened(opened.includes(i) ? opened.filter(n => n !== i) : [...opened, i]); if (!inspected.includes(i)) setInspected([...inspected, i]) }}><FileSearch size={16} /><span>{evidence.label}</span>{inspected.includes(i) ? <Check size={14} /> : <ChevronRight size={14} />}</button>
      {opened.includes(i) && <pre>{evidence.text}</pre>}
    </div>)}</div>
    <h3 className="investigation-step"><span>02</span>Test a specific hypothesis</h3>
    <p className="activity-instruction">Inspect all three clues to unlock the hypothesis test. The next check should distinguish a cause from a guess.</p>
    <div className="choices">{activity.choices.map((option, i) => <button disabled={inspected.length < 3} key={option.label} className={`choice ${selected === i ? 'selected' : ''}`} aria-pressed={selected === i} onClick={() => { setSelected(i); setVerified(false) }}><span className="choice-letter">{String.fromCharCode(65 + i)}</span><span>{option.label}</span><ChevronRight size={16} /></button>)}</div>
    {choice && <div className={`activity-feedback ${choice.recommended ? 'positive' : 'reflect'}`} role="status"><strong>{choice.recommended ? 'The handoff is where it breaks.' : 'The evidence does not support that patch.'}</strong><p>{choice.result}</p><p>{choice.explanation}</p></div>}
    {choice?.recommended && <div className="verification-fixture"><h3 className="investigation-step"><span>03</span>Verify the result, not just the theory</h3><p className="activity-instruction">Change the authored fixture mapping to response.rate, then replay its expected calculation. No external code is executed.</p><button className="button dark small" onClick={() => setVerified(true)}>Replay the fix fixture <Check size={14} /></button>{verified && <div className="activity-feedback positive fixture-result" role="status"><strong>Fixture replay: the total is $90.</strong><p>100 - (100 x 0.1) = 90. The field mapping now carries the discount through. In real code, add and run a regression test for this behavior.</p></div>}</div>}
    <button className="text-button reset" onClick={() => { setInspected([]); setOpened([]); setSelected(null); setVerified(false) }}><RotateCcw size={14} />Reset experiment</button>
  </div>
}

export default function ActivityRenderer({ activity, builderValues, onBuilderChange }: { activity: Activity; builderValues?: string[]; onBuilderChange: (values: string[]) => void }) {
  if (activity.type === 'builder') return <Builder activity={activity} values={builderValues ?? activity.fields.map(f => f.value)} onChange={onBuilderChange} />
  if (activity.type === 'sequence') return <Sequence activity={activity} />
  if (activity.type === 'schedule') return <Schedule />
  if (activity.type === 'investigation') return <Investigation activity={activity} />
  return <Decision activity={activity} />
}
