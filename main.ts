import { mkdirSync, writeFileSync } from 'node:fs'

// One-line game pitch for make.fun's "Pitch a Game in One Line" bounty.
// Game: RENT DUE — a landlord sim where every eviction is a goodbye.
const pitch = 'RENT DUE: Pete evicts 8 ghosts a week from flat 4B — but the ninth tenant, his late wife, still pays rent in coins from 1973.'

mkdirSync('/output', { recursive: true })
writeFileSync('/output/entry.txt', pitch, 'utf8')
