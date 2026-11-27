import type { ReactNode } from 'react'
import { Starburst } from './starburst'

/** Shown when a table or list has nothing to display. Say what to do next. */
export function EmptyState({ title, hint, action }: { title: string; hint?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 py-12 text-center">
      <Starburst size={36} className="text-tangerine" />
      <p className="font-heading text-lg font-bold">{title}</p>
      {hint && <p className="max-w-sm text-muted-foreground">{hint}</p>}
      {action}
    </div>
  )
}
