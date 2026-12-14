export type Collection = 'skills' | 'prompts'
export type Art = 'blocks' | 'detective' | 'agents' | 'bulb' | 'steps' | 'flask' | 'chat' | 'target' | 'branch' | 'shield' | 'globe' | 'sliders'
export type Tone = 'peach' | 'lavender' | 'mint' | 'yellow' | 'blue' | 'pink'

export interface KitchenDraft {
  topic: string
  ingredients: string[]
}

export interface Entry {
  id: string
  title: string
  sourceTitle: string
  description: string
  collection: Collection
  category: string
  upstreamGroup: string
  sourceFile: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  minutes: number
  art: Art
  tone: Tone
  tags: string[]
  takeaway: string
  limitation: string
  use: string
  template: string
}

export interface Choice {
  label: string
  result: string
  explanation: string
  recommended?: boolean
}

export interface DecisionActivity {
  type: 'decision'
  title: string
  scenario: string
  context: string
  choices: Choice[]
}

export interface SequenceActivity {
  type: 'sequence'
  title: string
  scenario: string
  steps: string[]
  explanation: string
}

export interface BuilderActivity {
  type: 'builder'
  title: string
  scenario: string
  fields: { label: string; value: string; hint: string }[]
  explanation: string
}

export interface ScheduleActivity {
  type: 'schedule'
}

export interface InvestigationActivity extends Omit<DecisionActivity, 'type'> {
  type: 'investigation'
  evidence: { label: string; text: string }[]
}

export type Activity = DecisionActivity | SequenceActivity | BuilderActivity | ScheduleActivity | InvestigationActivity
