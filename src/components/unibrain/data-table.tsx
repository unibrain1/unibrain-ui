import { useMemo, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { EmptyState } from './empty-state'

export type Column<T> = {
  key: string
  header: string
  /** Render the cell. Defaults to String(row[key]). */
  cell?: (row: T) => ReactNode
  /** Value used for sorting. Omit to make the column unsortable. */
  sortValue?: (row: T) => string | number
  align?: 'right'
  /** Hide this column below a breakpoint. */
  hideBelow?: 'sm' | 'md'
}

type Props<T> = {
  columns: Column<T>[]
  rows: T[]
  getRowId: (row: T) => string | number
  onRowClick?: (row: T) => void
  initialSort?: { key: string; dir: 1 | -1 }
  /** Rows per page. Pagination appears only when there are more rows than this. Default 25. */
  pageSize?: number
  emptyTitle?: string
  emptyHint?: string
}

const HIDE = { sm: 'hidden sm:table-cell', md: 'hidden md:table-cell' } as const

/** Sortable, paged table for long lists. Sort and filter happen in memory, which is fine up to a few thousand rows. */
export function DataTable<T>({
  columns, rows, getRowId, onRowClick, initialSort, pageSize = 25,
  emptyTitle = 'Nothing to show', emptyHint = 'Try clearing a filter.',
}: Props<T>) {
  const [sort, setSort] = useState(initialSort)
  const [page, setPage] = useState(0)

  const sorted = useMemo(() => {
    const col = columns.find((c) => c.key === sort?.key)
    if (!col?.sortValue || !sort) return rows
    const get = col.sortValue
    return [...rows].sort((a, b) => {
      const av = get(a), bv = get(b)
      return (av < bv ? -1 : av > bv ? 1 : 0) * sort.dir
    })
  }, [rows, columns, sort])

  const pages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const current = Math.min(page, pages - 1)
  const visible = sorted.slice(current * pageSize, current * pageSize + pageSize)

  const toggle = (key: string) => {
    setPage(0)
    setSort((s) => (s?.key === key ? { key, dir: (s.dir * -1) as 1 | -1 } : { key, dir: 1 }))
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((c) => {
                const active = sort?.key === c.key
                return (
                  <TableHead
                    key={c.key}
                    className={`${c.align === 'right' ? 'text-right' : ''} ${c.hideBelow ? HIDE[c.hideBelow] : ''}`}
                    aria-sort={active ? (sort!.dir === 1 ? 'ascending' : 'descending') : 'none'}
                  >
                    {c.sortValue ? (
                      <button type="button" onClick={() => toggle(c.key)} className={`inline-flex items-center gap-1 hover:text-foreground ${c.align === 'right' ? 'flex-row-reverse' : ''}`}>
                        {c.header}
                        {active && (sort!.dir === 1 ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />)}
                      </button>
                    ) : c.header}
                  </TableHead>
                )
              })}
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((row) => (
              <TableRow
                key={getRowId(row)}
                className={onRowClick ? 'cursor-pointer' : ''}
                tabIndex={onRowClick ? 0 : undefined}
                onClick={() => onRowClick?.(row)}
                onKeyDown={(e) => { if (onRowClick && e.key === 'Enter') onRowClick(row) }}
              >
                {columns.map((c) => (
                  <TableCell key={c.key} className={`${c.align === 'right' ? 'text-right tabular-nums' : ''} ${c.hideBelow ? HIDE[c.hideBelow] : ''}`}>
                    {c.cell ? c.cell(row) : String((row as Record<string, unknown>)[c.key] ?? '')}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {sorted.length === 0 && <EmptyState title={emptyTitle} hint={emptyHint} />}
      {sorted.length > pageSize && (
        <div className="flex items-center justify-between border-t px-4 py-2 text-xs text-muted-foreground">
          <span className="tabular-nums">{current * pageSize + 1} to {Math.min(sorted.length, (current + 1) * pageSize)} of {sorted.length}</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="h-7" disabled={current === 0} onClick={() => setPage(current - 1)}>Previous</Button>
            <Button variant="outline" size="sm" className="h-7" disabled={current >= pages - 1} onClick={() => setPage(current + 1)}>Next</Button>
          </div>
        </div>
      )}
    </div>
  )
}
