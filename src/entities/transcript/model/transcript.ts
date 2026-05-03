export type TranscriptEntry = {
  id: string
  speaker: string
  timestamp: string
  text: string
}

export function buildTranscriptPreview(items: TranscriptEntry[]) {
  return items.slice(0, 4)
}
