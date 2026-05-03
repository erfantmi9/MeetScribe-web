import { ToggleRecordingButton, useRecordingSession } from '@/features/meeting-session/toggle-recording'
import { MeetingStatus, type MeetingStatusTone } from '@/entities/meeting'
import { TranscriptPanel, buildTranscriptPreview } from '@/entities/transcript'
import { Badge } from '@/shared/ui/badge/Badge'
import { Page } from '@/shared/ui/page/Page'
import { Panel } from '@/shared/ui/panel/Panel'

export function MeetingDashboard() {
  const {
    isRecording,
    transcript,
    statusLabel,
    durationLabel,
    sessionTitle,
    participants,
    toggleRecording,
  } = useRecordingSession()

  const statusTone: MeetingStatusTone = isRecording ? 'live' : 'idle'
  const transcriptPreview = buildTranscriptPreview(transcript)

  return (
    <Page>
      <section className="hero-section">
        <div>
          <Badge label="Meeting Assistant" tone="info" />
          <h1 className="hero-title">Run meetings from one operational surface.</h1>
          <p className="hero-copy">
            Start recording, watch the live session status, and keep the latest
            transcript moments visible to the team.
          </p>
        </div>
        <Panel className="hero-card" padded>
          <p className="eyebrow">Current session</p>
          <h2 className="session-title">{sessionTitle}</h2>
          <div className="session-meta">
            <MeetingStatus
              label={statusLabel}
              tone={statusTone}
              participants={participants}
              durationLabel={durationLabel}
            />
          </div>
          <ToggleRecordingButton
            isRecording={isRecording}
            onToggle={toggleRecording}
          />
        </Panel>
      </section>

      <section className="dashboard-grid">
        <Panel padded>
          <p className="eyebrow">Operator summary</p>
          <ul className="summary-list">
            <li>Capture discussion state without leaving the meeting screen.</li>
            <li>Expose recording status as a dedicated feature-level action.</li>
            <li>Keep transcript rendering inside the transcript entity boundary.</li>
          </ul>
        </Panel>

        <TranscriptPanel items={transcriptPreview} />
      </section>
    </Page>
  )
}
