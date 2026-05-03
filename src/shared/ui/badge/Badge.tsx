type BadgeProps = {
  label: string
  tone?: 'info' | 'neutral'
}

export function Badge({ label, tone = 'neutral' }: BadgeProps) {
  return <span className={`badge badge-${tone}`}>{label}</span>
}
