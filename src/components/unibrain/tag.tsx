import type { ReactNode } from 'react'

/** Yellow uppercase category label, as used on unibrain.org. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-[2px] bg-tag px-1.5 py-0.5 text-[11px] font-semibold uppercase leading-none tracking-wide text-tag-foreground">
      {children}
    </span>
  )
}
