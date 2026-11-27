// Example: the Sommelier cellar page built only from the UniBrain kit plus shadcn/ui primitives.
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { GlassWater, Minus, Plus, Search } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Toaster } from '@/components/ui/sonner'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import {
  Banner, AppNav, PageHeader, StatTile, Tag, StatusBadge, DataTable, DetailSheet, Starburst, type Column, type Tone,
} from '@/components/unibrain'
import { TOOLS } from '@/lib/tools'

const YEAR = 2026
type Kind = 'Red' | 'White' | 'Sparkling'
type Bottle = { id: number; name: string; producer: string; region: string; kind: Kind; vintage: number; from: number; to: number; qty: number; rack: string; notes: string }
type Window = 'Hold' | 'Ready' | 'Peak' | 'Past peak'

const SEED: Bottle[] = [
  { id: 1, name: 'Barolo Cannubi', producer: 'Giacomo Fenocchio', region: 'Piedmont, Italy', kind: 'Red', vintage: 2016, from: 2028, to: 2040, qty: 3, rack: 'A2', notes: 'Tar and rose petal, firm tannin. Needs a few more years.' },
  { id: 2, name: 'Pinot Noir Estate', producer: 'Domaine Drouhin', region: 'Willamette Valley, USA', kind: 'Red', vintage: 2021, from: 2028, to: 2036, qty: 6, rack: 'B1', notes: 'Bright cherry, forest floor. Still tight, give it time.' },
  { id: 3, name: 'Kabinett Riesling', producer: 'Dr. Loosen', region: 'Mosel, Germany', kind: 'White', vintage: 2018, from: 2021, to: 2028, qty: 2, rack: 'C3', notes: 'Lime and slate, light petrol note starting.' },
  { id: 4, name: 'Rioja Reserva', producer: 'La Rioja Alta', region: 'Rioja, Spain', kind: 'Red', vintage: 2015, from: 2022, to: 2032, qty: 4, rack: 'A4', notes: 'Dried cherry, cedar, vanilla. Classic profile.' },
  { id: 5, name: 'Champagne Brut', producer: 'Pierre Gimonnet', region: 'Champagne, France', kind: 'Sparkling', vintage: 2012, from: 2018, to: 2026, qty: 2, rack: 'D1', notes: 'Toasty brioche, citrus pith. Drink this year.' },
  { id: 6, name: 'Chardonnay Reserve', producer: 'Walter Scott', region: 'Willamette Valley, USA', kind: 'White', vintage: 2019, from: 2022, to: 2030, qty: 5, rack: 'C1', notes: 'Lemon curd, flint, restrained oak.' },
  { id: 7, name: 'Syrah', producer: 'Domaine Jamet', region: 'Northern Rhone, France', kind: 'Red', vintage: 2017, from: 2029, to: 2040, qty: 3, rack: 'A1', notes: 'Olive, black pepper, smoked meat. Hold.' },
  { id: 8, name: 'Brunello di Montalcino', producer: 'Biondi-Santi', region: 'Tuscany, Italy', kind: 'Red', vintage: 2013, from: 2023, to: 2040, qty: 2, rack: 'A3', notes: 'Sour cherry, leather, long finish.' },
  { id: 9, name: 'Sancerre', producer: 'Francois Cotat', region: 'Loire, France', kind: 'White', vintage: 2022, from: 2023, to: 2027, qty: 4, rack: 'C2', notes: 'Grapefruit, chalk, crisp acidity.' },
  { id: 10, name: 'Cabernet Sauvignon', producer: 'Ridge Monte Bello', region: 'Santa Cruz Mtns, USA', kind: 'Red', vintage: 2014, from: 2030, to: 2046, qty: 2, rack: 'B3', notes: 'Cassis, graphite, structured. Needs time.' },
  { id: 11, name: 'Vouvray Sec', producer: 'Domaine Huet', region: 'Loire, France', kind: 'White', vintage: 2010, from: 2015, to: 2024, qty: 1, rack: 'C4', notes: 'Honeyed quince, now fading. Open soon.' },
  { id: 12, name: 'Zinfandel Old Vine', producer: 'Turley', region: 'Napa, USA', kind: 'Red', vintage: 2019, from: 2022, to: 2029, qty: 7, rack: 'B2', notes: 'Blackberry jam, spice, generous.' },
]

const windowOf = (b: Bottle): Window => {
  if (YEAR < b.from) return 'Hold'
  if (YEAR > b.to) return 'Past peak'
  return Math.abs(YEAR - (b.from + b.to) / 2) <= 1.5 ? 'Peak' : 'Ready'
}
const TONE: Record<Window, Tone> = { Peak: 'good', Ready: 'info', Hold: 'neutral', 'Past peak': 'bad' }

function DrinkWindowBar({ b }: { b: Bottle }) {
  const span = b.to + 4 - b.vintage
  const pct = (y: number) => ((y - b.vintage) / span) * 100
  return (
    <div className="space-y-1.5">
      <div className="relative h-2 rounded-full bg-secondary" role="img" aria-label={`Drink window ${b.from} to ${b.to}`}>
        <div className="absolute inset-y-0 rounded-full bg-primary/70" style={{ left: `${pct(b.from)}%`, width: `${pct(b.to) - pct(b.from)}%` }} />
        <div className="absolute -top-1 h-4 w-0.5 bg-foreground" style={{ left: `${pct(YEAR)}%` }} />
      </div>
      <div className="flex justify-between text-xs tabular-nums text-muted-foreground"><span>{b.from}</span><span>Today {YEAR}</span><span>{b.to}</span></div>
    </div>
  )
}

export default function App() {
  const [bottles, setBottles] = useState(SEED)
  const [query, setQuery] = useState('')
  const [windowFilter, setWindowFilter] = useState<'all' | Window>('all')
  const [kind, setKind] = useState<'all' | Kind>('all')
  const [selected, setSelected] = useState<Bottle | null>(null)
  const [cmdOpen, setCmdOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [dark, setDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)
  const [draft, setDraft] = useState({ name: '', producer: '', vintage: '2020', qty: '1', kind: 'Red' as Kind })

  useEffect(() => {
    const el = document.documentElement
    el.dataset.app = 'sommelier'
    el.classList.toggle('dark', dark)
  }, [dark])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setCmdOpen((o) => !o) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const sum = (f: (b: Bottle) => boolean) => bottles.filter(f).reduce((n, b) => n + b.qty, 0)
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return bottles.filter((b) =>
      (kind === 'all' || b.kind === kind) && (windowFilter === 'all' || windowOf(b) === windowFilter) &&
      (!q || `${b.name} ${b.producer} ${b.region} ${b.vintage}`.toLowerCase().includes(q)))
  }, [bottles, query, windowFilter, kind])
  const soon = useMemo(() => bottles.filter((b) => ['Peak', 'Past peak'].includes(windowOf(b))).sort((a, b) => a.to - b.to).slice(0, 4), [bottles])

  const openBottle = (b: Bottle) => {
    setBottles((l) => l.map((x) => (x.id === b.id ? { ...x, qty: x.qty - 1 } : x)).filter((x) => x.qty > 0))
    setSelected((s) => (s && s.id === b.id ? (b.qty > 1 ? { ...b, qty: b.qty - 1 } : null) : s))
    toast(`Opened ${b.name} ${b.vintage}`, {
      description: `${b.qty - 1} left in the cellar.`,
      action: { label: 'Undo', onClick: () => setBottles((l) => (l.some((x) => x.id === b.id) ? l.map((x) => (x.id === b.id ? { ...x, qty: x.qty + 1 } : x)) : [...l, { ...b, qty: 1 }])) },
    })
  }

  const addBottle = () => {
    const vintage = parseInt(draft.vintage, 10)
    if (!draft.name.trim() || !vintage) { toast.error('Add a name and a vintage year'); return }
    const nb: Bottle = { id: Date.now(), name: draft.name.trim(), producer: draft.producer.trim() || 'Unknown producer', region: 'Not set', kind: draft.kind, vintage, from: vintage + 3, to: vintage + 12, qty: Math.max(1, parseInt(draft.qty, 10) || 1), rack: 'Unassigned', notes: 'No notes yet.' }
    setBottles((l) => [nb, ...l]); setAddOpen(false)
    setDraft({ name: '', producer: '', vintage: '2020', qty: '1', kind: 'Red' })
    toast.success(`Added ${nb.name} ${nb.vintage}`)
  }

  const columns: Column<Bottle>[] = [
    { key: 'name', header: 'Wine', sortValue: (b) => b.name, cell: (b) => (<><div className="font-medium leading-tight">{b.name}</div><div className="text-xs text-muted-foreground">{b.producer}</div></>) },
    { key: 'region', header: 'Region', hideBelow: 'md', cell: (b) => <span className="text-muted-foreground">{b.region}</span> },
    { key: 'vintage', header: 'Vintage', sortValue: (b) => b.vintage },
    { key: 'window', header: 'Window', cell: (b) => <StatusBadge tone={TONE[windowOf(b)]}>{windowOf(b)}</StatusBadge> },
    { key: 'to', header: 'Drink by', sortValue: (b) => b.to },
    { key: 'rack', header: 'Rack', hideBelow: 'sm' },
    { key: 'qty', header: 'Qty', align: 'right', sortValue: (b) => b.qty },
  ]

  const tool = TOOLS.sommelier
  return (
    <>
      <Banner tool={tool.name} tagline={tool.tagline} />
      <AppNav
        label="Sommelier" items={['Cellar', 'Wishlist', 'Tasting notes', 'Racks', 'Reports']} active="Cellar"
        onNavigate={(i) => i !== 'Cellar' && toast(`${i} is not part of this sample`)}
        tools={Object.entries(TOOLS).map(([id, t]) => ({ id, name: t.name }))}
        onSwitchTool={(id) => id !== 'sommelier' && toast(`${TOOLS[id as keyof typeof TOOLS].name} is not part of this sample`)}
        onSearch={() => setCmdOpen(true)} dark={dark} onDarkChange={setDark}
      />
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 md:px-6 md:py-8">
        <PageHeader
          title="Cellar" description={`${bottles.length} wines across ${new Set(bottles.map((b) => b.region)).size} regions. Sample data.`}
          actions={
            <Dialog open={addOpen} onOpenChange={setAddOpen}>
              <DialogTrigger asChild><Button className="gap-1.5"><Plus className="size-4" />Add bottle</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>Add a bottle</DialogTitle><DialogDescription>Drink window defaults to 3 to 12 years after the vintage.</DialogDescription></DialogHeader>
                <div className="grid gap-3">
                  <div className="grid gap-1.5"><Label htmlFor="a-name">Wine</Label><Input id="a-name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></div>
                  <div className="grid gap-1.5"><Label htmlFor="a-prod">Producer</Label><Input id="a-prod" value={draft.producer} onChange={(e) => setDraft({ ...draft, producer: e.target.value })} /></div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="grid gap-1.5"><Label htmlFor="a-vin">Vintage</Label><Input id="a-vin" inputMode="numeric" value={draft.vintage} onChange={(e) => setDraft({ ...draft, vintage: e.target.value })} /></div>
                    <div className="grid gap-1.5"><Label htmlFor="a-qty">Quantity</Label><Input id="a-qty" inputMode="numeric" value={draft.qty} onChange={(e) => setDraft({ ...draft, qty: e.target.value })} /></div>
                    <div className="grid gap-1.5"><Label htmlFor="a-kind">Type</Label>
                      <Select value={draft.kind} onValueChange={(v) => setDraft({ ...draft, kind: v as Kind })}>
                        <SelectTrigger id="a-kind"><SelectValue /></SelectTrigger>
                        <SelectContent><SelectItem value="Red">Red</SelectItem><SelectItem value="White">White</SelectItem><SelectItem value="Sparkling">Sparkling</SelectItem></SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <DialogFooter><Button onClick={addBottle}>Add to cellar</Button></DialogFooter>
              </DialogContent>
            </Dialog>
          }
        />

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatTile label="Bottles" value={sum(() => true)} sub="in the cellar" />
          <StatTile tone="teal" label="Ready to drink" value={sum((b) => ['Peak', 'Ready'].includes(windowOf(b)))} sub="at or near peak" />
          <StatTile tone="tangerine" label="Past peak" value={sum((b) => windowOf(b) === 'Past peak')} sub="open soon" />
          <StatTile tone="mustard" label="Wines" value={bottles.length} sub="distinct labels" />
        </div>

        <section aria-labelledby="soon-h" className="space-y-3">
          <h2 id="soon-h" className="flex items-center gap-2 text-xl"><Starburst size={18} className="text-tangerine" />Drink soon</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {soon.map((b) => (
              <Card key={b.id} className="flex flex-col overflow-hidden shadow-none">
                <div className="h-1.5" style={{ background: b.kind === 'Red' ? 'hsl(345 55% 38%)' : b.kind === 'White' ? 'hsl(48 75% 62%)' : 'hsl(200 45% 70%)' }} />
                <CardContent className="flex flex-1 flex-col gap-2 p-4">
                  <div className="flex items-center gap-2"><Tag>{b.kind}</Tag><span className="text-xs tabular-nums text-muted-foreground">{b.vintage}</span></div>
                  <button type="button" className="text-left" onClick={() => setSelected(b)}><h3 className="text-lg leading-snug hover:text-link">{b.name}</h3></button>
                  <p className="text-sm text-muted-foreground">{b.producer}</p>
                  <p className="line-clamp-2 text-sm text-muted-foreground">{b.notes}</p>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="text-xs text-muted-foreground">By {b.to} · Rack {b.rack}</span>
                    <Button size="sm" variant="outline" className="h-7 gap-1 px-2" onClick={() => openBottle(b)}><GlassWater className="size-3.5" />Open</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Card className="min-w-0 shadow-none">
          <CardHeader className="space-y-3 pb-3">
            <CardTitle className="flex items-center gap-2 text-xl"><Starburst size={18} className="text-teal" />All wines</CardTitle>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-[180px] flex-1">
                <Search className="pointer-events-none absolute left-2.5 top-2.5 size-3.5 text-muted-foreground" />
                <Input aria-label="Filter wines" className="h-8 pl-8" placeholder="Filter by wine, producer, region" value={query} onChange={(e) => setQuery(e.target.value)} />
              </div>
              <Select value={windowFilter} onValueChange={(v) => setWindowFilter(v as 'all' | Window)}>
                <SelectTrigger className="h-8 w-[140px]" aria-label="Drink window"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="all">All windows</SelectItem><SelectItem value="Peak">Peak</SelectItem><SelectItem value="Ready">Ready</SelectItem><SelectItem value="Hold">Hold</SelectItem><SelectItem value="Past peak">Past peak</SelectItem></SelectContent>
              </Select>
              <ToggleGroup type="single" value={kind} onValueChange={(v) => setKind((v || 'all') as 'all' | Kind)} variant="outline" size="sm" aria-label="Wine type">
                <ToggleGroupItem value="all">All</ToggleGroupItem><ToggleGroupItem value="Red">Red</ToggleGroupItem><ToggleGroupItem value="White">White</ToggleGroupItem><ToggleGroupItem value="Sparkling">Sparkling</ToggleGroupItem>
              </ToggleGroup>
            </div>
            <CardDescription>{rows.length} of {bottles.length} wines. Select a row for details.</CardDescription>
          </CardHeader>
          <CardContent className="px-0 pb-1">
            <DataTable columns={columns} rows={rows} getRowId={(b) => b.id} onRowClick={setSelected} initialSort={{ key: 'to', dir: 1 }} pageSize={10} emptyTitle="No wines match" emptyHint="Clear a filter or add a bottle." />
          </CardContent>
        </Card>
      </main>

      <DetailSheet
        open={!!selected} onOpenChange={(o) => !o && setSelected(null)}
        title={selected ? `${selected.name} ${selected.vintage}` : ''} description={selected ? `${selected.producer}, ${selected.region}` : ''}
        meta={selected && (<><StatusBadge tone={TONE[windowOf(selected)]}>{windowOf(selected)}</StatusBadge><Tag>{selected.kind}</Tag></>)}
      >
        {selected && (
          <>
            <section className="space-y-2"><h3 className="text-sm">Drink window</h3><DrinkWindowBar b={selected} /></section>
            <section className="space-y-1"><h3 className="text-sm">Tasting notes</h3><p className="text-muted-foreground">{selected.notes}</p></section>
            <section className="grid grid-cols-2 gap-3">
              <div className="rounded-md border p-3"><p className="text-xs text-muted-foreground">Rack</p><p className="font-medium">{selected.rack}</p></div>
              <div className="rounded-md border p-3">
                <p className="text-xs text-muted-foreground">In cellar</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold tabular-nums">{selected.qty}</span>
                  <div className="flex gap-1">
                    <Button size="icon" variant="outline" className="size-7" aria-label="Remove one" onClick={() => openBottle(selected)}><Minus className="size-3.5" /></Button>
                    <Button size="icon" variant="outline" className="size-7" aria-label="Add one" onClick={() => { setBottles((l) => l.map((x) => (x.id === selected.id ? { ...x, qty: x.qty + 1 } : x))); setSelected({ ...selected, qty: selected.qty + 1 }) }}><Plus className="size-3.5" /></Button>
                  </div>
                </div>
              </div>
            </section>
            <Button className="w-full gap-2" onClick={() => openBottle(selected)}><GlassWater className="size-4" />Open a bottle</Button>
          </>
        )}
      </DetailSheet>

      <CommandDialog open={cmdOpen} onOpenChange={setCmdOpen}>
        <Command>
          <CommandInput placeholder="Search wines or run an action" />
          <CommandList>
            <CommandEmpty>No results.</CommandEmpty>
            <CommandGroup heading="Wines">
              {bottles.map((b) => (<CommandItem key={b.id} value={`${b.name} ${b.producer} ${b.vintage}`} onSelect={() => { setSelected(b); setCmdOpen(false) }}>{b.name} {b.vintage}<span className="ml-2 text-xs text-muted-foreground">{b.producer}</span></CommandItem>))}
            </CommandGroup>
            <CommandGroup heading="Actions">
              <CommandItem onSelect={() => { setAddOpen(true); setCmdOpen(false) }}>Add bottle</CommandItem>
              <CommandItem onSelect={() => { setDark((d) => !d); setCmdOpen(false) }}>Toggle dark mode</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
      <Toaster />
    </>
  )
}
