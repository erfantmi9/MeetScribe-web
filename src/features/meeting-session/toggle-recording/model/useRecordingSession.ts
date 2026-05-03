import { useState } from 'react'
import type { TranscriptEntry } from '@/entities/transcript'

type RecordingSession = {
  isRecording: boolean
  transcript: TranscriptEntry[]
  statusLabel: string
  durationLabel: string
  sessionTitle: string
  participants: number
  toggleRecording: () => void
}

const liveTranscript: TranscriptEntry[] = [
  {
    id: '1',
    speaker: 'Sara',
    timestamp: '09:41',
    text: 'Customer onboarding friction is highest before the first team invite.',
  },
  {
    id: '2',
    speaker: 'Omid',
    timestamp: '09:43',
    text: 'We should turn that into a checklist and surface it in the workspace.',
  },
  {
    id: '3',
    speaker: 'Niloofar',
    timestamp: '09:45',
    text: 'Action item: validate the activation flow with three pilot accounts this week.',
  },
]

const pausedTranscript: TranscriptEntry[] = [
  {
    id: '4',
    speaker: 'System',
    timestamp: 'Paused',
    text: 'Recording is paused. Resume when the discussion returns to decision making.',
  },
]

export function useRecordingSession(): RecordingSession {
  const [isRecording, setIsRecording] = useState(true)

  return {
    isRecording,
    transcript: isRecording ? liveTranscript : pausedTranscript,
    statusLabel: isRecording ? 'Recording live' : 'Recording paused',
    durationLabel: isRecording ? '18m 24s' : '18m 24s frozen',
    sessionTitle: 'Weekly product delivery sync',
    participants: 6,
    toggleRecording: () => {
      setIsRecording((current) => !current)
    },
  }
}
