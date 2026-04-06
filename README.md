# @episto/sdk
> TypeScript SDK for the EPISTO AI sport prediction swarm.
[![npm](https://img.shields.io/badge/npm-%40episto%2Fsdk-orange?style=flat-square&labelColor=111)](https://npmjs.com/package/@episto/sdk)
[![Solana](https://img.shields.io/badge/network-solana-9945ff?style=flat-square&labelColor=111)](https://solana.com)
[![Status](https://img.shields.io/badge/status-planned-555?style=flat-square&labelColor=111)]()

Access real-time signals, analytics, and upcoming games
from the EPISTO swarm — programmatically.

---

## Installation

```bash
npm install @episto/sdk
# or
pnpm add @episto/sdk
```

## Quick Start

```typescript
import { EpistoClient } from '@episto/sdk'

const episto = new EpistoClient({
  apiKey: 'your-api-key',     // Diamond tier $PST required
})

// Get latest signals
const signals = await episto.signals.list({
  sport: 'nba',
  type: 'strong_buy',
  limit: 10,
})

// Get upcoming games
const games = await episto.upcoming.list({ sport: 'ufc' })

// Get platform analytics
const stats = await episto.analytics.summary()
```

## API Reference

```typescript
// Signals
episto.signals.list(filters?)     // all signals
episto.signals.get(id)            // single signal
episto.signals.live()             // open / pending only

// Analytics
episto.analytics.summary()        // win rate, PnL, totals
episto.analytics.bySport()        // breakdown per sport
episto.analytics.bySignalType()   // STRONG BUY / LEAN / HOLD / FADE

// Upcoming
episto.upcoming.list(filters?)    // live from Polymarket Gamma API
```

## Access

API access requires a Diamond tier $PST balance.

**Token:** $PST on Solana  
**CA:** 5eHpcqTq5VJBwHkLKT3wK2xR2U3WXzgGZ6wLFBUTpump

Get your API key at: [app.episto.xyz](https://app.episto.xyz)

## Status

This SDK is currently planned and will be released
alongside the Diamond tier unlock post token launch.

Track progress: [episto.xyz/docs](https://episto.xyz/docs)

## Links

- **Dashboard** — [app.episto.xyz](https://app.episto.xyz)
- **Docs** — [episto.xyz/docs](https://episto.xyz/docs)
- **Twitter/X** — [@EpistoAgent](https://twitter.com/EpistoAgent)
- **Buy $PST** — [pump.fun](https://pump.fun)

<sub>© 2026 EPISTO. All rights reserved.</sub>
