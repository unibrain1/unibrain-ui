import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'

export type Tone = 'good' | 'info' | 'neutral' | 'bad'
const VARIANT = { good: 'default', info: 'secondary', neutral: 'outline', bad: 'destructive' } as const

/** State pill. Tone carries meaning (good, info, neutral, bad), never just color. */
export function StatusBadge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <Badge variant={VARIANT[tone]} className="font-medium">{children}</Badge>
}
