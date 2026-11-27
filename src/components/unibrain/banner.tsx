type Props = {
  /** Tool name, shown before the tagline. */
  tool: string
  tagline: string
}

/**
 * Atomic-age composition: a planet in the tool accent, two orbit rings with electrons, a tangerine starburst,
 * a teal quarter disc and a mustard spark. Every color is a token, so it follows the tool and the theme.
 */
function Atom() {
  return (
    <svg
      viewBox="0 0 480 164" preserveAspectRatio="xMinYMid slice"
      className="absolute inset-y-0 right-0 h-full w-[52%] md:w-[480px] lg:w-[560px]" aria-hidden="true"
    >
      <path d="M480 164V92a72 72 0 0 0-72 72Z" fill="hsl(var(--teal))" />
      <ellipse cx="150" cy="82" rx="142" ry="34" transform="rotate(-18 150 82)" fill="none" stroke="hsl(var(--foreground))" strokeWidth="2.5" />
      <ellipse cx="150" cy="82" rx="122" ry="28" transform="rotate(26 150 82)" fill="none" stroke="hsl(var(--teal))" strokeWidth="2.5" />
      <circle cx="150" cy="82" r="60" fill="hsl(var(--primary))" />
      <path d="M96 66H204M92 84H208M98 102H202" stroke="hsl(var(--background))" strokeWidth="3" fill="none" />
      <circle cx="21" cy="112" r="8" fill="hsl(var(--foreground))" />
      <circle cx="259" cy="70" r="7" fill="hsl(var(--tangerine))" />
      <circle cx="228" cy="132" r="6" fill="hsl(var(--teal))" />
      <polygon fill="hsl(var(--tangerine))" points="400,6 408,28 430,20 416,40 438,50 414,54 420,78 400,62 380,78 386,54 362,50 384,40 370,20 392,28" />
      <polygon fill="hsl(var(--tag))" points="318,112 323,126 337,131 323,136 318,150 313,136 299,131 313,126" />
    </svg>
  )
}

/** Page banner: Righteous wordmark with a tangerine offset shadow, tagline, and the atom composition on the right. */
export function Banner({ tool, tagline }: Props) {
  return (
    <header className="relative h-[120px] overflow-hidden bg-background md:h-[168px]">
      <Atom />
      <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-4 md:px-6">
        <div className="wordmark text-[46px] leading-none text-foreground md:text-[76px]">UniBrain</div>
        <p className="mt-2.5 max-w-[48%] pl-0.5 font-heading text-sm italic leading-snug text-muted-foreground md:mt-3 md:max-w-none md:text-lg">
          {tool}. {tagline}
        </p>
      </div>
    </header>
  )
}
