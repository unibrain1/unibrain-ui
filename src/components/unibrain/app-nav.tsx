import { ChevronDown, Moon, Search, Sun } from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

type Props = {
  label: string
  items: string[]
  active: string
  onNavigate: (item: string) => void
  /** Other UniBrain tools for the switcher. */
  tools?: { id: string; name: string }[]
  onSwitchTool?: (id: string) => void
  onSearch?: () => void
  dark: boolean
  onDarkChange: (dark: boolean) => void
}

/** Sticky centered nav bar under the banner. Scrolls sideways on phones. */
export function AppNav({ label, items, active, onNavigate, tools, onSwitchTool, onSearch, dark, onDarkChange }: Props) {
  const link = 'whitespace-nowrap border-b-[3px] border-transparent px-3 py-3 font-heading text-[13px] font-semibold uppercase tracking-[0.1em] transition-colors md:px-4'
  return (
    <nav aria-label={label} className="sticky top-0 z-20 border-b bg-card shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-2 md:justify-center md:gap-3 md:px-6">
        {items.map((item) => (
          <button
            key={item} type="button" aria-current={item === active ? 'page' : undefined}
            onClick={() => onNavigate(item)}
            className={`${link} ${item === active ? 'border-tag text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
          >
            {item}
          </button>
        ))}
        {tools && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" className={`${link} flex items-center gap-1 text-muted-foreground hover:text-foreground`}>
                UniBrain tools <ChevronDown className="size-3.5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Switch tool</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {tools.map((t) => (
                <DropdownMenuItem key={t.id} onSelect={() => onSwitchTool?.(t.id)}>{t.name}</DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        {onSearch && (
          <button type="button" aria-label="Search" onClick={onSearch} className="px-3 py-3 text-muted-foreground hover:text-foreground">
            <Search className="size-[18px]" />
          </button>
        )}
        <div className="ml-auto flex items-center gap-2 pl-3 md:ml-0">
          {dark ? <Moon className="size-4 text-muted-foreground" /> : <Sun className="size-4 text-muted-foreground" />}
          <Switch checked={dark} onCheckedChange={onDarkChange} aria-label="Dark mode" />
        </div>
      </div>
    </nav>
  )
}
