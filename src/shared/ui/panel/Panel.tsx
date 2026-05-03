import type { PropsWithChildren } from 'react'

type PanelProps = PropsWithChildren<{
  className?: string
  padded?: boolean
}>

export function Panel({ children, className = '', padded = false }: PanelProps) {
  const panelClassName = ['panel', padded ? 'panel-padded' : '', className]
    .filter(Boolean)
    .join(' ')

  return <section className={panelClassName}>{children}</section>
}
