import type { TranscriptEntry } from '../model/transcript'
import { Panel } from '@/shared/ui/panel/Panel'

type TranscriptPanelProps = {
  items: TranscriptEntry[]
}

export function TranscriptPanel({ items }: TranscriptPanelProps) {
  return (
    <Panel padded>
      <div className="transcript-header">
        <div>
          <p className="eyebrow">Transcript preview</p>
          <h2 className="panel-title">Latest conversation turns</h2>
        </div>
      </div>

      <div className="transcript-list">
        {items.map((item) => (
          <article key={item.id} className="transcript-item">
            <div className="transcript-meta">
              <strong>{item.speaker}</strong>
              <span>{item.timestamp}</span>
            </div>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </Panel>
  )
}
