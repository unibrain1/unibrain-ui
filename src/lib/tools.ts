// Registry of UniBrain tools. Add a tool here and in src/styles/unibrain.css (data-app accent).
export type ToolId = 'mygunlog' | 'sommelier' | 'github' | 'elan'

export const TOOLS: Record<ToolId, { name: string; tagline: string }> = {
  mygunlog: { name: 'MyGunLog', tagline: 'Every session, every round, every firearm.' },
  sommelier: { name: 'Sommelier', tagline: 'Know what is in the cellar and when to open it.' },
  github: { name: 'GitHub Dashboard', tagline: 'What needs you across every repo.' },
  elan: { name: 'Elan Monitor', tagline: 'Checks, listings and uptime for the registry.' },
}
