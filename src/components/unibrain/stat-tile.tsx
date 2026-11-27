import NumberFlow from '@number-flow/react'
import { Card, CardContent } from '@/components/ui/card'

type Tone = 'accent' | 'teal' | 'tangerine' | 'mustard'
const TAB: Record<Tone, string> = { accent: 'bg-primary', teal: 'bg-teal', tangerine: 'bg-tangerine', mustard: 'bg-tag' }

type Props = { label: string; value: number; sub?: string; suffix?: string; decimals?: number; tone?: Tone }

/** Summary number with animated change and a flat color tab. Vary the tone across a row of tiles. */
export function StatTile({ label, value, sub, suffix, decimals = 0, tone = 'accent' }: Props) {
  return (
    <Card className="overflow-hidden shadow-none">
      <div className={`h-1.5 ${TAB[tone]}`} />
      <CardContent className="p-4">
        <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">{label}</p>
        <p className="font-display text-4xl font-normal leading-tight tabular-nums">
          <NumberFlow value={value} format={{ maximumFractionDigits: decimals, minimumFractionDigits: decimals }} />
          {suffix && <span className="ml-0.5 font-heading text-lg font-semibold text-muted-foreground">{suffix}</span>}
        </p>
        {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
      </CardContent>
    </Card>
  )
}
