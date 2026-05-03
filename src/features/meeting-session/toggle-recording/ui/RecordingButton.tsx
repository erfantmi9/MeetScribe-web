type RecordingButtonProps = {
  isRecording: boolean
  onToggle: () => void
}

export function ToggleRecordingButton({
  isRecording,
  onToggle,
}: RecordingButtonProps) {
  return (
    <button
      type="button"
      className={`recording-button ${isRecording ? 'is-live' : 'is-idle'}`}
      onClick={onToggle}
    >
      <span className="recording-dot" aria-hidden="true" />
      {isRecording ? 'Pause recording' : 'Resume recording'}
    </button>
  )
}
