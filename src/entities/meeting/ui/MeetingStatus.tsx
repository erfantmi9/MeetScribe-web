import type { MeetingStatusTone } from '../model/meeting'

type MeetingStatusProps = {
  label: string
  tone: MeetingStatusTone
  participants: number
  durationLabel: string
}

export function MeetingStatus({
  label,
  tone,
  participants,
  durationLabel,
}: MeetingStatusProps) {
  return (
    <div className="meeting-status">
      <div className={`status-pill ${tone}`}>
        <span className="status-pulse" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <dl className="status-details">
        <div>
          <dt>Participants</dt>
          <dd>{participants}</dd>
        </div>
        <div>
          <dt>Elapsed</dt>
          <dd>{durationLabel}</dd>
        </div>
      </dl>
    </div>
  )
}
