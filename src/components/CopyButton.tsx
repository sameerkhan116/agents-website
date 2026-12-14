import { useEffect, useRef, useState } from 'react'
import { Check, Copy, X } from 'lucide-react'

function CopyControl({ text, label }: { text: string; label: string }) {
  const [result, setResult] = useState<{ text: string; status: 'copied' | 'failed' } | null>(null)
  const status = result?.text === text ? result.status : 'idle'
  const manualRef = useRef<HTMLTextAreaElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (status === 'failed') {
      manualRef.current?.focus()
      manualRef.current?.select()
    }
  }, [result, status])
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setResult({ text, status: 'copied' })
    } catch {
      setResult({ text, status: 'failed' })
    }

  }
  return <span className="copy-control">
    <button ref={buttonRef} className="copy-button" onClick={copy} disabled={!text.trim()}>
      {status === 'copied' ? <Check size={15} /> : <Copy size={15} />}
      {status === 'copied' ? 'Copied!' : label}
    </button>
    <span className="copy-status" role="status">{status === 'failed' ? 'Clipboard unavailable. Copy the selected text manually.' : ''}</span>
    {status === 'failed' && <span className="manual-copy-panel"><span className="manual-copy-heading"><span>Press Cmd+C or Ctrl+C to copy.</span><button aria-label="Close manual copy" onClick={() => { setResult(null); buttonRef.current?.focus() }}><X size={14} /></button></span><textarea ref={manualRef} readOnly aria-label="Prompt for manual copying" value={text} rows={4} /></span>}
  </span>
}

export default function CopyButton({ text, label = 'Copy prompt' }: { text: string; label?: string }) {
  return <CopyControl key={text} text={text} label={label} />
}
