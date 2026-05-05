# NexusOps — Complete Build Guide
## Frontend → Backend → Integration → Deployment
### Solo Developer Edition · Job-Spec Aligned Tech Stack

---

> **Your starting point:** You know frontend. You have zero backend experience.
> This guide takes you from "I only know React" to a fully deployed,
> full-stack production application — step by step, no knowledge gaps assumed.

> **The 4 phases:**
> - **Phase A (Prompts 1–18):** Build the entire frontend with mock data. Deploy it. It looks and feels real.
> - **Phase B (Prompts 19–28):** Build the real backend — Node.js, PostgreSQL, Docker, REST API.
> - **Phase C (Prompts 29–32):** Replace mock data with real API calls. Wire everything together.
> - **Phase D (Prompts 33–36):** CI/CD pipeline, staging environment, production deployment.

> **Tool routing:**
> - 🔵 **Claude Code** — logic, configs, backend, infrastructure, API routes
> - 🎨 **Claude Design** — UI layouts, components, visual polish, prototyping

> **Token safety:** Every prompt is self-contained. If you run out of tokens,
> stop and continue from the next number in a new session.

---

## Tech Stack (Job-Spec Aligned)

| Layer | Technology | Job Spec Requirement |
|-------|-----------|---------------------|
| Frontend Framework | Next.js 15 (App Router) | React, Next.js ✓ |
| Language | TypeScript 5.x (strict) | TypeScript ✓ |
| Styling | Tailwind CSS + Framer Motion | — |
| State / Cache | TanStack Query v5 + Zustand | — |
| Forms + Validation | React Hook Form + Zod | — |
| Virtualization | TanStack Virtual | — |
| Backend Runtime | Node.js 20 LTS | Node.js ✓ |
| Backend Framework | Express.js + tRPC | RESTful APIs ✓ |
| Database | PostgreSQL 16 | PostgreSQL ✓ |
| ORM | Prisma (schema + migrations) | Schema design, migrations ✓ |
| Real-time | Socket.io (WebSocket) | — |
| Containerization | Docker + Docker Compose | Docker ✓ |
| Version Control | Git + GitHub | Git ✓ |
| CI/CD | GitHub Actions | CI/CD pipelines ✓ |
| Deployment | Vercel (FE) + Railway (BE + DB) | — |
| Unit Testing (FE) | Vitest + React Testing Library | — |
| Integration Testing (FE) | Vitest + MSW (Mock Service Worker) | — |
| Unit Testing (BE) | Vitest + Supertest | High-quality, maintainable code ✓ |
| E2E Testing | Playwright | — |
| API Exploration | Postman | — |

---

## Pre-flight: Project Scaffolding

Run once before starting Prompt 1:

```bash
# Create the Next.js frontend
npx create-next-app@latest nexusops \
  --typescript --tailwind --eslint --app --src-dir \
  --import-alias "@/*"

cd nexusops

# Frontend dependencies
npm install \
  @tanstack/react-query @tanstack/react-virtual \
  @hookform/resolvers react-hook-form zod zustand \
  framer-motion recharts @faker-js/faker \
  lucide-react clsx tailwind-merge date-fns

npm install -D @types/node

# Initialize Git
git init
git add .
git commit -m "chore: initial Next.js scaffold"

# Push to GitHub (create repo first at github.com)
git remote add origin https://github.com/YOUR_USERNAME/nexusops.git
git push -u origin main
```

Deploy to Vercel now — connect your GitHub repo at vercel.com.
Every subsequent prompt should leave the app deployable.

---

# ═══════════════════════════════════════════
# PHASE A: FRONTEND WITH MOCK DATA
# Prompts 1–18
# ═══════════════════════════════════════════

## PHASE A0: Foundation (Prompts 1–4)

---

### Prompt 1 · Design Tokens + Tailwind Config · 🔵 Claude Code

```
I'm building "NexusOps" — a logistics platform.
Stack: Next.js 15 App Router, TypeScript, Tailwind CSS, Framer Motion.
Aesthetic: dark industrial slate base, emerald accents, glassmorphism cards,
cyberpunk-lite data glow. Font: Geist Sans + Geist Mono.

Create these 3 files:

1. tailwind.config.ts — Extended theme:
   - Colors: full slate ramp (950-50), emerald-400/500/600/700,
     cyan-400 (data glow), coral-500 (errors), amber-400 (warnings)
   - Font: Geist Sans (sans), Geist Mono (mono)
   - Custom boxShadow:
     glass-sm: "0 2px 8px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)"
     glass-md: "0 4px 16px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)"
     glow-emerald: "0 0 20px rgba(16,185,129,0.15)"
     glow-cyan: "0 0 20px rgba(34,211,238,0.15)"
   - borderRadius: card(16px), input(8px), badge(6px)
   - Animation keyframes: fade-in, slide-up, pulse-glow, shimmer

2. src/app/globals.css
   - CSS custom properties for glassmorphism: --glass-bg, --glass-border
   - Thin dark scrollbar styling
   - Focus ring: 2px emerald-500 with offset
   - Default transitions: 200ms ease-out
   - Body: bg-slate-950 text-slate-100 antialiased

3. src/lib/utils.ts
   - cn() function using clsx + tailwind-merge
   - formatNumber(n) — adds commas (e.g., 147392 → "147,392")
   - formatCurrency(n) — USD format
   - formatRelativeTime(date) — "2s ago", "5m ago", "2h ago"
   - generateId() — returns a random 8-character alphanumeric string
   - debounce(fn, ms) — standard debounce utility

Output all 3 files. No explanations, just the code.
```

---

### Prompt 2 · TypeScript Types + Mock Data Engine · 🔵 Claude Code

```
I'm building NexusOps, a logistics platform. Stack: Next.js 15, TypeScript,
@faker-js/faker. No real backend yet — all data is mocked.

Create these files:

1. src/types/index.ts — All TypeScript types:

Vendor {
  id: string
  legalName: string
  registrationNumber: string
  country: string
  address: { street, city, state, postalCode, country }
  taxId: string
  primaryContact: { firstName, lastName }
  email: string
  phone: string
  role: 'owner'|'manager'|'logistics_coordinator'|'finance'|'other'
  complianceStatus: 'pending'|'approved'|'rejected'|'expired'
  onboardingStep: number (1-5)
  documents: Array<{ name, type, size, uploadedAt, expiryDate? }>
  slaTier: 'standard'|'priority'|'enterprise'
  shippingLanes: Array<{ origin, destination }>
  createdAt: string
  updatedAt: string
  status: 'draft'|'active'|'suspended'
}

Shipment {
  id: string
  vendorId: string
  vendorName: string
  origin: string
  destination: string
  status: 'processing'|'in_transit'|'delivered'|'delayed'|'cancelled'
  weight: number
  value: number
  carrier: string
  eta: string
  createdAt: string
  customsStatus: 'pending'|'cleared'|'held'|'exempt'
  trackingNumber: string
}

AnalyticsKPI {
  id: string
  label: string
  value: number
  previousValue: number
  trend: 'up'|'down'|'flat'
  changePercent: number
  unit: 'count'|'hours'|'percent'|'currency'
  sparklineData: number[]
}

ActivityEvent {
  id: string
  type: 'vendor.created'|'vendor.updated'|'shipment.delivered'|
        'shipment.delayed'|'alert.sla_breach'|'system.metrics'
  message: string
  timestamp: string
  vendorId?: string
  shipmentId?: string
  severity: 'info'|'warning'|'critical'
}

FilterState {
  status: string[]
  carrier: string[]
  weightRange: [number, number]
  valueRange: [number, number]
  dateRange: [string, string] | null
  customsStatus: string[]
  search: string
}

SortState { field: string, order: 'asc'|'desc' }

PaginatedResponse<T> {
  data: T[]
  cursor: string | null
  hasMore: boolean
  totalCount: number
}

ApiResponse<T> { data: T, timestamp: number }

ThroughputPoint { timestamp: string, total: number, onTime: number, delayed: number }
HeatmapCell { origin: string, destination: string, count: number, percentage: number }
HeatmapData { cells: HeatmapCell[], origins: string[], destinations: string[], maxCount: number }

2. src/lib/mock-data.ts — Data generators using @faker-js/faker:

Constants:
- CARRIER_LIST: ["Maersk","MSC","Evergreen","Hapag-Lloyd","CMA CGM","Yang Ming","OOCL","ZIM"]
- REGION_LIST: 12 SE Asian ports (Jakarta, Surabaya, Singapore, Port Klang,
  Bangkok, Ho Chi Minh City, Manila, Semarang, Medan, Makassar, Denpasar, Penang)

Call faker.seed(42) before anything.

Generators:
- generateVendor(overrides?): single Vendor with realistic SE Asian company names
- generateVendors(count=200): array, cached at module level after first call.
  Distribution: 60% active, 25% draft, 15% suspended.
  Compliance: 70% approved, 15% pending, 10% expired, 5% rejected.
- generateShipment(vendors): single Shipment linked to random vendor.
  Weight 500-45000kg. Value $1000-$500000.
  Status: 40% delivered, 30% in_transit, 15% delayed, 10% processing, 5% cancelled.
- generateShipments(count=100000, vendors): array, cached at module level.
- generateKPIs(): 4 KPI objects:
  - Total Active Vendors (count ~250, trend up, sparkline 12 pts)
  - Avg Onboarding Time (hours ~48, trend down, sparkline 12 pts)
  - Shipments This Month (count ~4800, trend up, sparkline 12 pts)
  - SLA Compliance (percent ~96.2, trend up, sparkline 12 pts)
- generateActivityEvent(): single random ActivityEvent
- generateActivityFeed(count=30): array, timestamps spread over last 2 hours

Helpers (all pure functions, no side effects):
- filterShipments(shipments, filters: FilterState): filtered array
  Handle: status[], carrier[], weightRange, valueRange, dateRange,
  customsStatus[], search (case-insensitive match on id/vendorName/origin/destination/tracking)
- sortShipments(shipments, sort: SortState): sorted array
- paginateShipments(shipments, cursor: string|null, limit: number):
  { data, cursor, hasMore, totalCount }
  Use the array index encoded as base64 as the cursor.

WAREHOUSE_OPTIONS: { value: string, label: string }[] — 12 Indonesian warehouses

3. src/lib/mock-delay.ts:
- simulateLatency(min=100, max=400): Promise<void> — random delay
- simulateError(rate=0.1): throws Error('Simulated server error') with given probability

Export everything as named exports. Strict TypeScript throughout.
```

---

### Prompt 3 · UI Atoms: Button, Input, Badge, Select, Toast · 🎨 Claude Design

```
Design and build the atomic UI components for NexusOps.

App theme: dark (slate-950 base), glassmorphism cards (bg-white/5
backdrop-blur-xl border border-white/10), emerald-500 accents,
slate/emerald/cyan/coral color palette.

Stack: React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide React.
Import cn() from "@/lib/utils".

Create src/components/ui/:

Button.tsx
- Variants: primary (emerald-600 bg), secondary (slate-700), ghost, danger (red)
- Sizes: sm (h-8), md (h-10), lg (h-12)
- Props: isLoading (Loader2 spinner, disables), leftIcon, rightIcon, disabled
- Active: scale(0.98), 200ms bg transition

Input.tsx
- Style: bg-white/5 border border-white/10 backdrop-blur-sm text-slate-100
  placeholder-slate-500 rounded-input
- Focus: ring-2 ring-emerald-500/50 border-emerald-500/50
- Error: ring-red-400/50 border-red-400/50
- Props: label (above), error (Framer Motion slide-in below: y:8→0 opacity:0→1),
  helperText, leftIcon
- forwardRef for react-hook-form

Badge.tsx
- Variants: success(emerald), warning(amber), danger(red), info(cyan), neutral(slate)
  Each: 15% opacity bg, colored text
- Sizes: sm, md
- Optional animated pulse dot before text

Select.tsx
- Custom dropdown (not native <select>), same glass style as Input
- Dropdown panel: bg-slate-900 border border-slate-700 shadow-lg max-h-60 scroll
- Selected: emerald checkmark
- Props: options({value,label}[]), value, onChange, placeholder, label, error,
  searchable, multi (selected = small badge chips in trigger)
- Framer Motion: scale 0.95 → 1 + fade on open. Close on click outside/Escape.

Toast system:
- Toast.tsx: success/error/warning/info variants, icon + message + optional action
  + auto-dismiss with progress bar, Framer Motion slide from right
- toast-store.ts: Zustand store with addToast, removeToast, clearAll
- ToastContainer.tsx: fixed bottom-right, AnimatePresence, max 5 stacked
- Export: toast.success(msg), toast.error(msg), toast.warning(msg), toast.info(msg, {action?, duration?})

All: TypeScript strict, forwardRef where needed, displayName, "use client" only if needed.
```

---

### Prompt 4 · UI Molecules: Card, Stepper, MetricCard, StatusIndicator, Skeleton · 🎨 Claude Design

```
Build molecule-level UI components for NexusOps. Build on atoms from Prompt 3.
Same dark theme, glassmorphism, emerald accents.

Create src/components/ui/:

Card.tsx
- glass variant: bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-card shadow-glass-md
- solid variant: bg-slate-900 border border-slate-800 rounded-card
- Props: variant, title?, subtitle?, headerAction?(ReactNode), footer?, padding("none"|"sm"|"md"|"lg")

Stepper.tsx
- Horizontal stepper for multi-step forms
- Props: steps({label,description?}[]), currentStep, onStepClick?, completedSteps[]
- Completed: emerald-500 bg + white check, bounce animation on complete
- Active: emerald-500 ring with pulsing glow animation
- Upcoming: slate-700 bg, slate-500 text
- Connector lines: fill with emerald-500 width animation as steps complete

MetricCard.tsx
- For dashboard KPIs. Glassmorphism Card.
- Props: label, value, previousValue, format('number'|'hours'|'percent'|'currency'),
  sparklineData(number[]), isLoading
- Large animated number (counts up/down with requestAnimationFrame over 600ms)
- Trend: up/down arrow + color (green if good, red if bad)
  (for 'hours' down=good, everything else up=good)
- Sparkline: 32px tall SVG, no axes, colored stroke + gradient fill below
- Loading: skeleton shimmer

StatusIndicator.tsx
- Props: state('fresh'|'stale'|'fetching'|'inactive'|'error'|'connected'|'reconnecting'|'disconnected')
  label?, showLabel?, size?('sm'|'md')
- Dot colors: fresh/connected=emerald, stale=amber, fetching/reconnecting=cyan(pulse),
  inactive=slate, error/disconnected=red(pulse)

Skeleton.tsx
- Props: variant('text'|'circle'|'rect'|'card'), width?, height?, lines?, className
- bg-slate-800 with shimmer animation (gradient moving left to right)

All: TypeScript, "use client" only if needed, displayName on all.
```

---

## PHASE A1: Dashboard — Portfolio Hero (Prompts 5–8)

---

### Prompt 5 · Mock Event System + TanStack Query Setup · 🔵 Claude Code

```
Set up the real-time data layer for NexusOps. No real WebSocket — use setInterval.

Stack: Next.js 15, TanStack Query v5, Zustand, TypeScript.
Types from src/types/index.ts. Mock data from src/lib/mock-data.ts.

1. src/lib/query-client.ts
- TanStack QueryClient: staleTime 1000, gcTime 300000, retry 2, refetchOnWindowFocus true
- Export QueryProvider component ("use client")

2. src/lib/event-emitter.ts
- Simple typed EventEmitter class (no deps): on, off, emit methods
- Typed to ActivityEvent.type
- Export singleton: eventBus

3. src/lib/mock-realtime.ts
- MockRealtimeProvider ("use client"):
  - On mount: starts setInterval, fires every 2-5s (random)
  - Each tick: generates ActivityEvent via generateActivityEvent(), emits via eventBus
  - Initial state: 'connecting' → 'connected' after 800ms
- useConnectionStatus() hook

4. src/stores/connection-store.ts — Zustand:
- State: status('connecting'|'connected'|'reconnecting'|'disconnected')
- Actions: disconnect(), reconnect() (waits 2s then reconnects), simulateReconnect()

5. src/hooks/useAnalytics.ts
- useKPIs(): queryKey ['analytics','kpis'], fetch('/api/analytics/kpis'),
  staleTime 1000. On eventBus 'vendor.*' → invalidate query.
- useThroughput(range '1h'|'6h'|'24h'): queryKey ['analytics','throughput',range],
  fetch('/api/analytics/throughput?range='+range), refetchInterval 5000
- useGeoData(): queryKey ['analytics','geo'], fetch('/api/analytics/geo'),
  staleTime 30000. Invalidated on 'shipment.*' events.
- useActivityFeed(): Zustand store (NOT TanStack Query, it's push-based).
  Subscribe to eventBus, prepend events, max 50. Returns events, unreadCount,
  markAllRead, clear.
- useCacheInspector(): reads queryClient.getQueryCache().findAll(),
  returns CacheEntry[]. Updates via getQueryCache().subscribe().

6. API routes (all use simulateLatency from mock-delay.ts):
src/app/api/analytics/kpis/route.ts — GET, returns generateKPIs()
src/app/api/analytics/throughput/route.ts — GET ?range=, returns 24 ThroughputPoints,
  slightly randomize last 2 points on each request for "streaming" effect
src/app/api/analytics/geo/route.ts — GET, returns HeatmapData with 8x8 matrix
  from REGION_LIST, randomize counts slightly per request
```

---

### Prompt 6 · Dashboard Layout + KPI Cards + Connection Bar · 🎨 Claude Design

```
Design the main Command Center dashboard for NexusOps.

Theme: dark mission-control aesthetic. Dense. Glowing cyan/emerald data on slate-950.
Uses hooks from src/hooks/useAnalytics.ts, components from src/components/ui/.

Create:

1. src/app/dashboard/layout.tsx ("use client")
   - Wraps in QueryProvider and MockRealtimeProvider

2. src/app/dashboard/page.tsx ("use client")
   - Full-height layout (min-h-screen bg-slate-950)
   - Structure: ConnectionStatusBar (top) → DashboardHeader → main grid
   - Main grid:
     - Row 1: 4 KPI MetricCards (grid-cols-4 xl, grid-cols-2 md, cols-1 sm)
     - Row 2: ThroughputChart (60%) + ActivityFeed (40%)
     - Row 3: ShipmentHeatmap (full width)
   - Subtle background: CSS radial-gradient grid dots pattern (2% opacity)
   - Staggered fade-in: KPIs 0/100/200/300ms, charts 400ms, feed 500ms

3. ConnectionStatusBar.tsx (src/components/dashboard/)
   - Uses useConnectionStatus() hook
   - connected: 2px emerald-500 line, no text
   - reconnecting: 32px amber bar, "Reconnecting..." + Loader2 spinner + pulse
   - disconnected: 32px red bar, "Connection lost" + retry button
   - connecting: 32px cyan bar, "Connecting..."
   - Framer Motion height + backgroundColor transitions

4. KPISection.tsx (src/components/dashboard/)
   - Uses useKPIs(), maps to 4 MetricCards with icons (Users, Clock, Package, ShieldCheck)
   - Loading: 4 Skeleton card variants
   - Error: message + retry button

5. CacheStatusWidget.tsx (src/components/dashboard/)
   - Uses useCacheInspector()
   - Collapsed: small dot indicator. Expanded: glass mini-card showing KPIs/Throughput/Geo
     cache states with StatusIndicator + "last updated Xs ago" per source
   - Toggle: Framer Motion scale+opacity

6. ActivityFeed.tsx (src/components/dashboard/)
   - Uses useActivityFeed() Zustand store
   - Scrollable glass Card, max-h-[400px]
   - Event left border: vendor.created=emerald, delivered=cyan, sla_breach=red, delayed=amber
   - New events: Framer Motion y:-8→0 + AnimatePresence mode="popLayout"
   - "↑ N new events" badge when scrolled down
   - Empty: "Waiting for events..." with pulsing dot
```

---

### Prompt 7 · Charts: Throughput + Heatmap · 🎨 Claude Design

```
Build the chart components for the NexusOps Command Center.

Stack: Recharts for line chart, custom SVG/CSS grid for heatmap.
Dark theme only — no white backgrounds. Cyan/emerald/amber data colors on slate.

1. ThroughputChart.tsx (src/components/dashboard/)
   - Uses useThroughput('24h')
   - Recharts ResponsiveContainer height 280px
   - AreaChart: Total line (cyan-400), On-Time dashed (emerald-400), Delayed dashed (amber-400)
   - Area fill under Total: cyan-400 gradient, 20% → 0% opacity
   - Dark theme: CartesianGrid slate-800 dashed, axes slate-500 fontSize 11
   - Custom tooltip: bg-slate-900 border-slate-700 text-slate-200
   - Time range toggle (1H/6H/24H) + "Live" Badge (dot=true variant="info") top-right
   - Loading: Skeleton rect same height
   - Wrap in glass Card, title "Throughput"

2. ShipmentHeatmap.tsx (src/components/dashboard/)
   - Uses useGeoData()
   - CSS Grid: columns=destinations, rows=origins, 8×8
   - Cell color: slate-800 (0) → cyan-900 → cyan-600 → emerald-500 → emerald-400 (max)
     Interpolate using count/maxCount ratio
   - Cell min-size 40px, hover: scale 1.05 + tooltip
   - Tooltip: "Jakarta → Singapore: 347 shipments (12.4%)", glass style
   - Row labels left (origin), column labels top (rotated 45°, text-xs slate-500)
   - Color legend: horizontal gradient bar below
   - Loading: grid of Skeleton squares
   - Wrap in glass Card, title "Shipment Routes"

3. Update src/app/dashboard/page.tsx:
   - Replace placeholder divs with ThroughputChart and ShipmentHeatmap
   - ThroughputChart: flex-grow basis 60%
   - ActivityFeed: flex-grow basis 40%
   - ShipmentHeatmap: full width, max-h-[320px]
```

---

### Prompt 8 · Dashboard Demo Controls + Polish · 🔵 Claude Code

```
Add demo controls, keyboard shortcuts, and final polish to the NexusOps dashboard.

1. src/components/dashboard/DemoControls.tsx ("use client")
   - Floating panel, toggle with "D" key or gear icon button (fixed bottom-left)
   - Glass Card, w-72, z-50
   - Sections:
     a. Trigger Events: buttons for "New Vendor" (vendor.created), "SLA Breach", "Delivery"
        Each emits via eventBus AND invalidates relevant TanStack Query cache
     b. Connection: "Disconnect", "Reconnect", "Simulate Flicker" (disconnect + auto-reconnect 3s)
     c. Cache: "Stale All" (queryClient.invalidateQueries()), "Clear Cache" (queryClient.clear())
     d. Event Speed: range slider 1-10/sec + "Pause Events" checkbox
   - Framer Motion: slide up from bottom-left on toggle

2. src/components/dashboard/DashboardHeader.tsx ("use client")
   - Flex row: title "Command Center" + subtitle "Real-time logistics intelligence"
   - Right: CacheStatusWidget + "+ New Vendor" button (→ /onboarding) +
     "View All Data" button (→ /data-grid)

3. Keyboard shortcuts (add to dashboard page useEffect):
   - "D": toggle DemoControls
   - "C": toggle CacheStatusWidget
   - "R": queryClient.invalidateQueries() (refresh all)
   - Only fire when no input/textarea focused

4. Update src/app/dashboard/page.tsx:
   - Add DashboardHeader after ConnectionStatusBar
   - Add DemoControls (floating)
   - Add all keyboard shortcut handlers
   - Verify stagger animations work on page load (Framer Motion motion.div with variants)
   - Verify CacheStatusWidget updates during events (stale→fetching→fresh cycle visible)
```

---

## PHASE A2: Onboarding Form (Prompts 9–12)

---

### Prompt 9 · Zod Schemas + Form Types · 🔵 Claude Code

```
Create Zod validation schemas for the 5-step NexusOps vendor onboarding form.

File: src/lib/schemas/vendor-onboarding.ts

step1Schema — Company Profile:
- legalName: string min 2, max 200, trimmed
- registrationNumber: /^[A-Z0-9-]{6,15}$/i
- country: z.enum(['ID','SG','MY','TH','VN','PH','MM','KH','LA','BN'])
- address: z.object({ street min 5, city min 2, state min 2,
  postalCode /^[A-Z0-9 -]{3,10}$/i, country (same enum) })
- taxId: superRefine — ID→NPWP /^\d{2}\.\d{3}\.\d{3}\.\d{1}-\d{3}\.\d{3}$/,
  SG→UEN /^[A-Z0-9]{9,10}$/, others min 5

step2Schema — Contact & Auth:
- primaryContact: { firstName min 1, lastName min 1 }
- email: z.string().email()
- phone: /^\+[1-9]\d{6,14}$/ "Must be E.164 format e.g. +6281234567890"
- role: z.enum(['owner','manager','logistics_coordinator','finance','other'])
- preferredAuth: z.enum(['email_password','sso_google','sso_microsoft'])

step3Schema — Compliance Docs:
- businessLicense: z.object({ fileName min 1, fileSize max 10485760,
  fileType z.enum(['application/pdf','image/jpeg','image/png']), uploadedAt datetime })
- insuranceCert: same + expiryDate: datetime where date > new Date()
- isoCertifications: optional array of same file shape

step4Schema — Service Config:
- shippingLanes: array of {origin min 1, destination min 1}, min(1, "At least 1 lane required")
- warehousePreferences: array of string, min(1)
- slaTier: z.enum(['standard','priority','enterprise'])
- billingInfo: { method: z.enum(['bank_transfer','credit_card','letter_of_credit']),
  currency: z.enum(['USD','SGD','IDR','MYR','THB']),
  paymentTerms: z.enum(['net_30','net_60','net_90','cod']) }

step5Schema — Review & Submit:
- termsAccepted: z.literal(true, { errorMap: () => ({ message: "You must accept the terms" }) })
- digitalSignature: string min 1, "Signature required"

Export:
- stepSchemas = [step1Schema, step2Schema, step3Schema, step4Schema, step5Schema]
- Type aliases: Step1Data, Step2Data, Step3Data, Step4Data, Step5Data
- VendorOnboardingData = all steps merged
- STEP_LABELS = ['Company Profile','Contact & Auth','Compliance Docs','Service Config','Review & Submit']
- getStepSchema(stepIndex: number)
- validateStep(stepIndex, data): { success, errors: z.ZodError | null }
- WAREHOUSE_OPTIONS: { value, label }[] — 12 Indonesian warehouses
```

---

### Prompt 10 · Multi-Step Form Engine + Step Components · 🔵 Claude Code

```
Build the multi-step form engine for NexusOps vendor onboarding.
Uses React Hook Form + Zod. Schemas from src/lib/schemas/vendor-onboarding.ts.
Types from src/types/index.ts. Components from src/components/ui/.

1. src/app/api/vendors/draft/route.ts
   - POST: creates draft → { draftId: generateId(), status: 'draft', createdAt }. simulateLatency(200,400).
   - PATCH: updates → { draftId, status: 'draft', updatedAt, completedSteps: number[] }.
     simulateLatency(200,400). Call simulateError(0.1) to randomly fail 10%.
     On failure: return NextResponse.json({error: 'Sync failed'}, {status: 500})

2. src/app/api/vendors/submit/route.ts
   - POST: → { vendorId: generateId(), status: 'pending_review' }. simulateLatency(400,600).
     Also emits eventBus.emit('vendor.created', ...) (import eventBus from lib/event-emitter)

3. src/stores/onboarding-store.ts — Zustand:
   State: formData (Partial<VendorOnboardingData> from localStorage), currentStep,
   completedSteps[], syncStatus(Record<number,'idle'|'syncing'|'synced'|'error'>),
   draftId, lastSavedAt
   Actions: setStepData(step,data), goToStep(step), nextStep(), prevStep(),
   markSynced(step), markSyncError(step), resetForm(), loadFromStorage()
   Persist to localStorage key "nexusops_onboarding" (JSON.stringify on every change)

4. src/components/onboarding/FormEngine.tsx ("use client")
   - Orchestrates the form. Uses Zustand store + React Hook Form + zodResolver.
   - On step submit:
     1. Zod validate current step
     2. If valid: save to store, set syncStatus 'syncing', advance immediately (optimistic)
     3. Background TanStack useMutation PATCH /api/vendors/draft
     4. Success: markSynced(). Error: markSyncError(), toast.error("Sync failed", { action: "Retry" })
   - Auto-save: useEffect 30s interval, if form isDirty → PATCH draft
   - Framer Motion step transitions: forward slides left (x:50→0), back slides right (x:-50→0)
   - Footer: Back button | SyncStatusIndicator (center) | Next/Submit button

5. Step components (src/components/onboarding/steps/):

StepCompanyProfile.tsx: legalName, registrationNumber, country Select,
address (4 Inputs: street full-width, city+state side-by-side, postalCode+country),
taxId with helper text showing format for selected country

StepContactAuth.tsx: firstName+lastName side-by-side, email with mail icon,
phone with E.164 placeholder, role Select, preferredAuth as 3 clickable Cards
(Email/Password, Google SSO, Microsoft SSO with radio indicator)

StepComplianceDocs.tsx: businessLicense + insuranceCert upload zones (dashed border,
drag+drop, click to browse, accepted: PDF/JPG/PNG max 10MB). On "upload": setTimeout
1-3s simulation, show progress bar, store file metadata. insuranceCert: date picker
for expiryDate. isoCertifications: multi-file zone.

StepServiceConfig.tsx: shippingLanes dynamic list (add/remove rows, each has
origin+destination Select from REGION_LIST). warehousePreferences multi-Select.
slaTier as 3 clickable Cards. billingInfo 3 Selects in grid.

StepReviewSubmit.tsx: read-only summary cards per step with "Edit" links calling
goToStep(n). Terms checkbox. Signature text input. Submit button full-width emerald.
```

---

### Prompt 11 · Onboarding Page + Sync Animations · 🎨 Claude Design

```
Build the onboarding page UI and sync micro-interactions for NexusOps.

1. src/app/onboarding/page.tsx ("use client")
   - Centered layout: max-w-2xl mx-auto py-12
   - Glassmorphism Card wrapping the form
   - Title above: "Vendor Onboarding" + subtitle
   - FormEngine component inside
   - Below card: auto-save status text ("Draft saved at 2:45 PM" / "Saving..." / "All changes saved ✓")
     text-xs text-slate-600

2. src/app/onboarding/layout.tsx
   - Wraps in QueryProvider
   - bg-slate-950 + subtle emerald-500/5 radial gradient at top center

3. src/components/onboarding/SyncStatusIndicator.tsx ("use client")
   - Shows per-step sync status from Zustand store
   - idle: nothing
   - syncing: Loader2 spinner + "Syncing..." text-xs slate-500
   - synced: emerald check + "Saved" fades in then out after 2s
   - error: red x + "Sync failed" + "Retry" text button
   - AnimatePresence between states

4. Micro-interactions:
   a. Input.tsx update: when error clears, briefly flash emerald-500 border 300ms
   b. StepComplianceDocs.tsx: drag-over → emerald border + emerald-500/5 bg + scale 1.01.
      Upload progress: thin emerald bar inside the zone.
      Upload complete: green check scales in with spring animation.
   c. Stepper.tsx enhancements:
      - Step complete: check icon bounces (spring stiffness 300, damping 20)
      - Connector line: width transition 0%→100% over 400ms ease-out on step completion
      - Active step: box-shadow pulse animation

5. After submit success:
   - toast.success("Vendor onboarding submitted for review!")
   - 5-6 small emerald dots scatter and fade (pure CSS keyframes)
   - After 2s: redirect to /dashboard
   - Emit vendor.created event via eventBus
```

---

### Prompt 12 · Onboarding Demo Harness · 🔵 Claude Code

```
Create a demo/debug harness for the NexusOps onboarding form.
For portfolio showcase and technical demonstration.

1. src/app/onboarding/demo/page.tsx ("use client")
   - Split layout: form left (65%), debug panel right (35%)
   - Same FormEngine component from /onboarding on the left

2. src/components/onboarding/DemoDebugPanel.tsx ("use client")
   Styled like a DevTools panel (monospace font, compact, muted).
   Sections:
   a. Quick Actions:
      - "Pre-fill Current Step": fills current step fields with faker data
      - "Pre-fill All Steps": fills all, navigates to review
      - "Trigger Sync Error": sets X-Simulate-Error header on next API call
      - "Simulate Slow Network": adds 3-5s delay via X-Simulate-Slow header
      - "Clear All Data": resetForm() + clear localStorage
   b. Form State: live JSON viewer of Zustand formData, syntax-highlighted,
      collapsible per step, updates as user types
   c. Sync Log: list of API calls (method, URL, status, duration ms, timestamp)
      green=success, red=failure. Log via a module-level array + useEffect subscription.
   d. Validation: per-step "Valid ✓" or "N errors" with list, live-updated
   e. Storage: shows localStorage nexusops_onboarding size in bytes + "Clear" button

3. Update src/app/api/vendors/draft/route.ts:
   - Check request headers: X-Simulate-Error → return 500
   - X-Simulate-Slow → simulateLatency(3000, 5000) instead of normal delay
```

---

## PHASE A3: Data Grid (Prompts 13–16)

---

### Prompt 13 · API Routes + Virtual Scroll Core · 🔵 Claude Code

```
Build the data grid API and TanStack Virtual core for NexusOps.

1. src/app/api/shipments/route.ts
   - GET: cursor, limit(default 50), sort, order, filters(JSON encoded FilterState)
   - Load cached generateShipments(100000, generateVendors(200))
   - Apply filterShipments() → sortShipments() → paginateShipments()
   - Return PaginatedResponse<Shipment> + totalCount of filtered set
   - simulateLatency(50, 200) — grid needs to feel fast

2. src/app/api/shipments/count/route.ts
   - GET with same filter params → { count, filteredFrom }
   - simulateLatency(30, 80)

3. src/hooks/useVirtualGrid.ts ("use client")
   - TanStack Infinite Query:
     queryKey: ['shipments', sort, order, filters]
     queryFn: fetch('/api/shipments?cursor=...&limit=50&sort=...&filters=...')
     getNextPageParam: returns cursor from last page
     initialPageParam: null
     staleTime: 30000
   - Flattens all pages to single rows array
   - Returns: rows, totalCount, isLoading, isFetchingNextPage, hasNextPage,
     fetchNextPage, sort, setSort, filters, setFilters, refetch
   - setSort/setFilters reset the infinite query (queryClient.resetQueries)

4. src/components/grid/VirtualizedGrid.tsx ("use client")
   - Uses @tanstack/react-virtual useVirtualizer
   - overflow-y-auto, full height (calc(100vh - header))
   - count: rows.length, estimateSize: ()=>44, overscan: 10
   - Sticky GridHeader (position:sticky top:0 z-10)
   - Virtual rows: absolute positioning with transform:translateY
   - Auto-fetch: when last virtual item index within 20 of rows.length → fetchNextPage()
   - Ghost rows: 3 skeleton rows below last real row at opacity 0.15, 0.08, 0.03
   - "Showing X-Y of Z" display

5. src/components/grid/GridHeader.tsx
   - Columns with widths: checkbox(40), Shipment ID(120), Vendor(160), Origin(120),
     Destination(120), Status(100), Weight(100), Value(100), Carrier(120), ETA(120), Customs(100)
   - Click to sort: none→asc→desc→none. Active: ChevronUp/Down, emerald-400 text.
   - bg-slate-900, text-xs uppercase tracking-wider, border-b border-slate-800, h-10

6. src/components/grid/GridRow.tsx — React.memo
   - Props: shipment, index, isSelected, onSelect, onRowClick
   - Alternating: even transparent, odd bg-white/[0.02]. Hover: bg-white/[0.04]
   - Shipment ID: font-mono cyan-400. Status: Badge variant mapped from status.
     Weight: "X,XXX kg". Value: USD format. Customs: Badge mapped.
   - React.memo comparator: only re-render on shipment.id change or isSelected change
   - data-grid-row attribute on the root element
```

---

### Prompt 14 · Filter Panel + Active Filters · 🎨 Claude Design

```
Build the filtering UI for the NexusOps data grid.

1. src/stores/grid-store.ts — Zustand:
   State: filters(FilterState), sort(SortState default {field:'createdAt',order:'desc'}),
   selectedRows(Set<string>), isFilterOpen, pendingFilters
   Actions: applyFilters(), clearFilters(), clearSingleFilter(key),
   toggleSort(field), toggleFilterPanel(), selectRow/deselectRow/selectAll/clearSelection,
   setPendingFilter(key, value)

2. FilterPanel.tsx (src/components/grid/)
   - Slide-in from right: Framer Motion x:'100%'→0, width 320px, full height
   - bg-slate-900, border-l border-slate-800
   - Header: "Filters" + active count Badge + "Clear All" link
   - Collapsible sections (chevron toggle):
     a. Status: checkbox group (Processing/In Transit/Delivered/Delayed/Cancelled)
     b. Carrier: searchable checkbox group using CARRIER_LIST
     c. Weight Range: dual range slider (0-50,000 kg), shows "X,XXX kg — Y,YYY kg"
     d. Value Range: dual range slider ($0-$500,000)
     e. Customs Status: checkbox group
     f. Date Range: two styled date inputs
   - Changes go to pendingFilters only. Footer: "Clear All" + "Apply Filters" sticky
   - Close on click outside, Escape, or X button

3. ActiveFilterBar.tsx (src/components/grid/)
   - Horizontal bar, only renders when active filters exist
   - Each filter as pill chip: bg-slate-800, text-xs, rounded-full, "label: value" + "×"
   - "Clear all" link right side
   - Framer Motion chips animate in/out

4. ServerProcessingIndicator.tsx (src/components/grid/)
   - Thin bar below ActiveFilterBar
   - idle: hidden (h-0)
   - processing: h-6, amber-500/10 bg, "Processing..." with spinner
   - done: h-6, emerald-500/10 bg, "Filtered X rows in Yms", fades after 2s
   - Track time: Date.now() on query start, compute duration on data arrival

5. Update useVirtualGrid.ts:
   - Read sort and filters from grid Zustand store
   - Track query timing for ServerProcessingIndicator
   - When filters/sort change in store, reset infinite query
```

---

### Prompt 15 · FPS Monitor + Performance · 🔵 Claude Code

```
Add FPS monitoring and performance optimizations to the NexusOps data grid.

1. src/components/grid/FPSBadge.tsx ("use client")
   - requestAnimationFrame loop tracking last 60 frame timestamps
   - FPS = 1000 / average delta. Display update: every 500ms.
   - Color: ≥55 emerald-400, ≥40 amber-400, <40 red-400
   - Tiny 60×16px SVG sparkline of last 30 FPS samples
   - cancelAnimationFrame on unmount

2. src/components/grid/VirtualizationOverlay.tsx ("use client")
   - Toggle with "V" key or bug icon button
   - Glass panel top-right, z-20, monospace font
   - Shows: DOM nodes (querySelectorAll('[data-grid-row]').length, update 500ms),
     rendered range (first/last virtualizer index), overscan row highlights
   - Minimap: 4px bar on grid right edge, shows viewport position as emerald rect

3. Performance optimizations:
   a. VirtualizedGrid.tsx: add will-change:transform, passive scroll listeners,
      throttle fetchNextPage (max once per 200ms), content-visibility:auto
   b. GridRow.tsx: verify memo comparator, add data-grid-row attr,
      CSS contain: layout style paint
   c. GridHeader.tsx: will-change:transform for sticky, z-index:10

4. Visual polish:
   a. Ghost rows: after last real row, 3 skeleton divs with same column layout,
      bg-slate-800/5 shimmer, opacity 0.15/0.08/0.03
   b. Scroll-to-top button: appears after 100 rows scrolled, round emerald button
      ChevronUp icon, Framer Motion fade + scale from 0.8
   c. Row enter: CSS opacity transition 0.7→1 over 150ms (no JS)
   d. Active sort column: emerald-400 header text + bg-emerald-500/[0.02] on cells
```

---

### Prompt 16 · Data Grid Page Assembly · 🔵 Claude Code

```
Assemble the complete data grid page for NexusOps.

1. src/app/data-grid/layout.tsx: QueryProvider, h-screen flex flex-col, bg-slate-950

2. src/app/data-grid/page.tsx ("use client")
   Layout:
   - Header (h-14): "Shipment Data" + total count + FPSBadge + Filter button
     (with active count Badge) + Export button (disabled, "Coming soon" tooltip)
   - ServerProcessingIndicator (0 or h-6)
   - ActiveFilterBar (conditional)
   - VirtualizedGrid (flex-1)
   - BulkActionBar (conditional when selectedRows.size > 0)

3. BulkActionBar.tsx (src/components/grid/)
   - Framer Motion y:60→0 when selectedRows.size > 0
   - "{n} rows selected" + Export Selected, Change Status, Clear Selection buttons
   - bg-slate-900 border-t border-slate-800

4. URL state sync:
   - Read filters/sort from URL search params on mount (useSearchParams)
   - When filters/sort change in store, update URL (useRouter.replace)
   - Format: /data-grid?status=delivered,in_transit&sort=value&order=desc
   - Enables: browser back/forward, shareable URLs, deep links from dashboard

5. Empty state: PackageX icon + "No shipments match your filters" + "Clear all filters" Button
6. Error state: AlertTriangle + error message + "Retry" Button
7. Loading: 8 staggered skeleton rows (50ms each)
8. Keyboard shortcuts (useEffect): "F"=toggle filters, "Esc"=close/deselect, "V"=overlay, "T"=scroll top
```

---

## PHASE A4: Integration + Polish (Prompts 17–18)

---

### Prompt 17 · App Shell: Sidebar + Layout + Navigation · 🎨 Claude Design

```
Design the app-wide navigation shell for NexusOps.

1. src/app/layout.tsx — Root layout
   - Geist font import
   - Metadata: "NexusOps | Enterprise Logistics Command Platform"
   - Flex row: Sidebar (left) + main content (right, flex-1)
   - Providers: QueryProvider, MockRealtimeProvider, ToastContainer
   - bg-slate-950 text-slate-100 antialiased

2. src/components/layout/Sidebar.tsx ("use client")
   - w-64 expanded, w-16 collapsed. Toggle: "[" key or chevron button.
   - bg-slate-900 border-r border-slate-800 h-screen sticky top-0
   - Logo: "NexusOps" + hexagon icon when expanded, icon only when collapsed
   - Nav items: Dashboard(LayoutDashboard/→/dashboard), Onboard Vendor(UserPlus/→/onboarding),
     Shipment Data(Database/→/data-grid), Settings(Settings/→# disabled)
   - Active: bg-emerald-500/10 text-emerald-400 border-l-2 border-emerald-500
   - Hover: bg-white/5. Collapsed: icon + tooltip only.
   - Bottom: connection status dot + "Connected"/"Offline" text (useConnectionStatus)
   - Width transition: 200ms ease-out. Store collapsed in localStorage.

3. src/components/layout/TopBar.tsx ("use client")
   - h-14 border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-20
   - Left: Breadcrumb from usePathname()
   - Right: Bell icon + unread count Badge + "NO" user avatar (bg-emerald-500/20 text-emerald-400)

4. Cross-module navigation (verify all work):
   - Dashboard KPI click → /data-grid?status=delayed
   - Activity feed event → /data-grid?search={vendorName}
   - "+ New Vendor" → /onboarding
   - Onboarding submit → /dashboard
   - src/app/page.tsx: redirect() to /dashboard
```

---

### Prompt 18 · Final Polish + Accessibility · 🔵 Claude Code

```
Final pass: loading states, error boundaries, accessibility, and README.

1. Loading skeletons:
   src/app/dashboard/loading.tsx: 4 skeleton KPI cards + skeleton chart + skeleton feed
   src/app/onboarding/loading.tsx: stepper skeleton (5 circles + lines) + form fields
   src/app/data-grid/loading.tsx: header skeleton + 8 staggered skeleton rows

2. Error boundaries:
   src/app/dashboard/error.tsx, onboarding/error.tsx, data-grid/error.tsx:
   Each: AlertTriangle icon, error message, reset() button, "Go Home" link

3. Accessibility — update all components:
   - Sidebar: <nav aria-label="Main navigation">, aria-current="page" on active link
   - Stepper: role="list", aria-current="step"
   - Data grid: role="grid", aria-rowcount={totalCount}, aria-sort on sorted column,
     role="row"/"columnheader"/"gridcell"
   - Toasts: role="alert" aria-live="assertive"
   - FilterPanel: role="dialog" aria-label="Filter shipments", focus trap
   - All icon-only buttons: aria-label
   - Skip nav: invisible link at top of layout jumping to main content

4. README.md:
   - Project overview + "getting started" (npm install, npm run dev)
   - Architecture: mock-first approach explained
   - Tech stack table matching the job spec
   - The 3-module data lifecycle
   - Note: "Phase B connects a real Node.js + PostgreSQL backend"
   - Performance targets: 60 FPS / <50 DOM nodes / <1s cache invalidation

▲ DEPLOY CHECKPOINT: Full frontend on Vercel. Phase A complete.
```

---

# ═══════════════════════════════════════════
# PHASE B: REAL BACKEND
# Prompts 19–28
# ═══════════════════════════════════════════

> **Before starting Phase B**, make sure you've read the
> learning resources section at the bottom of this document.
> Specifically: Node.js basics, Express.js, PostgreSQL fundamentals,
> Prisma, and Docker. You don't need to be an expert — just familiar.

## Pre-flight: Backend Scaffolding

Run this ONCE before Prompt 19:

```bash
# In the nexusops project root, create a backend folder
mkdir backend && cd backend

npm init -y
npm install express cors dotenv helmet morgan \
  @prisma/client prisma zod \
  socket.io jsonwebtoken bcryptjs uuid
npm install -D typescript ts-node-dev @types/node @types/express \
  @types/cors @types/morgan @types/jsonwebtoken @types/bcryptjs vitest

# Initialize TypeScript
npx tsc --init

# Initialize Prisma
npx prisma init --datasource-provider postgresql
```

Your folder structure:
```
nexusops/
├── src/                    ← Next.js frontend (Phase A)
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── middleware/
│   │   └── lib/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── .env
│   └── package.json
└── docker-compose.yml      ← Created in Prompt 19
```

---

### Prompt 19 · Docker + PostgreSQL Setup · 🔵 Claude Code

```
Set up the local development environment for NexusOps backend.
I'm new to Docker and PostgreSQL — explain what each file does briefly.

Create:

1. docker-compose.yml (in project ROOT, not backend/):
   Services:
   - postgres:
     image: postgres:16-alpine
     container_name: nexusops-db
     environment: POSTGRES_DB=nexusops, POSTGRES_USER=nexusops,
       POSTGRES_PASSWORD=nexusops_dev_password
     ports: "5432:5432"
     volumes: nexusops-postgres-data:/var/lib/postgresql/data
     healthcheck: pg_isready -U nexusops
   - redis (optional, for caching later):
     image: redis:7-alpine
     container_name: nexusops-redis
     ports: "6379:6379"
   volumes: nexusops-postgres-data:

2. backend/.env:
   DATABASE_URL="postgresql://nexusops:nexusops_dev_password@localhost:5432/nexusops"
   PORT=3001
   NODE_ENV=development
   JWT_SECRET=nexusops_dev_secret_change_in_production
   CORS_ORIGIN=http://localhost:3000

3. backend/.env.example (same keys, no real values):
   DATABASE_URL=""
   PORT=3001
   NODE_ENV=development
   JWT_SECRET=""
   CORS_ORIGIN=http://localhost:3000

4. Add to root .gitignore:
   backend/.env
   backend/node_modules
   postgres-data/

5. backend/src/lib/prisma.ts:
   - PrismaClient singleton (standard pattern for Node.js)
   - Export: prisma

6. backend/tsconfig.json:
   { "compilerOptions": { "target": "ES2022", "module": "commonjs",
     "lib": ["ES2022"], "outDir": "./dist", "rootDir": "./src",
     "strict": true, "esModuleInterop": true, "resolveJsonModule": true,
     "skipLibCheck": true } }

7. backend/package.json scripts:
   "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
   "build": "tsc",
   "start": "node dist/index.ts",
   "prisma:migrate": "prisma migrate dev",
   "prisma:studio": "prisma studio",
   "prisma:seed": "ts-node-dev prisma/seed.ts"

Instructions to start development (add as comment at top of file):
# Start: docker compose up -d && cd backend && npm run dev
# Stop: docker compose down
# View DB: npx prisma studio
```

---

### Prompt 20 · Prisma Schema + Migrations · 🔵 Claude Code

```
Create the PostgreSQL database schema for NexusOps using Prisma.
I'm new to databases — explain the key decisions briefly.

File: backend/prisma/schema.prisma

Models needed (from frontend types in src/types/index.ts):

Vendor {
  id          String @id @default(uuid())
  legalName   String
  registrationNumber String
  country     String
  street      String
  city        String
  state       String
  postalCode  String
  taxId       String
  firstName   String
  lastName    String
  email       String @unique
  phone       String
  role        VendorRole (enum)
  complianceStatus ComplianceStatus (enum, default PENDING)
  onboardingStep Int @default(1)
  slaTier     SlaTier (enum, default STANDARD)
  status      VendorStatus (enum, default DRAFT)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  shipments   Shipment[]
  documents   Document[]
  shippingLanes ShippingLane[]
  warehousePreferences VendorWarehouse[]
}

Document {
  id         String @id @default(uuid())
  vendorId   String
  vendor     Vendor @relation(...)
  fileName   String
  fileType   String
  fileSize   Int
  uploadedAt DateTime @default(now())
  expiryDate DateTime?
  documentType DocumentType (enum)
}

ShippingLane {
  id          String @id @default(uuid())
  vendorId    String
  vendor      Vendor @relation(...)
  origin      String
  destination String
}

Shipment {
  id             String @id @default(uuid())
  vendorId       String
  vendor         Vendor @relation(...)
  origin         String
  destination    String
  status         ShipmentStatus (enum, default PROCESSING)
  weight         Decimal
  value          Decimal
  carrier        String
  eta            DateTime
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
  customsStatus  CustomsStatus (enum, default PENDING)
  trackingNumber String @unique @default(uuid())
}

ActivityLog {
  id         String @id @default(uuid())
  type       String
  message    String
  vendorId   String?
  shipmentId String?
  severity   String
  createdAt  DateTime @default(now())
}

Enums: VendorRole, ComplianceStatus, SlaTier, VendorStatus, ShipmentStatus,
CustomsStatus, DocumentType

Indexes:
- Shipment: @@index([vendorId]), @@index([status]), @@index([carrier]),
  @@index([createdAt]), @@index([customsStatus])
- Vendor: @@index([complianceStatus]), @@index([status])
- ActivityLog: @@index([createdAt])

Also create backend/prisma/seed.ts:
- Uses @faker-js/faker with seed(42)
- Creates 200 vendors, 100,000 shipments, 30 activity logs
- Same distributions as the frontend mock data (60% active, 40% delivered etc.)
- Use prisma.createMany() where possible for performance
- Log progress: "Creating vendors...", "Creating shipments (this may take a minute)..."
- Total seed time should be < 2 minutes

Run instructions (as comments):
# npx prisma migrate dev --name init
# npm run prisma:seed
```

---

### Prompt 21 · Express Server + Middleware · 🔵 Claude Code

```
Create the Express.js server for NexusOps backend.
I'm new to Node.js backend — keep it clear.

1. backend/src/index.ts — Main server:
   - Express app + http.createServer (needed for Socket.io later)
   - Middleware: helmet(), cors({ origin: process.env.CORS_ORIGIN, credentials: true }),
     morgan('dev'), express.json({ limit: '10mb' })
   - Routes mounting (placeholders for now):
     app.use('/api/vendors', vendorRouter)
     app.use('/api/shipments', shipmentRouter)
     app.use('/api/analytics', analyticsRouter)
     app.use('/api/auth', authRouter)
   - Health check: GET /health → { status: 'ok', timestamp, uptime }
   - 404 handler: returns JSON { error: 'Not found' }
   - Error handler middleware: catches all errors, returns JSON { error, message },
     status 500 or error.statusCode if set
   - Listen on PORT from .env, log "NexusOps API running on port X"

2. backend/src/middleware/error-handler.ts:
   - Custom AppError class: extends Error, has statusCode, isOperational fields
   - errorHandler middleware: logs non-operational errors, returns sanitized response
   - asyncHandler(fn): wraps async route handlers, catches promise rejections

3. backend/src/middleware/validate.ts:
   - validateBody(schema: ZodSchema): middleware that parses req.body with Zod,
     returns 400 with { error: 'Validation failed', details: zodError.errors } on failure

4. backend/src/middleware/auth.ts:
   - Simple JWT middleware: reads Authorization: Bearer <token> header,
     verifies with JWT_SECRET, attaches user to req.user
   - For now, create a simple demo auth: GET /api/auth/demo-token returns a valid
     JWT so the frontend can always authenticate without a login flow

5. backend/src/lib/response.ts:
   - success(res, data, statusCode=200): standard success response format
   - paginated(res, data, cursor, hasMore, totalCount): paginated response
   - error(res, message, statusCode=400): standard error response

Test: run `npm run dev`, hit http://localhost:3001/health — should return 200.
```

---

### Prompt 22 · Vendors REST API · 🔵 Claude Code

```
Build the Vendors REST API for NexusOps.

Uses: Prisma from backend/src/lib/prisma.ts, AppError + asyncHandler from middleware,
validateBody from middleware/validate.ts, Zod for request validation.

1. backend/src/routes/vendors.ts — Express Router:
   POST   /                → create vendor draft
   GET    /:id             → get vendor by ID
   PATCH  /:id             → update vendor (partial)
   POST   /:id/submit      → submit completed onboarding
   GET    /                → list vendors (with pagination + filters)
   DELETE /:id             → soft delete (set status=SUSPENDED)

2. backend/src/controllers/vendor.controller.ts:

createDraft: validates body with Zod (legalName required, rest optional),
  creates Vendor with status=DRAFT, returns { vendorId, status, createdAt }

updateDraft: validates body (all fields optional), updates vendor,
  calculates completedSteps based on which step groups have data,
  returns { vendorId, status, updatedAt, completedSteps: number[] }

submitVendor: validates ALL onboarding fields are present using step schemas,
  sets status='ACTIVE', complianceStatus='PENDING', onboardingStep=5,
  creates ActivityLog entry, emits socket event (placeholder),
  returns { vendorId, status: 'pending_review' }

getVendor: finds by id, throws AppError(404) if not found,
  returns vendor with all relations (documents, shippingLanes)

listVendors: accepts ?status=, ?complianceStatus=, ?search=, ?cursor=, ?limit=50
  Cursor-based pagination using createdAt as cursor
  Returns PaginatedResponse<Vendor>

3. backend/src/routes/vendors.ts — Zod schemas for request validation:
   createDraftSchema: legalName required, all other Vendor fields optional
   updateDraftSchema: all fields optional
   submitSchema: all required fields (mirror the frontend Zod schemas)

4. Vitest tests: backend/src/controllers/vendor.controller.test.ts
   - Mock prisma client
   - Test: createDraft creates vendor and returns correct shape
   - Test: submitVendor returns 400 if required fields missing
   - Test: getVendor returns 404 for nonexistent ID
```

---

### Prompt 23 · Shipments REST API · 🔵 Claude Code

```
Build the Shipments REST API for NexusOps. This powers the data grid.
Performance is critical — the endpoint must handle cursor-based pagination
efficiently with 100,000+ rows.

1. backend/src/routes/shipments.ts — Express Router:
   GET  /        → list with cursor pagination + filters + sort
   GET  /count   → filtered count only
   GET  /:id     → single shipment
   POST /export  → generate export (CSV, returns URL or base64)

2. backend/src/controllers/shipment.controller.ts:

listShipments: 
  Query params: cursor, limit(default 50 max 100), sort(field), order('asc'|'desc'),
  filters: status(comma-separated), carrier(comma-separated), weightMin, weightMax,
  valueMin, valueMax, dateFrom, dateTo, customsStatus(comma-separated), search
  
  Prisma query with:
  - where clause building:
    status: { in: statuses }
    carrier: { in: carriers }
    weight: { gte: weightMin, lte: weightMax }
    value: { gte: valueMin, lte: valueMax }
    eta: { gte: dateFrom, lte: dateTo }
    customsStatus: { in: customsStatuses }
    OR (for search): [{ id: { contains: search, mode: 'insensitive' } },
      { vendor: { legalName: { contains: search, mode: 'insensitive' } } },
      { trackingNumber: { contains: search } },
      { origin: { contains: search, mode: 'insensitive' } },
      { destination: { contains: search, mode: 'insensitive' } }]
  - orderBy: dynamic from sort+order params (default: createdAt desc)
  - cursor: use { id: cursor } for cursor-based pagination
  - take: limit + 1 (to check hasMore)
  - include: { vendor: { select: { legalName: true } } }
  
  Response: PaginatedResponse<Shipment> with totalCount from separate count query

countShipments: same where clause, prisma.shipment.count(), fast response

3. Query optimization:
   - All filter fields are indexed (from Prompt 20 schema)
   - Use select to only return needed columns (don't return vendor.documents etc.)
   - Vendor name: use vendor.legalName from the include

4. backend/src/controllers/shipment.controller.test.ts:
   - Test: listShipments returns paginated data
   - Test: cursor pagination returns correct next page
   - Test: status filter works correctly
   - Test: search matches vendorName
```

---

### Prompt 24 · Analytics API · 🔵 Claude Code

```
Build the Analytics REST API for NexusOps dashboard.

backend/src/routes/analytics.ts — Express Router:
GET /kpis         → 4 KPI cards with real data
GET /throughput   → hourly throughput data
GET /geo          → heatmap matrix data

backend/src/controllers/analytics.controller.ts:

getKPIs:
  Run 4 parallel Prisma queries (Promise.all):
  1. totalActiveVendors: prisma.vendor.count({ where: { status: 'ACTIVE' } })
  2. avgOnboardingTime: complex query — calculate average time between
     vendor.createdAt and when status changed to ACTIVE
     (approximation: use updatedAt for now). Convert to hours.
  3. shipmentsThisMonth: prisma.shipment.count({ where: { createdAt: { gte: startOfMonth } } })
  4. slaCompliance: count(status=DELIVERED) / count(total this month) * 100
  
  For sparklineData: run 12 data points (last 12 hours/days) for each metric.
  Return AnalyticsKPI[] matching the frontend type.

getThroughput:
  Query param: range('1h'|'6h'|'24h')
  Generate time buckets (e.g., 24h = 24 hourly buckets)
  For each bucket: count total, count where status=DELIVERED (onTime), count DELAYED
  Use prisma.$queryRaw for the time-series grouping query (PostgreSQL DATE_TRUNC)
  Return ThroughputPoint[]

getGeoData:
  Group shipments by origin+destination using prisma.shipment.groupBy
  Map to HeatmapCell[], get top 8 origins and top 8 destinations
  Calculate percentages
  Return HeatmapData

Cache responses:
  Use an in-memory Map with TTL (simple implementation, no Redis yet):
  - KPIs: 5 second TTL
  - Throughput: 10 second TTL
  - Geo: 30 second TTL
  
  Cache pattern:
  const cached = cache.get(key)
  if (cached && Date.now() - cached.ts < TTL) return cached.data
  const fresh = await computeData()
  cache.set(key, { data: fresh, ts: Date.now() })
  return fresh
```

---

### Prompt 25 · Socket.io Real-time Events · 🔵 Claude Code

```
Add real WebSocket events to the NexusOps backend using Socket.io.
This replaces the frontend setInterval mock.

1. backend/src/lib/socket.ts:
   - Create Socket.io server attached to the http.Server from index.ts
   - CORS: same origin as Express cors config
   - Export: io (Socket.io Server instance), emitEvent(type, data) helper

2. Update backend/src/index.ts:
   - Create http.createServer(app), attach socket.ts
   - Listen on httpServer, not app

3. Event emission points — update these controllers to emit after DB writes:
   - vendor.controller.ts submitVendor: io.emit('vendor.created', { vendorId, legalName, ... })
   - shipment.controller.ts (add a simulateShipmentUpdates function):
     setInterval every 3-5s: picks random shipment, updates status, emits 'shipment.status_changed'
     This simulates real logistics movement for the demo.
   - analytics.controller.ts: emit 'system.metrics' every 10s with fresh KPIs

4. Socket.io events spec:
   All events follow ActivityEvent shape from src/types/index.ts
   Event names: 'vendor.created', 'vendor.updated', 'shipment.delivered',
   'shipment.delayed', 'alert.sla_breach', 'system.metrics'

5. backend/src/lib/socket-client.ts (frontend-side, in src/lib/):
   - Replace mock-realtime.ts's setInterval with real Socket.io client
   - npm install socket.io-client in the frontend package
   - Connect to process.env.NEXT_PUBLIC_API_URL (the backend URL)
   - On connect: update connection store to 'connected'
   - On disconnect: update to 'disconnected', auto-retry
   - On event: emit via eventBus (same interface as before)
   - Export: realSocketClient

6. Create NEXT_PUBLIC_API_URL env var in frontend:
   - .env.local: NEXT_PUBLIC_API_URL=http://localhost:3001
   - Frontend code still uses eventBus — socket client just feeds events into it
   - This means zero frontend component changes
```

---

### Prompt 26 · API Tests with Vitest · 🔵 Claude Code

```
Write API integration tests for the NexusOps backend using Vitest.

Setup: backend/vitest.config.ts + test database (use a separate DB URL for tests).

1. backend/vitest.config.ts:
   { test: { environment: 'node', setupFiles: ['./src/tests/setup.ts'],
     globalSetup: ['./src/tests/global-setup.ts'] } }

2. backend/src/tests/global-setup.ts:
   - Before all: run prisma migrate deploy (uses TEST_DATABASE_URL)
   - After all: run prisma migrate reset --force (clean up)

3. backend/src/tests/setup.ts:
   - Before each test file: truncate all tables (reset to clean state)
   - Create standard test fixtures (1 vendor, 10 shipments)

4. backend/src/tests/vendors.test.ts:
   - POST /api/vendors → creates draft vendor
   - PATCH /api/vendors/:id → updates draft
   - POST /api/vendors/:id/submit → rejects if missing fields
   - POST /api/vendors/:id/submit → succeeds with complete data
   - GET /api/vendors/:id → returns 404 for missing ID
   - GET /api/vendors → returns paginated list

5. backend/src/tests/shipments.test.ts:
   - GET /api/shipments → returns 50 rows default
   - GET /api/shipments?status=delivered → filters correctly
   - GET /api/shipments?search=jakarta → searches origin field
   - GET /api/shipments?cursor=X → returns next page
   - GET /api/shipments/count → returns total count

Add to package.json: "test": "vitest", "test:coverage": "vitest --coverage"
```

---

### Prompt 27 · Auth + Rate Limiting · 🔵 Claude Code

```
Add basic authentication and rate limiting to the NexusOps backend.
Keep it simple — this is portfolio-level, not production auth.

1. backend/src/routes/auth.ts:
   POST /login:
   - Accept { email, password }
   - For demo: hardcode a test user (email: admin@nexusops.com, password: nexusops123)
   - Hash comparison with bcryptjs
   - Return JWT: { token, expiresIn: '24h', user: { id, email, role } }
   
   GET /demo-token:
   - Returns a valid JWT for the demo user without password
   - This is what the frontend uses in dev mode
   
   GET /me: (protected)
   - Returns current user from req.user (set by auth middleware)

2. backend/src/middleware/rate-limit.ts:
   - Simple in-memory rate limiter (no Redis yet)
   - Track requests per IP in a Map with timestamps
   - General limit: 100 req/min per IP
   - Stricter limit for /api/shipments: 30 req/min (data-heavy endpoint)
   - Returns 429 with { error: 'Too many requests', retryAfter } on limit hit
   - Clean up old entries every 5 minutes

3. Apply auth middleware selectively:
   - Public (no auth needed): GET /health, POST /api/auth/login, GET /api/auth/demo-token
   - Protected: all other routes (apply authMiddleware in index.ts before routes)
   
4. Update frontend: src/lib/api-client.ts
   - On app load: GET /api/auth/demo-token, store JWT in memory (not localStorage)
   - Attach Authorization: Bearer <token> header to all API calls
   - On 401: re-fetch demo token and retry once
```

---

### Prompt 28 · Backend README + Postman Collection · 🔵 Claude Code

```
Document the NexusOps backend and create a Postman collection.

1. backend/README.md:
   ## NexusOps Backend API
   ### Quick Start
   - Prerequisites: Node.js 20+, Docker
   - Start: docker compose up -d && npm install && npm run prisma:migrate && npm run prisma:seed && npm run dev
   ### Architecture
   - Express.js + TypeScript
   - PostgreSQL 16 via Prisma ORM
   - Socket.io for real-time events
   - JWT authentication
   ### Endpoints table (all routes, method, auth required, description)
   ### Environment Variables (reference .env.example)
   ### Database Schema (brief description of each model)
   ### Running Tests: npm test

2. backend/postman/nexusops-api.json — Postman collection v2.1:
   Collections:
   - Auth: POST /auth/login, GET /auth/demo-token, GET /auth/me
   - Vendors: POST /, GET /:id, PATCH /:id, POST /:id/submit, GET /
   - Shipments: GET / (with all filter examples), GET /count, GET /:id
   - Analytics: GET /kpis, GET /throughput?range=24h, GET /geo
   - Health: GET /health
   
   Each request:
   - Pre-request script: if no token in collection vars, get demo-token first
   - Example request body where applicable
   - Tests script: check status 200, check response has data field
   
   Environment: nexusops-local with BASE_URL=http://localhost:3001/api, TOKEN=""
```

---

# ═══════════════════════════════════════════
# PHASE C: CONNECT FRONTEND TO REAL BACKEND
# Prompts 29–32
# ═══════════════════════════════════════════

---

### Prompt 29 · API Client + Environment Config · 🔵 Claude Code

```
Connect the NexusOps frontend to the real backend API.
Replace mock route handlers with calls to the real Express server.

1. Create src/lib/api-client.ts — Typed fetch wrapper:
   - Base URL: process.env.NEXT_PUBLIC_API_URL (http://localhost:3001 in dev)
   - Auto-attach JWT: reads from memory store, adds Authorization header
   - On 401: fetch new demo-token, retry request once
   - On network error: throw with descriptive message
   - Methods: get<T>(path), post<T>(path, body), patch<T>(path, body), del<T>(path)
   - All return ApiResponse<T> from src/types/index.ts

2. Create src/stores/auth-store.ts — Zustand:
   - State: token (string | null), isAuthenticated
   - Actions: setToken(token), clearToken(), initAuth()
   - initAuth(): calls GET /api/auth/demo-token, stores token

3. Replace mock API routes with real API calls:

   Update src/hooks/useAnalytics.ts:
   - useKPIs: queryFn now calls apiClient.get<AnalyticsKPI[]>('/analytics/kpis')
   - useThroughput: apiClient.get<ThroughputPoint[]>('/analytics/throughput?range=...')
   - useGeoData: apiClient.get<HeatmapData>('/analytics/geo')

   Update src/hooks/useVirtualGrid.ts:
   - queryFn: apiClient.get<PaginatedResponse<Shipment>>('/shipments?...')
     Build query string from cursor/filters/sort

   Update src/stores/onboarding-store.ts mutations:
   - Draft save: apiClient.post/patch('/vendors', body) or apiClient.patch('/vendors/:id', body)
   - Submit: apiClient.post('/vendors/:id/submit', body)

4. Update src/lib/mock-realtime.ts:
   - If NEXT_PUBLIC_API_URL is set: use socket.io-client (Prompt 25's realSocketClient)
   - If not set (pure frontend mode): fall back to the setInterval mock
   - This keeps Phase A still working standalone

5. Add to frontend .env.local:
   NEXT_PUBLIC_API_URL=http://localhost:3001
   NEXT_PUBLIC_USE_MOCK=false

6. Add to frontend .env.example:
   NEXT_PUBLIC_API_URL=
   NEXT_PUBLIC_USE_MOCK=true
```

---

### Prompt 30 · Data Migration: Seed → Real Flow · 🔵 Claude Code

```
Verify the full data flow works end-to-end with real database.

1. Create backend/src/scripts/verify-connection.ts:
   - Connect to DB, count vendors and shipments
   - Log: "✓ Connected: X vendors, Y shipments"
   - Run: npx ts-node src/scripts/verify-connection.ts

2. Integration test: full onboarding flow (frontend → backend → DB):
   Create backend/src/tests/e2e/onboarding-flow.test.ts:
   - POST /auth/demo-token → get JWT
   - POST /vendors → create draft (verify in DB)
   - PATCH /vendors/:id × 4 → update steps 1-4
   - POST /vendors/:id/submit → submit (verify status=ACTIVE in DB)
   - GET /vendors/:id → verify all data persisted correctly

3. Integration test: data grid flow:
   Create backend/src/tests/e2e/grid-flow.test.ts:
   - GET /shipments → verify 50 rows, correct shape
   - GET /shipments?status=delivered&sort=value&order=desc → verify filtering + sorting
   - GET /shipments?cursor=X → verify page 2 data
   - GET /shipments/count?status=delayed → verify count matches

4. Fix any type mismatches between:
   - Prisma output types vs frontend src/types/index.ts
   - Common issues: Date vs string for timestamps, Decimal vs number for weight/value
   - Create backend/src/lib/transformers.ts:
     - vendorToApiShape(vendor: PrismaVendor): Vendor
     - shipmentToApiShape(shipment: PrismaShipment): Shipment
   - Apply transformers in all controllers

5. Update frontend to handle real data shapes:
   - Dates: format with date-fns in display components (already done if using formatRelativeTime)
   - Amounts: Prisma Decimal serializes as string in JSON — parse to number in transformers
```

---

### Prompt 31 · Real-time Socket Integration · 🔵 Claude Code

```
Wire the frontend real-time feed to the real Socket.io backend.

1. src/lib/socket-client.ts (create in frontend src/lib/):
   "use client"
   - import { io } from 'socket.io-client'
   - Only creates connection if NEXT_PUBLIC_API_URL is set
   - Singleton pattern (don't create multiple connections)
   - On connect: connectionStore.setStatus('connected')
   - On disconnect: connectionStore.setStatus('disconnected')
   - On connect_error: connectionStore.setStatus('reconnecting')
   - On any ActivityEvent type: eventBus.emit(event.type, event)
   - exportSocket() for direct access if needed

2. Update src/lib/mock-realtime.ts:
   Rename to src/lib/realtime-provider.tsx
   "use client"
   - If process.env.NEXT_PUBLIC_API_URL is defined AND NEXT_PUBLIC_USE_MOCK !== 'true':
     Initialize socket-client.ts on mount, cleanup on unmount
   - Else: use the original setInterval mock
   - Keep the same ConnectionStatus Zustand store interface

3. Verify the event cycle works end-to-end:
   a. Open the frontend dashboard
   b. Open Postman, call POST /api/vendors/:id/submit with a draft vendor
   c. The dashboard's activity feed should show the vendor.created event immediately
   d. The KPI card for "Total Active Vendors" should update within 1-2 seconds
   (TanStack Query sees the socket event → invalidates → refetches → updates UI)

4. Add a "Live Data" vs "Mock Data" indicator to the CacheStatusWidget:
   - Shows "● Live API" in emerald when connected to real backend
   - Shows "● Mock Data" in amber when using setInterval mock
   - Based on NEXT_PUBLIC_USE_MOCK env var + connection status
```

---

### Prompt 32 · Full Stack Health Check · 🔵 Claude Code

```
Final verification and cleanup before deployment.

1. Create a full-stack health check script: scripts/health-check.ts
   (in project root, runs with npx ts-node)
   Checks:
   - Docker PostgreSQL is running (try connecting via prisma)
   - Backend API is responding (GET http://localhost:3001/health)
   - Frontend is running (GET http://localhost:3000)
   - Socket.io is connecting (brief socket client test)
   Logs: ✓ or ✗ per check with helpful error messages

2. Fix any CORS issues:
   - Verify backend cors config allows http://localhost:3000
   - Verify Socket.io cors matches
   - Add withCredentials: true to socket client if needed

3. Update the onboarding form's demo harness (Prompt 12):
   - Add "API Mode" toggle: switches between mock and real API
   - Shows which API calls are going to the real backend
   - Log panel now shows the full API URL per request

4. End-to-end manual test checklist (document in README):
   [ ] Create vendor via onboarding form → appears in dashboard activity feed
   [ ] Dashboard KPI updates within 2s of vendor creation
   [ ] Data grid shows vendor's shipments via search
   [ ] Disconnect WebSocket → reconnecting bar shows in dashboard
   [ ] Filter shipments by carrier → server processes, returns filtered rows
   [ ] Grid scroll to 5000+ rows maintains 60 FPS
```

---

# ═══════════════════════════════════════════
# PHASE D: CI/CD + DEPLOYMENT
# Prompts 33–36
# ═══════════════════════════════════════════

---

### Prompt 33 · GitHub Actions CI Pipeline · 🔵 Claude Code

```
Create the GitHub Actions CI pipeline for NexusOps.
I'm new to CI/CD — explain each step briefly.

File: .github/workflows/ci.yml

Triggers: push to main and develop, pull_request to main

Jobs:

1. test-frontend:
   runs-on: ubuntu-latest
   steps:
   - checkout
   - node 20 setup
   - npm ci (install)
   - npx tsc --noEmit (type check)
   - npx next lint (lint)
   - npm run build (verify build succeeds)

2. test-backend:
   runs-on: ubuntu-latest
   services:
     postgres:
       image: postgres:16-alpine
       env: POSTGRES_DB=nexusops_test, POSTGRES_USER=test, POSTGRES_PASSWORD=test
       ports: 5432:5432
       options: --health-cmd pg_isready ...
   steps:
   - checkout
   - node 20 setup
   - cd backend && npm ci
   - npx prisma migrate deploy (uses TEST_DATABASE_URL secret)
   - npm test (vitest)
   env:
     DATABASE_URL: postgresql://test:test@localhost:5432/nexusops_test
     JWT_SECRET: test-secret

3. build-docker:
   runs-on: ubuntu-latest
   needs: [test-frontend, test-backend]
   steps:
   - checkout
   - docker build backend (using Dockerfile from Prompt 34)
   - If main branch: push to GitHub Container Registry (ghcr.io)

Secrets needed (document in README):
- TEST_DATABASE_URL (for CI test database)

Also create .github/workflows/deploy.yml:
Trigger: push to main only, after ci.yml passes
- Deploy frontend to Vercel (via vercel CLI or GitHub integration)
- Deploy backend to Railway (via railway CLI)
Document the manual setup steps needed.
```

---

### Prompt 34 · Docker Production Build · 🔵 Claude Code

```
Create production Docker configuration for the NexusOps backend.

1. backend/Dockerfile:
   Multi-stage build:
   
   Stage 1 (deps):
   FROM node:20-alpine AS deps
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production
   
   Stage 2 (builder):
   FROM node:20-alpine AS builder
   WORKDIR /app
   COPY . .
   RUN npm ci && npm run build (tsc)
   
   Stage 3 (runner):
   FROM node:20-alpine AS runner
   WORKDIR /app
   ENV NODE_ENV=production
   COPY --from=deps /app/node_modules ./node_modules
   COPY --from=builder /app/dist ./dist
   COPY --from=builder /app/prisma ./prisma
   RUN addgroup -S nexusops && adduser -S nexusops -G nexusops
   USER nexusops
   EXPOSE 3001
   CMD ["node", "dist/index.js"]

2. backend/.dockerignore:
   node_modules, .env, dist, coverage, *.test.ts, README.md

3. docker-compose.prod.yml (in project root):
   Services:
   - postgres: same as docker-compose.yml but no exposed ports (internal only)
   - backend:
     build: ./backend
     depends_on: postgres (with health check condition)
     environment: reads from .env.prod
     ports: "3001:3001"
     restart: unless-stopped

4. Update docker-compose.yml (dev) to match the split:
   Add comment: "Development only — use docker-compose.prod.yml for production"

5. backend/src/lib/prisma-migrate.ts:
   - Script that runs prisma migrate deploy on startup (for production)
   - Called before starting the server in index.ts when NODE_ENV=production
   - Logs: "Running migrations..." → "Migrations complete"
   
6. Add to backend/package.json:
   "docker:build": "docker build -t nexusops-backend .",
   "docker:run": "docker run -p 3001:3001 --env-file .env nexusops-backend"
```

---

### Prompt 35 · Railway Deployment · 🔵 Claude Code

```
Deploy the NexusOps backend to Railway. Document every step clearly.

Note: Railway is a cloud platform that runs Docker containers and hosts PostgreSQL.
It's beginner-friendly — no server management needed.

Create docs/deployment/railway.md:

## NexusOps Backend — Railway Deployment Guide

### Prerequisites
- Railway account (railway.app, free tier works)
- Railway CLI: npm install -g @railway/cli

### Step 1: Create Railway Project
railway login
railway init (in the nexusops root)
railway link (connect to existing project or create new)

### Step 2: Add PostgreSQL
In the Railway dashboard:
- New service → Add Database → PostgreSQL
- Note the DATABASE_URL from the Variables tab

### Step 3: Set Environment Variables
In Railway dashboard → Backend service → Variables:
DATABASE_URL (from step 2 — Railway sets this automatically if using Railway Postgres)
PORT=3001
NODE_ENV=production
JWT_SECRET=(generate with: openssl rand -base64 32)
CORS_ORIGIN=https://your-nexusops.vercel.app

### Step 4: Deploy
railway up --service backend
(deploys the Dockerfile)

### Step 5: Run Migrations + Seed
railway run --service backend npm run prisma:migrate
railway run --service backend npm run prisma:seed

### Step 6: Verify
railway open (opens the Railway dashboard)
curl https://your-backend.railway.app/health → should return 200

### Connecting Frontend to Deployed Backend
In Vercel dashboard → nexusops project → Settings → Environment Variables:
NEXT_PUBLIC_API_URL=https://your-backend.railway.app
NEXT_PUBLIC_USE_MOCK=false

### Common Issues + Fixes
- Build fails: check backend/Dockerfile COPY paths
- Migration fails: check DATABASE_URL format
- CORS errors: update CORS_ORIGIN to match Vercel domain
- Socket.io not connecting: Railway supports WebSocket by default

---

Also create docs/deployment/vercel.md:
## NexusOps Frontend — Vercel Deployment Guide
- Link GitHub repo, auto-deploys on push to main
- Environment variables to set (NEXT_PUBLIC_API_URL, NEXT_PUBLIC_USE_MOCK)
- Custom domain setup
- Preview deployments for pull requests
```

---

### Prompt 36 · Production Checklist + Monitoring · 🔵 Claude Code

```
Final production readiness for NexusOps.

1. Create docs/deployment/production-checklist.md:
   
   ## Pre-deployment Checklist
   
   Security:
   [ ] JWT_SECRET is 32+ random chars (not the dev placeholder)
   [ ] .env files are in .gitignore and not committed
   [ ] CORS_ORIGIN is set to exact Vercel URL (not *)
   [ ] Rate limiting is active
   [ ] No hardcoded credentials in code (grep for "password123")
   
   Database:
   [ ] Migrations ran successfully (prisma migrate status)
   [ ] Seed data loaded (count vendors, count shipments)
   [ ] Indexes are in place (EXPLAIN ANALYZE on shipment list query)
   
   Performance:
   [ ] Frontend Lighthouse score > 85
   [ ] API /shipments?limit=50 responds in < 400ms
   [ ] Socket.io connects within 2s
   
   Monitoring:
   [ ] /health endpoint returns 200
   [ ] Vercel Analytics enabled
   [ ] Railway logs accessible

2. backend/src/middleware/request-logger.ts:
   - Enhanced Morgan logging: log method, path, status, response time
   - Log slow requests (>500ms) with WARNING prefix
   - In production: structured JSON logs

3. Add error tracking (simple version, no external service):
   backend/src/lib/error-tracker.ts:
   - In-memory error log (last 100 errors)
   - GET /api/admin/errors (protected, returns recent errors)
   - POST /api/admin/clear-errors
   - This helps debug production issues without external tools

4. Update README.md (root):
   Add "Deployment" section with links to:
   - Live demo URL (Vercel)
   - API base URL (Railway)
   - Instructions to run locally (docker compose up -d + npm run dev)
   - Architecture diagram (ASCII or Mermaid)
   Final note: "Phase A (mock data) works standalone on Vercel.
   Phase B (real backend) requires Railway deployment."

5. Create a CONTRIBUTING.md:
   - How to run the project locally
   - Branch naming: feature/, fix/, chore/
   - Commit format: conventional commits (feat:, fix:, chore:, docs:)
   - PR checklist: tests pass, no linting errors, env vars documented
```

---

# ═══════════════════════════════════════════
# LEARNING ROADMAP
# Read these before each Phase
# ═══════════════════════════════════════════

## Before Phase A (Frontend — you already know most of this)

| Topic | Resource | Time | Why |
|-------|----------|------|-----|
| Next.js App Router | nextjs.org/docs → App Router | 2h | Core framework |
| TanStack Query v5 | tanstack.com/query/latest/docs | 3h | Data fetching + caching |
| Zod | zod.dev | 1h | Schema validation |
| React Hook Form | react-hook-form.com | 2h | Form state |
| Zustand | docs.pmnd.rs/zustand | 1h | Client state |
| TanStack Virtual | tanstack.com/virtual/latest | 1h | Grid virtualization |
| Framer Motion | framer.com/motion | 2h | Animations |

## Before Phase B (Backend — new territory)

| Topic | Resource | Time | Why for this project |
|-------|----------|------|---------------------|
| Node.js fundamentals | nodejs.org/en/learn | 4h | Runtime for the backend |
| Express.js | expressjs.com/en/guide | 3h | HTTP server framework |
| HTTP + REST APIs | MDN: HTTP guide | 2h | Understanding requests/responses |
| PostgreSQL basics | postgresql.org/docs/tutorial | 3h | Writing queries, understanding tables |
| Prisma ORM | prisma.io/docs/getting-started | 3h | How we talk to PostgreSQL |
| Docker basics | docs.docker.com/get-started | 2h | Running PostgreSQL locally |
| JWT Auth | jwt.io/introduction | 1h | How authentication tokens work |
| Socket.io | socket.io/docs/v4 | 2h | Real-time WebSocket events |

**Key concept: The backend is just a program that:**
1. Listens for HTTP requests (like the browser asking for data)
2. Reads/writes to PostgreSQL
3. Sends back JSON responses
Express.js makes step 1 easy. Prisma makes step 2 easy. The rest is just TypeScript you already know.

## Before Phase C (Integration)

| Topic | Resource | Time | Why |
|-------|----------|------|-----|
| CORS | MDN: CORS | 30min | Why browser blocks cross-origin requests |
| Environment variables | Next.js docs: env vars | 30min | NEXT_PUBLIC_ prefix rules |
| Fetch API + error handling | MDN: Fetch | 1h | How to call your own backend |
| socket.io-client | socket.io/docs/v4/client-api | 1h | Frontend WebSocket connection |

## Before Phase D (Deployment)

| Topic | Resource | Time | Why |
|-------|----------|------|-----|
| Git branching | atlassian.com/git/tutorials | 1h | Working with main/develop branches |
| GitHub Actions basics | docs.github.com/actions | 2h | Automated tests on push |
| Docker multi-stage builds | docs.docker.com/build/guide | 1h | Efficient production images |
| Environment variables in prod | 12factor.net/config | 30min | Never commit secrets |
| Vercel CLI | vercel.com/docs/cli | 30min | Deploying from terminal |

## Ongoing Reference

| Tool | What to bookmark |
|------|-----------------|
| TypeScript | typescriptlang.org/docs/handbook |
| Prisma | prisma.io/docs/reference/api-reference/prisma-client-reference |
| PostgreSQL | postgresql.org/docs/16/sql-commands.html |
| Express | expressjs.com/en/4x/api.html |
| Docker Compose | docs.docker.com/compose/compose-file |



# ═══════════════════════════════════════════
# PHASE E: QA TESTING
# Prompts 37–42
# ═══════════════════════════════════════════

## Testing Strategy: Why These Tools

### The Testing Pyramid for NexusOps

```
             ▲ few · slow · expensive
             │
  ┌──────────────────────────┐
  │      E2E — Playwright     │  5–8 tests
  │  Full browser · 3 engines │
  ├──────────────────────────┤
  │  Integration              │  70–110 tests
  │  FE: Vitest+RTL+MSW      │
  │  BE: Vitest+Supertest+DB │
  ├──────────────────────────┤
  │  Unit                     │  140–200 tests
  │  FE: Vitest+RTL           │
  │  BE: Vitest (Node)       │
  ├──────────────────────────┤
  │  TypeScript strict        │  0 extra tests
  │  tsc --noEmit in CI      │  (free layer)
  └──────────────────────────┘
             │
             ▼ many · fast · cheap
```

### Tool Choices and Reasons

| Tool | Used For | Why This, Not That |
|------|----------|-------------------|
| **Vitest** | All unit + integration tests (FE + BE) | Faster than Jest. Native ESM — no transform hacks. Same API so nothing new to learn. Works in both browser and Node. Used everywhere so one config, one command. |
| **React Testing Library** | Frontend component tests | Tests *behavior* not implementation. Encourages writing tests that mirror how users interact. Enzyme is deprecated. RTL is the industry standard. |
| **MSW (Mock Service Worker)** | Frontend API mocking in tests | Intercepts at the **network layer** (real fetch calls), not at the module level. This means TanStack Query, optimistic updates, error boundaries, and retry logic all behave exactly as they would in production. Module mocks (`vi.mock('./api')`) would bypass all of this. |
| **Supertest** | Backend route handler tests | Makes real HTTP requests to your Express app without starting a TCP server. De facto standard for Express.js. Pairs with a real test PostgreSQL database (Docker) so queries actually run. |
| **Playwright** | E2E tests | Better than Cypress for Next.js App Router: no iframe limitations, runs in Chromium + Firefox + WebKit in parallel, better async auto-wait, faster CI execution, first-class TypeScript, built-in network interception without plugins. |
| **TypeScript strict** | Compile-time type safety | The cheapest test layer. `tsc --noEmit` catches shape mismatches between your frontend `Vendor` type and what the backend actually returns — for free, in CI, before any test runs. |

### What NOT to use and why

| Tool | Why Not |
|------|---------|
| **Cypress** | iframe limitations break Next.js App Router. Slower than Playwright. Playwright does everything Cypress does, plus multi-browser in parallel. |
| **Jest** | Slower than Vitest. ESM support requires babel config. Vitest is the modern replacement with identical API. |
| **Enzyme** | Deprecated. Tests React internals (state, lifecycle), not user behavior. React Testing Library is the replacement. |
| **`vi.mock()` for API calls** | Bypasses your actual data layer — TanStack Query cache, retry logic, error boundaries don't run. MSW mocks the network, which means your real fetch pipeline runs. |
| **100% code coverage target** | Leads to writing tests that just execute code without asserting behavior. Use coverage as a signal, not a target. Aim for 70% meaningful coverage on critical paths. |

### Testing Philosophy for This Project

- **Frontend: Prefer integration over unit.** A test that renders the full onboarding form, fills in fields, and checks that the stepper advances is more valuable than a unit test for the Stepper component in isolation. The integration test catches wiring bugs. The unit test doesn't.
- **Backend: Route handler integration tests are your foundation.** A test that hits `POST /api/vendors` with a real test database and asserts the response shape + DB state is worth 10 controller unit tests.
- **E2E tests are for critical paths only.** The full vendor onboarding flow, the dashboard updating on a new vendor, the data grid filtering. Nothing else. E2E tests are slow and flaky — keep them minimal.
- **TypeScript is your first test.** Run `tsc --noEmit` before any test runner. It catches shape mismatches instantly.

---

## Pre-flight: Testing Dependencies

Run this before Prompt 37:

```bash
# Frontend testing deps
cd nexusops  # (the Next.js frontend root)
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react \
  @testing-library/user-event @testing-library/jest-dom \
  msw@latest @playwright/test

# Initialize Playwright (downloads browsers)
npx playwright install

# Backend testing deps
cd backend
npm install -D vitest supertest @types/supertest \
  @vitest/coverage-v8

# Add test scripts to both package.json files
# Frontend:
#   "test": "vitest",
#   "test:ui": "vitest --ui",
#   "test:coverage": "vitest --coverage",
#   "test:e2e": "playwright test"
# Backend:
#   "test": "vitest",
#   "test:coverage": "vitest --coverage"
```

---

### Prompt 37 · Frontend Testing Infrastructure · 🔵 Claude Code

```
Set up the testing infrastructure for the NexusOps frontend.

Stack: Vitest, React Testing Library, MSW (Mock Service Worker).
Project root: the Next.js app (not backend/).

1. vitest.config.ts (in project root):
   import { defineConfig } from 'vitest/config'
   import react from '@vitejs/plugin-react'
   export default defineConfig({
     plugins: [react()],
     test: {
       environment: 'jsdom',
       globals: true,
       setupFiles: ['./src/tests/setup.ts'],
       include: ['src/**/*.test.{ts,tsx}'],
       coverage: {
         reporter: ['text', 'html'],
         exclude: ['src/tests/**', '**/*.d.ts', 'src/app/api/**'],
       },
     },
     resolve: {
       alias: { '@': '/src' },
     },
   })

2. src/tests/setup.ts:
   - import '@testing-library/jest-dom'
   - import { server } from './mocks/server'
   - beforeAll(() => server.listen({ onUnhandledRequest: 'warn' }))
   - afterEach(() => server.resetHandlers())
   - afterAll(() => server.close())
   - Also: mock next/navigation (useRouter, usePathname, useSearchParams)
     since tests run in jsdom not Next.js
   - Mock framer-motion: export motion as plain html elements
     (motion.div = div, etc.) — animations don't work in jsdom

3. src/tests/mocks/server.ts:
   - MSW node server: import { setupServer } from 'msw/node'
   - import { handlers } from './handlers'
   - export const server = setupServer(...handlers)

4. src/tests/mocks/handlers.ts:
   MSW request handlers covering ALL API routes:

   GET /api/analytics/kpis → returns mockKPIs (4 AnalyticsKPI items)
   GET /api/analytics/throughput → returns 24 ThroughputPoints
   GET /api/analytics/geo → returns mockHeatmapData (8x8 matrix)
   GET /api/shipments → returns paginated Shipment[] (50 items)
   GET /api/shipments/count → returns { count: 100000, filteredFrom: 100000 }
   POST /api/vendors/draft → returns { draftId: 'test-draft-1', status: 'draft', createdAt: new Date().toISOString() }
   PATCH /api/vendors/draft → returns { draftId: 'test-draft-1', status: 'draft', updatedAt: new Date().toISOString(), completedSteps: [] }
   POST /api/vendors/submit → returns { vendorId: 'test-vendor-1', status: 'pending_review' }

   Each handler uses realistic mock data from src/lib/mock-data.ts where possible.
   Export handlers array.

5. src/tests/mocks/fixtures.ts:
   Reusable test fixtures:
   - mockVendor: Vendor object with all fields populated
   - mockShipments(count): Shipment[] using generateShipments(count)
   - mockKPIs: AnalyticsKPI[] using generateKPIs()
   - mockHeatmapData: HeatmapData
   - mockActivityEvent: ActivityEvent
   - mockFilterState: FilterState with all fields empty (default)
   - mockSortState: SortState { field: 'createdAt', order: 'desc' }

6. src/tests/test-utils.tsx:
   - renderWithProviders(ui, options?):
     Wraps in QueryProvider + ToastContainer + MemoryRouter equivalent
     Returns all RTL render utilities
   - createMockQueryClient(): QueryClient with testing-friendly defaults
     (no retries, instant staleTime, no background refetching)
   - waitForLoadingToFinish(): waits for all loading spinners to disappear
   - fillInput(label, value): helper that finds input by label, clears, types
   - clickButton(name): finds button by role+name, clicks

7. Add to .gitignore:
   coverage/
   playwright-report/
   test-results/
```

---

### Prompt 38 · Frontend Unit Tests · 🔵 Claude Code

```
Write unit tests for NexusOps frontend components and utilities.

Uses: Vitest, React Testing Library, test-utils from Prompt 37.
Mock handlers from src/tests/mocks/handlers.ts are active via setup.ts.

Create these test files:

1. src/components/ui/__tests__/Button.test.tsx:
   - Renders with all variants (primary, secondary, ghost, danger)
   - Shows Loader2 spinner when isLoading=true
   - Disabled when isLoading=true
   - Calls onClick when clicked
   - Does NOT call onClick when disabled
   - Renders leftIcon and rightIcon when provided
   - Matches snapshot for primary variant

2. src/components/ui/__tests__/Input.test.tsx:
   - Renders label above the input
   - Shows error message when error prop is provided
   - Error message animates in (test it exists in DOM, not animation)
   - Does NOT show error when error is undefined
   - Calls onChange with correct value
   - Shows helperText when provided
   - Error class applied when error present (ring-red class)
   - Focus class applied on focus (ring-emerald class)

3. src/components/ui/__tests__/Badge.test.tsx:
   - Renders all 5 variants with correct text
   - Renders dot when dot=true
   - Applies correct size classes for sm and md

4. src/lib/__tests__/utils.test.ts:
   - formatNumber(147392) === '147,392'
   - formatNumber(0) === '0'
   - formatCurrency(12500) === '$12,500.00'
   - formatRelativeTime(2 seconds ago) === '2s ago'
   - formatRelativeTime(90 seconds ago) === '1m ago'
   - formatRelativeTime(2 hours ago) === '2h ago'
   - generateId() returns string of length 8
   - generateId() returns unique values (call 100 times, all unique)
   - cn() merges classes correctly
   - cn() handles conditional classes
   - cn() deduplicates conflicting Tailwind classes (e.g. p-2 p-4 → p-4)

5. src/lib/schemas/__tests__/vendor-onboarding.test.ts:
   - step1Schema: valid data passes
   - step1Schema: empty legalName fails with correct message
   - step1Schema: invalid registrationNumber regex fails
   - step1Schema: Indonesian taxId validates NPWP format
   - step1Schema: Singapore taxId validates UEN format
   - step2Schema: valid email passes
   - step2Schema: invalid email fails
   - step2Schema: invalid phone (not E.164) fails
   - step3Schema: file too large (>10MB) fails with size message
   - step3Schema: invalid file type fails
   - step3Schema: expired insuranceCert expiryDate fails
   - step4Schema: empty shippingLanes array fails with 'At least 1 lane' message
   - step5Schema: termsAccepted false fails with correct message

6. src/stores/__tests__/onboarding-store.test.ts:
   - Initial state has currentStep=0, completedSteps=[]
   - setStepData merges data into formData
   - goToStep updates currentStep
   - markSynced sets syncStatus[step] to 'synced'
   - markSyncError sets syncStatus[step] to 'error'
   - resetForm clears all state
   - setStepData persists to localStorage (mock localStorage)
   - loadFromStorage restores from localStorage

Run all with: npm test -- --reporter=verbose
```

---

### Prompt 39 · Frontend Integration Tests · 🔵 Claude Code

```
Write integration tests for the three NexusOps modules.
These tests render real component trees and use MSW to mock API calls.

Uses: Vitest, React Testing Library, renderWithProviders from test-utils.
All API calls are intercepted by MSW handlers from Prompt 37.

1. src/components/onboarding/__tests__/form-flow.test.tsx — Multi-step form:

   test: renders step 1 with correct fields
   - renderWithProviders(<FormEngine />)
   - Expect: legalName input, registrationNumber input, country select to be present
   - Expect: Stepper shows step 1 as active

   test: step 1 validation shows inline errors
   - Click "Next" without filling any fields
   - Expect: error messages visible for legalName and registrationNumber
   - Expect: form does NOT advance to step 2

   test: completing step 1 advances to step 2
   - fillInput('Legal name', 'PT Sinar Jaya Logistics')
   - fillInput('Registration number', 'AHU123456')
   - Select country Indonesia
   - fillInput('Tax ID', '01.234.567.8-901.234')
   - ... fill all required fields
   - clickButton('Next')
   - waitFor: step 2 fields visible (primaryContact.firstName)
   - Expect: Stepper shows step 1 complete, step 2 active

   test: optimistic sync fires PATCH request
   - Complete step 1 and click Next
   - Expect: MSW receives PATCH /api/vendors/draft within 500ms
   - (use MSW request tracking via server.events)

   test: sync error shows rollback toast
   - Override MSW handler: PATCH /api/vendors/draft → 500 error
   - Complete step 1, click Next
   - Expect: toast with "Sync failed" text appears
   - Expect: form stays on step 2 (optimistic advance occurred)
   - Expect: retry button in toast

   test: localStorage persists form data
   - Fill step 1 fields
   - Unmount and remount component
   - Expect: step 1 fields still have the values (restored from localStorage)

   test: complete 5-step happy path
   - Use renderWithProviders + pre-fill all steps via store
   - Navigate to step 5 (Review & Submit)
   - Check termsAccepted checkbox
   - fillInput('signature', 'Ahmad Rizky')
   - clickButton('Submit Onboarding')
   - waitFor: POST /api/vendors/submit called (MSW log)
   - Expect: success toast visible

2. src/components/dashboard/__tests__/dashboard.test.tsx — Analytics dashboard:

   test: KPI cards render with data from API
   - renderWithProviders(<KPISection />)
   - waitForLoadingToFinish()
   - Expect: 4 MetricCard elements with non-zero values

   test: KPI cards show skeleton while loading
   - Delay the MSW handler response by 200ms
   - renderWithProviders(<KPISection />)
   - Expect: skeleton elements present before data arrives
   - waitForLoadingToFinish()
   - Expect: skeletons gone, real values present

   test: activity feed receives events from eventBus
   - renderWithProviders(<ActivityFeed />)
   - Import eventBus and emit a mock vendor.created event
   - waitFor: event message appears in the feed list

   test: ConnectionStatusBar shows reconnecting state
   - renderWithProviders(<ConnectionStatusBar />)
   - Import connectionStore and call store.getState().simulateReconnect()
   - waitFor: 'Reconnecting...' text visible
   - waitFor (after 3s mock): 'Connected' indicator restored

3. src/components/grid/__tests__/grid.test.tsx — Data grid:

   test: renders 50 rows from API on mount
   - renderWithProviders(<VirtualizedGrid ... />)
   - waitForLoadingToFinish()
   - Expect: at least 10 data-grid-row elements in DOM
     (virtual — only some are rendered, not all 50)

   test: applies status filter and shows server processing indicator
   - renderWithProviders(<DataGridPage />) with URL ?status=delivered
   - On mount, filters are read from URL
   - Expect: ServerProcessingIndicator briefly shows "Processing..."
   - waitForLoadingToFinish()
   - Expect: all visible rows have status "Delivered"

   test: clicking column header sorts data
   - renderWithProviders(<DataGridPage />)
   - waitForLoadingToFinish()
   - Click "Value" column header
   - Expect: API called with sort=value&order=asc (MSW request log)
   - Click "Value" again
   - Expect: API called with sort=value&order=desc

   test: empty state when no results
   - Override MSW: GET /api/shipments → { data: [], totalCount: 0, hasMore: false }
   - renderWithProviders(<DataGridPage />)
   - waitForLoadingToFinish()
   - Expect: "No shipments match your filters" text visible
   - Expect: "Clear all filters" button present
```

---

### Prompt 40 · Backend Unit + Integration Tests · 🔵 Claude Code

```
Write unit and integration tests for the NexusOps backend.

Unit tests use Vitest with mocked Prisma.
Integration tests use Vitest + Supertest + real test PostgreSQL (Docker).

SETUP:

1. backend/vitest.config.ts:
   import { defineConfig } from 'vitest/config'
   export default defineConfig({
     test: {
       globals: true,
       environment: 'node',
       setupFiles: ['./src/tests/setup.ts'],
       coverage: {
         reporter: ['text', 'html'],
         include: ['src/**/*.ts'],
         exclude: ['src/tests/**', 'src/index.ts', 'prisma/**'],
       },
     },
   })

2. backend/src/tests/setup.ts:
   - Set process.env.DATABASE_URL to test DB URL
   - Set process.env.JWT_SECRET = 'test-secret'
   - Set process.env.NODE_ENV = 'test'
   - Import and call app (Express) for Supertest (not httpServer)
   - beforeAll: run prisma migrate deploy (once per test run)
   - afterEach: truncate all tables in reverse FK order

3. backend/src/tests/fixtures.ts:
   - createTestVendor(overrides?): inserts a Vendor into test DB via prisma, returns it
   - createTestShipments(vendorId, count=10): inserts shipments, returns array
   - createTestUser(): returns a demo user object for auth
   - getDemoToken(): POSTs to /api/auth/demo-token, returns the JWT string

UNIT TESTS:

4. backend/src/lib/__tests__/transformers.test.ts:
   - vendorToApiShape(): Date fields become ISO strings
   - vendorToApiShape(): Decimal weight becomes number
   - vendorToApiShape(): nested relations included correctly
   - shipmentToApiShape(): same conversions
   - handles null optional fields correctly

5. backend/src/services/__tests__/pagination.test.ts:
   (Create a paginationService with the cursor logic)
   - encodeCursor(id, createdAt): returns base64 string
   - decodeCursor(encoded): returns { id, createdAt }
   - buildCursorWhere(cursor): returns correct Prisma where clause
   - handles null cursor (first page)
   - handles corrupted cursor gracefully (returns null)

INTEGRATION TESTS (Supertest):

6. backend/src/tests/vendors.integration.test.ts:

   test: POST /api/vendors creates draft in DB
   - POST { legalName: 'PT Test Vendor' }
   - Expect: 201, body has draftId
   - Verify: prisma.vendor.findUnique(draftId) exists in DB with status=DRAFT

   test: PATCH /api/vendors/:id updates vendor
   - createTestVendor() → vendorId
   - PATCH with step 1 data
   - Expect: 200, updatedAt is recent
   - Verify: DB record has updated legalName

   test: POST /api/vendors/:id/submit requires all fields
   - createTestVendor() (incomplete draft)
   - POST to /submit
   - Expect: 400, body has validation error

   test: POST /api/vendors/:id/submit with complete data succeeds
   - createTestVendor(completeData)
   - POST to /submit
   - Expect: 200, { vendorId, status: 'pending_review' }
   - Verify: DB vendor.status === 'ACTIVE'

   test: GET /api/vendors/:id returns 404 for missing vendor
   - GET /api/vendors/nonexistent-id
   - Expect: 404, { error: 'Not found' }

7. backend/src/tests/shipments.integration.test.ts:

   test: GET /api/shipments returns 50 rows by default
   - createTestVendor() → vendor
   - createTestShipments(vendor.id, 100)
   - GET /api/shipments
   - Expect: 200, data.length === 50, hasMore === true

   test: cursor pagination returns correct next page
   - Create 100 shipments
   - GET /api/shipments → page 1, get cursor from response
   - GET /api/shipments?cursor=X → page 2
   - Expect: no overlap between page 1 and page 2 IDs
   - Expect: total IDs across both pages = 100

   test: status filter returns only matching rows
   - Create 20 'delivered' + 10 'delayed' shipments
   - GET /api/shipments?status=delivered
   - Expect: all data items have status === 'delivered'

   test: search matches vendorName
   - createTestVendor({ legalName: 'PT Unique Name XYZ' })
   - createTestShipments(vendorId, 5)
   - GET /api/shipments?search=Unique+Name
   - Expect: all results have vendorName matching 'Unique Name XYZ'

   test: sort by value descending
   - Create 20 shipments with varying values
   - GET /api/shipments?sort=value&order=desc
   - Expect: data[0].value >= data[1].value >= ... (descending)

8. backend/src/tests/analytics.integration.test.ts:
   test: GET /api/analytics/kpis returns 4 KPIs
   - createTestVendor() + createTestShipments(...)
   - GET /api/analytics/kpis
   - Expect: array of 4 items, each has label/value/trend/sparklineData

   test: KPIs reflect actual DB counts
   - Create exactly 5 active vendors
   - GET /api/analytics/kpis
   - Find the 'Total Active Vendors' KPI
   - Expect: value === 5

Add to backend/package.json:
"test:integration": "vitest --testPathPattern=integration"
"test:unit": "vitest --testPathPattern=test.ts (not integration)"
```

---

### Prompt 41 · E2E Tests with Playwright · 🔵 Claude Code

```
Write Playwright E2E tests for the 3 critical NexusOps user journeys.
These tests run against the full stack: Next.js frontend + Express backend + PostgreSQL.

Setup: frontend running on localhost:3000, backend on localhost:3001.
Environment: NEXT_PUBLIC_API_URL=http://localhost:3001, NEXT_PUBLIC_USE_MOCK=false

1. playwright.config.ts (in project root):
   import { defineConfig } from '@playwright/test'
   export default defineConfig({
     testDir: './e2e',
     fullyParallel: false,  // disable for shared DB state
     retries: process.env.CI ? 1 : 0,
     workers: 1,  // single worker for DB isolation
     reporter: [['html'], ['line']],
     use: {
       baseURL: 'http://localhost:3000',
       trace: 'on-first-retry',
       screenshot: 'only-on-failure',
       video: 'on-first-retry',
     },
     projects: [
       { name: 'chromium', use: { channel: 'chromium' } },
       { name: 'firefox', use: { channel: 'firefox' } },
     ],
     webServer: [
       { command: 'npm run dev', port: 3000, reuseExistingServer: !process.env.CI },
       { command: 'cd backend && npm run dev', port: 3001, reuseExistingServer: !process.env.CI },
     ],
   })

2. e2e/fixtures.ts:
   - test.extend() with a custom fixture:
     - cleanDatabase: truncates all tables before each test
     - authToken: fetches demo token from backend
     - page with auto-navigation to /dashboard after auth

3. e2e/critical-paths/onboarding-flow.spec.ts:

   test: vendor completes full 5-step onboarding
   - navigate to /onboarding
   - Step 1: fill legalName, registrationNumber, select Indonesia, fill address + taxId
   - Click Next → verify stepper advances
   - Step 2: fill firstName, lastName, email, phone, select role, select SSO preference
   - Click Next → verify stepper advances
   - Step 3: drag-drop a test PDF file (use page.setInputFiles()) for businessLicense
     Wait for upload progress to complete (check for checkmark)
     Set expiryDate to 1 year from today
     Upload insuranceCert same way
   - Click Next → verify stepper advances
   - Step 4: Add a shipping lane (click "Add Lane", select origin + destination)
     Select 2 warehouse preferences
     Select "Priority" SLA tier
     Select billing preferences
   - Click Next → verify review step
   - Step 5: verify summary shows all entered data
     Check termsAccepted checkbox
     Type signature
   - Click "Submit Onboarding"
   - Expect: success toast with "submitted for review"
   - Expect: page redirects to /dashboard within 3s
   - Verify: activity feed shows the vendor.created event
   - Verify: "Total Active Vendors" KPI count increased by 1

4. e2e/critical-paths/dashboard-realtime.spec.ts:

   test: dashboard KPI updates when vendor is created via API
   - navigate to /dashboard
   - Wait for KPI cards to load
   - Record initial "Total Active Vendors" value
   - Open a second page context (page2)
   - page2: complete onboarding form (abbreviated via pre-fill)
   - Back on page1: wait for KPI to update (max 5s)
   - Expect: Total Active Vendors === initial + 1
   - Expect: activity feed shows new vendor event

   test: connection status bar shows reconnecting state
   - navigate to /dashboard
   - Wait for connected state (thin emerald bar at top)
   - Intercept WebSocket connection: page.route('**/socket.io/**', route => route.abort())
   - Expect: "Reconnecting..." text visible within 3s
   - Remove route interception
   - Expect: reconnected (thin emerald bar) within 10s

5. e2e/critical-paths/data-grid.spec.ts:

   test: data grid loads and filters work
   - navigate to /data-grid
   - Wait for grid rows to appear
   - Expect: "147,392 records" (or similar) in header
   - Click Filter button → filter panel opens
   - Check "Delivered" in status filter
   - Click "Apply Filters"
   - Wait for grid to reload
   - Expect: ServerProcessingIndicator showed and cleared
   - Expect: all visible rows show "Delivered" badge
   - Expect: URL updated to include ?status=delivered

   test: grid persists filters on page refresh
   - Apply status=delayed filter
   - Verify URL has ?status=delayed
   - page.reload()
   - Wait for grid to load
   - Expect: filter still active (delayed rows visible, filter chip present)

   test: grid scroll maintains 60fps (smoke test)
   - navigate to /data-grid
   - Wait for grid to load
   - page.evaluate(() => {
       // measure FPS over 2 seconds of scrolling
       return new Promise(resolve => {
         let frames = 0; let start = performance.now();
         const tick = () => { frames++; if (performance.now() - start < 2000) requestAnimationFrame(tick); else resolve(frames / 2); };
         requestAnimationFrame(tick);
         const grid = document.querySelector('[role="grid"]');
         const scroll = (n) => { grid.scrollTop += 100; if (n > 0) setTimeout(() => scroll(n-1), 100); };
         scroll(20);
       });
     })
   - Expect: fps >= 45 (Playwright has overhead, so 45 is realistic)

6. e2e/helpers/form-helpers.ts:
   - fillOnboardingStep1(page, data?): fills step 1 with real or mock data
   - fillOnboardingStep2(page, data?)
   - fillOnboardingStep3(page): uploads test PDF files
   - fillOnboardingStep4(page, data?)
   - uploadTestFile(page, inputSelector, fileName): uses page.setInputFiles()
     with a tiny test.pdf generated via Buffer.from('fake pdf content')
```

---

### Prompt 42 · CI Quality Gates + Coverage Reports · 🔵 Claude Code

```
Update the GitHub Actions CI pipeline to enforce quality gates for all test types.

1. Update .github/workflows/ci.yml — add full testing matrix:

Jobs:

type-check-frontend:
  runs-on: ubuntu-latest
  steps: checkout → node 20 → npm ci → npx tsc --noEmit
  (fails immediately if TypeScript errors exist)

type-check-backend:
  runs-on: ubuntu-latest
  steps: checkout → node 20 → cd backend && npm ci → npx tsc --noEmit

unit-tests-frontend:
  runs-on: ubuntu-latest
  needs: [type-check-frontend]
  steps:
  - checkout, node 20, npm ci
  - npm test -- --reporter=verbose --coverage
  - Upload coverage: actions/upload-artifact (coverage/html/)
  - Coverage gate: add to vitest.config.ts thresholds:
    coverage: { thresholds: { lines: 70, functions: 70, branches: 60 } }

unit-tests-backend:
  runs-on: ubuntu-latest
  needs: [type-check-backend]
  services:
    postgres: (same as existing test DB service)
  steps:
  - checkout, node 20, cd backend && npm ci
  - npm run prisma:migrate
  - npm test -- --reporter=verbose --coverage
  - Upload coverage artifact

integration-tests-frontend:
  runs-on: ubuntu-latest
  needs: [unit-tests-frontend]
  steps:
  - checkout, node 20, npm ci
  - npm test -- --testPathPattern=integration --reporter=verbose

integration-tests-backend:
  runs-on: ubuntu-latest
  needs: [unit-tests-backend]
  services:
    postgres: (same test DB service)
  steps:
  - checkout, node 20, cd backend && npm ci
  - npm run prisma:migrate && npm run prisma:seed
  - npm run test:integration

e2e-tests:
  runs-on: ubuntu-latest
  needs: [integration-tests-frontend, integration-tests-backend]
  services:
    postgres: (production-like DB, seeded)
  steps:
  - checkout
  - node 20
  - npm ci (frontend)
  - cd backend && npm ci
  - cd backend && npm run prisma:migrate && npm run prisma:seed
  - npx playwright install --with-deps chromium firefox
  - Start backend: cd backend && npm run start &
  - Start frontend: npm run build && npm run start &
  - Wait for servers: npx wait-on http://localhost:3000 http://localhost:3001
  - npx playwright test --reporter=html
  - Upload playwright-report/ as artifact on failure

2. Add coverage badge to README.md:
   Instructions: run npm test -- --coverage locally, open coverage/html/index.html.
   
   Document current baseline coverage in README:
   "Frontend unit: ~X% lines | Backend unit: ~X% lines"
   Update these after first full test run.

3. Add .github/workflows/pr-checks.yml:
   Trigger: pull_request to main
   - Runs all type-check + unit-test + integration-test jobs
   - Does NOT run E2E (too slow for every PR)
   - Posts coverage summary as PR comment using actions/github-script
   - Blocks merge if coverage drops below threshold

4. Update vitest.config.ts (frontend) with coverage thresholds:
   coverage: {
     reporter: ['text', 'html', 'lcov'],
     thresholds: {
       lines: 70,
       functions: 70,
       branches: 60,
       statements: 70,
     },
     exclude: [
       'src/tests/**',
       '**/*.d.ts',
       'src/app/api/**',   // mock route handlers, not worth testing
       'src/lib/mock-*.ts', // mock data generators
     ],
   }

5. Update backend/vitest.config.ts with same thresholds.

6. Create docs/testing/README.md:
   ## NexusOps Testing Guide

   ### Running tests locally
   Frontend unit:      npm test
   Frontend with UI:   npm run test:ui
   Backend unit:       cd backend && npm test
   E2E (needs servers): npm run test:e2e

   ### Test structure
   Unit tests: src/**/__tests__/*.test.ts(x)
   Integration tests: src/**/__tests__/*.integration.test.ts(x)
   E2E tests: e2e/**/*.spec.ts

   ### MSW handlers
   All frontend API mocks live in src/tests/mocks/handlers.ts.
   To add a new API endpoint, add a handler here first, then write your test.
   This is the single source of truth for test API behavior.

   ### Adding new tests
   - New component? Add unit test in same directory (__tests__/ subfolder)
   - New API route? Add Supertest integration test in backend/src/tests/
   - New user journey? Only add E2E if it's truly a critical path

   ### Coverage report
   Run npm test -- --coverage then open coverage/html/index.html
```

---

## Updated Prompt Routing Summary

| # | Prompt | Tool | Phase |
|---|--------|------|-------|
| 1 | Design tokens + Tailwind | 🔵 Claude Code | A |
| 2 | Types + mock data | 🔵 Claude Code | A |
| 3 | UI atoms | 🎨 Claude Design | A |
| 4 | UI molecules | 🎨 Claude Design | A |
| 5 | Query + events | 🔵 Claude Code | A |
| 6 | Dashboard layout + KPIs | 🎨 Claude Design | A |
| 7 | Charts + heatmap | 🎨 Claude Design | A |
| 8 | Demo controls + polish | 🔵 Claude Code | A |
| 9 | Zod schemas | 🔵 Claude Code | A |
| 10 | Form engine | 🔵 Claude Code | A |
| 11 | Onboarding page + animations | 🎨 Claude Design | A |
| 12 | Demo harness | 🔵 Claude Code | A |
| 13 | Grid API + virtual core | 🔵 Claude Code | A |
| 14 | Filter panel | 🎨 Claude Design | A |
| 15 | FPS + performance | 🔵 Claude Code | A |
| 16 | Grid page assembly | 🔵 Claude Code | A |
| 17 | App shell + sidebar | 🎨 Claude Design | A |
| 18 | Final polish + a11y | 🔵 Claude Code | A |
| 19 | Docker + PostgreSQL setup | 🔵 Claude Code | B |
| 20 | Prisma schema + migrations | 🔵 Claude Code | B |
| 21 | Express server + middleware | 🔵 Claude Code | B |
| 22 | Vendors REST API | 🔵 Claude Code | B |
| 23 | Shipments REST API | 🔵 Claude Code | B |
| 24 | Analytics API | 🔵 Claude Code | B |
| 25 | Socket.io real-time | 🔵 Claude Code | B |
| 26 | API tests with Vitest | 🔵 Claude Code | B |
| 27 | Auth + rate limiting | 🔵 Claude Code | B |
| 28 | Backend README + Postman | 🔵 Claude Code | B |
| 29 | API client + env config | 🔵 Claude Code | C |
| 30 | Data migration + e2e tests | 🔵 Claude Code | C |
| 31 | Socket.io frontend wiring | 🔵 Claude Code | C |
| 32 | Full-stack health check | 🔵 Claude Code | C |
| 33 | GitHub Actions CI | 🔵 Claude Code | D |
| 34 | Docker production build | 🔵 Claude Code | D |
| 35 | Railway deployment | 🔵 Claude Code | D |
| 36 | Production checklist | 🔵 Claude Code | D |
| 37 | Frontend testing infrastructure | 🔵 Claude Code | E |
| 38 | Frontend unit tests | 🔵 Claude Code | E |
| 39 | Frontend integration tests | 🔵 Claude Code | E |
| 40 | Backend unit + integration tests | 🔵 Claude Code | E |
| 41 | E2E tests with Playwright | 🔵 Claude Code | E |
| 42 | CI quality gates + coverage | 🔵 Claude Code | E |

**Total: 42 prompts · 8 Claude Design · 34 Claude Code**
**Phase E estimated time: 2–3 weeks**
**Recommended order: Run Prompt 37 after Phase A. Run Prompts 38–40 alongside Phase B. Run Prompt 41 after Phase C. Run Prompt 42 last.**
