import { useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const paths = {
  mark: 'M3 16l5-5 4 4 8-9M15 6h5v5M3 21h18',
  dashboard: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  audit: 'M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4M3 12h18M8 8h8v8H8z',
  research: 'M20 20l-4-4M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0z',
  links: 'M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2',
  plan: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  history: 'M3 12a9 9 0 1 0 2-6l-2 3m0-5v5h5m4-2v5l3 2',
  chart: 'M3 3v18h18M7 16l4-5 4 2 5-7',
  report: 'M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6',
  settings: 'M4 7h16M4 12h16M4 17h16M8 5v4m8 1v4m-6 1v4',
  globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM3 12h18m-9-9a15 15 0 0 1 0 18m0-18a15 15 0 0 0 0 18',
  down: 'm6 9 6 6 6-6', right: 'M4 12h15m-6-6 6 6-6 6', upRight: 'M6 18 18 6M8 6h10v10',
  bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0',
  calendar: 'M5 5h14v16H5zM8 3v4m8-4v4M5 10h14',
  spark: 'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2z',
  cursor: 'm4 3 6 17 2.5-7.5L20 10 4 3z', eye: 'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  percent: 'M5 19 19 5M9 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm10 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',
  target: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zm-5 0a4 4 0 1 1-8 0 4 4 0 0 1 8 0zm-4 0h.01',
  shield: 'm12 3 8 3v5c0 5-4 8-8 10-4-2-8-5-8-10V6l8-3zm-3 9 2 2 4-4',
  close: 'm6 6 12 12M18 6 6 18', menu: 'M4 6h16M4 12h16M4 18h16', add: 'M12 5v14M5 12h14',
} as const
type IconName = keyof typeof paths
function Icon({ name, size = 19 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0"><path d={paths[name]} /></svg>
}

const groups: { label: string; items: [string, IconName][] }[] = [
  { label: 'WORKSPACE', items: [['Overview', 'dashboard'], ['Site audit', 'audit'], ['Keyword research', 'research'], ['Authority & local', 'links']] },
  { label: 'EXECUTION', items: [['Action plan', 'plan'], ['Change history', 'history']] },
  { label: 'INSIGHTS', items: [['Monitoring', 'chart'], ['Reports', 'report']] },
]
type Issue = { id: number; title: string; severity: string; category: string; pages: number; evidence: string; cause: string; fix: string; impact: string; effort: string }
const issues: Issue[] = [
  { id: 1, title: 'Important pages blocked from indexing', severity: 'Critical', category: 'Indexability', pages: 4, evidence: '4 collection pages, including /collections/everyday, return a noindex directive even though they are in the XML sitemap.', cause: 'A staging template carried its indexing directive into production. Search engines may exclude these landing pages from results.', fix: 'Remove noindex from the four verified collection pages and request validation.', impact: 'High', effort: 'Low' },
  { id: 2, title: 'Duplicate title tags across collections', severity: 'High', category: 'On-page', pages: 12, evidence: '12 collection URLs share the title “Collections | Northstar Supply”.', cause: 'The collection template falls back to a shared title, making pages harder to distinguish in search.', fix: 'Set a unique title using each collection name and its primary topic.', impact: 'High', effort: 'Low' },
  { id: 3, title: 'Slow Largest Contentful Paint on mobile', severity: 'High', category: 'Performance', pages: 8, evidence: 'The mobile sample recorded a median LCP of 4.2 seconds across 8 product pages.', cause: 'The hero image is oversized and lazy-loaded, delaying the main content.', fix: 'Serve responsive hero images and prioritize loading the primary image.', impact: 'High', effort: 'Medium' },
  { id: 4, title: 'Missing product structured data', severity: 'Medium', category: 'Structured data', pages: 16, evidence: '16 product pages do not contain Product JSON-LD.', cause: 'The product template omits structured data and may miss eligible rich results.', fix: 'Add Product JSON-LD with accurate name, pricing, and availability.', impact: 'Medium', effort: 'Medium' },
  { id: 5, title: 'Internal links point to redirected URLs', severity: 'Low', category: 'Crawlability', pages: 6, evidence: '6 pages link to legacy URLs that return a permanent redirect.', cause: 'Navigation references were not updated after a slug change.', fix: 'Update internal links to point directly to their final URLs.', impact: 'Low', effort: 'Low' },
]
type Status = 'Approved' | 'Rejected' | 'Applied' | 'Rolled back'
const tone: Record<string, string> = { Critical: 'bg-[#3d232a] text-[#ffadb5]', High: 'bg-[#3b2b21] text-[#ffc08c]', Medium: 'bg-[#352e1c] text-[#f4d482]', Low: 'bg-[#21323b] text-[#a9d9fa]' }
const card = 'rounded-xl border border-edge bg-panel'
const outline = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-edge bg-panel px-3.5 text-sm font-semibold text-ink hover:border-[#577176] hover:bg-raised'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-mint px-4 text-sm font-bold text-[#09231d] hover:bg-[#a5f8df]'
const input = 'min-h-11 w-full rounded-lg border border-edge bg-base px-3 text-ink'
const today = new Date()
function dateAgo(days: number) { const d = new Date(today); d.setDate(d.getDate() - days); return d }
const fmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' })
function Severity({ value }: { value: string }) { return <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold ${tone[value]}`}><span className="size-1.5 rounded-full bg-current" />{value}</span> }

function Radar() {
  return <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1120 192" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
    <defs><pattern id="mesh" width="27" height="27" patternUnits="userSpaceOnUse"><path d="M27 0H0v27" stroke="#82e8c5" strokeOpacity=".11" /></pattern><radialGradient id="radarGlow"><stop stopColor="#1c725e" stopOpacity=".64"/><stop offset="1" stopColor="#1c725e" stopOpacity="0"/></radialGradient><linearGradient id="meshFade"><stop stopColor="white" stopOpacity="0"/><stop offset=".65" stopColor="white" /></linearGradient><mask id="meshMask"><path fill="url(#meshFade)" d="M0 0h1120v192H0z"/></mask></defs>
    <ellipse cx="847" cy="95" rx="340" ry="180" fill="url(#radarGlow)" /><path d="M0 0h1120v192H0z" fill="url(#mesh)" mask="url(#meshMask)" />
    <g stroke="#70e9bc" strokeOpacity=".29"><circle cx="846" cy="109" r="36"/><circle cx="846" cy="109" r="61"/><circle cx="846" cy="109" r="86"/><circle cx="846" cy="109" r="111"/><circle cx="846" cy="109" r="138"/><path d="M690 109h312M846-22v247M742 5l207 207m0-207L742 212" strokeDasharray="3 5"/></g>
    <path d="M846 109V-2a111 111 0 0 1 102 67z" fill="#7aefc1" fillOpacity=".18"/><path d="m846 109 102-44" stroke="#80f3c8" strokeOpacity=".69" /><g fill="#8af3ca"><circle cx="846" cy="109" r="4"/><circle cx="918" cy="63" r="3.5"/><circle cx="790" cy="80" r="3"/><circle cx="884" cy="155" r="3"/><circle cx="758" cy="141" r="2"/></g>
    <g fill="#a4dccb" fontSize="12" fontFamily="monospace"><text x="982" y="151">SIGNAL MAP</text><text x="982" y="169">FIG. 01</text></g>
  </svg>
}

const chartSets = {
  Clicks: [40, 48, 42, 58, 53, 57, 43, 65, 70, 61, 72, 65, 86, 82, 93, 80, 99, 92, 108, 103, 119, 107, 129, 123, 142, 132, 146, 139],
  Impressions: [50, 45, 57, 62, 53, 70, 60, 77, 65, 81, 77, 73, 100, 89, 93, 102, 88, 112, 106, 126, 110, 125, 133, 126, 142, 130, 150, 143],
}
type Range = '7' | '28' | '90'
function Performance({ range }: { range: Range }) {
  const [metric, setMetric] = useState<keyof typeof chartSets>('Clicks')
  const [point, setPoint] = useState<number | null>(null)
  const raw = chartSets[metric]
  const values = range === '7' ? raw.slice(-7) : range === '90' ? [...raw.slice(0, 14).map(v => v * .55), ...raw] : raw
  const x = (i: number) => i * 600 / (values.length - 1)
  const y = (v: number) => 148 - v * .88
  const line = (prior: boolean) => values.map((v, i) => `${x(i)},${y(prior ? v * .59 + (i % 3) * 5 : v)}`).join(' ')
  const selected = point === null ? null : Math.min(point, values.length - 1)
  const labels = metric === 'Clicks' ? ['600', '450', '300', '150', '0'] : ['40K', '30K', '20K', '10K', '0']
  const displayedValue = (v: number) => Math.round(v * (metric === 'Clicks' ? 3.58 : 238)).toLocaleString()
  return <section className={`${card} min-w-0 p-4 sm:p-5`}>
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div><h2 className="text-lg font-bold tracking-tight">Organic performance</h2><p className="mt-1 text-sm text-muted">Search visibility over time</p></div>
      <div className="flex rounded-lg border border-edge bg-base p-0.5" aria-label="Chart metric">{(['Clicks', 'Impressions'] as const).map(m => <button key={m} type="button" aria-pressed={m === metric} onClick={() => { setMetric(m); setPoint(null) }} className={`min-h-11 rounded-md px-2.5 text-sm font-semibold sm:px-3 ${metric === m ? 'bg-raised text-ink' : 'text-muted hover:text-ink'}`}>{m}</button>)}</div>
    </div>
    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted"><div className="flex flex-wrap gap-4"><span className="flex items-center gap-2"><i className="h-0.5 w-4 bg-mint" />Current period</span><span className="flex items-center gap-2"><i className="w-4 border-t border-dashed border-[#a4b3c5]" />Previous period</span></div><span>{selected !== null ? `${displayedValue(values[selected])} ${metric.toLowerCase()}` : 'Sample data'}</span></div>
    <div className="mt-3 flex gap-3">
      <div className="flex h-[154px] flex-col justify-between text-right font-mono text-xs text-muted">{labels.map(l => <span key={l}>{l}</span>)}</div>
      <div className="min-w-0 flex-1">
        <div className="relative h-[154px]">
          <svg viewBox="0 0 600 154" preserveAspectRatio="none" className="absolute h-full w-full overflow-visible" role="img" aria-label={`${metric} trend rises over the last ${range} days in the sample data`} onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); setPoint(Math.max(0, Math.min(values.length - 1, Math.round((e.clientX - r.left) / r.width * (values.length - 1))))) }} onPointerLeave={() => setPoint(null)}>
            <defs><linearGradient id="chartFill" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#72ecc3" stopOpacity=".23" /><stop offset="1" stopColor="#72ecc3" stopOpacity=".015" /></linearGradient></defs>
            {[7, 42, 77, 112, 147].map(v => <path key={v} d={`M0 ${v}h600`} stroke="#293a40" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />)}
            <polygon points={`0,148 ${line(false)} 600,148`} fill="url(#chartFill)" />
            <polyline points={line(true)} fill="none" stroke="#8396a3" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
            <polyline points={line(false)} fill="none" stroke="#78eac1" strokeWidth="2.3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            {selected !== null && <><path d={`M${x(selected)} 0v148`} stroke="#78eac1" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" /><circle cx={x(selected)} cy={y(values[selected])} r="4" fill="#a1f7d9" /></>}
          </svg>
        </div>
        <div className="mt-2 flex justify-between gap-1 text-xs text-muted">{[1, .75, .5, .25, 0].map((f, i) => <span key={f} className={i % 2 ? 'hidden sm:inline' : ''}>{fmt.format(dateAgo(Math.round((Number(range) - 1) * f)))}</span>)}</div>
      </div>
    </div>
  </section>
}

function download(name: string, body: string, type = 'text/plain') {
  const url = URL.createObjectURL(new Blob([body], { type }))
  const a = document.createElement('a'); a.href = url; a.download = name; a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function App() {
  const [page, setPage] = useState('Overview')
  const [range, setRange] = useState<Range>('28')
  const [filter, setFilter] = useState('All severities')
  const [mobile, setMobile] = useState(false)
  const [site, setSite] = useState('northstarsupply.co')
  const [statuses, setStatuses] = useState<Record<number, Status>>({})
  const [edits, setEdits] = useState<Record<number, string>>({})
  const [history, setHistory] = useState<{ issue: Issue; status: Status; time: string; after: string }[]>([])
  const [lastAudit, setLastAudit] = useState(() => dateAgo(1))
  const [auditRun, setAuditRun] = useState(false)
  const [notice, setNotice] = useState('')
  const [dialog, setDialog] = useState<'audit' | 'alerts' | 'workspace' | Issue | null>(null)
  const [draftUrl, setDraftUrl] = useState('')
  const [topic, setTopic] = useState('outdoor gear')
  const [research, setResearch] = useState('outdoor gear')
  const [cadence, setCadence] = useState('Weekly')
  const [threshold, setThreshold] = useState(5)
  const [authority, setAuthority] = useState('Backlinks')
  const [draftFix, setDraftFix] = useState('')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pending = issues.filter(i => !statuses[i.id] || statuses[i.id] === 'Rolled back')
  const unresolved = issues.filter(i => statuses[i.id] !== 'Applied')
  const score = 82 + (issues.length - unresolved.length) * 3
  const visibleIssues = unresolved.filter(i => filter === 'All severities' || i.severity === filter)
  const go = (next: string) => { setPage(next); setMobile(false); setFilter('All severities'); window.scrollTo(0, 0) }
  const open = (value: NonNullable<typeof dialog>) => {
    setDialog(value)
    if (typeof value === 'object') setDraftFix(edits[value.id] ?? value.fix)
    if (value === 'audit' || value === 'workspace') setDraftUrl(`https://${site}`)
    dialogRef.current?.showModal()
  }
  const close = () => dialogRef.current?.close()
  const update = (issue: Issue, status: Status) => {
    setStatuses(old => ({ ...old, [issue.id]: status }))
    if (status === 'Approved') setEdits(old => ({ ...old, [issue.id]: draftFix.trim() }))
    const after = status === 'Rolled back' ? 'Original state restored in the prototype.' : status === 'Rejected' ? 'No change.' : draftFix.trim()
    setHistory(old => [{ issue, status, time: new Date().toLocaleString(), after }, ...old])
    setNotice(status === 'Applied' ? 'Change simulated. No live website was modified.' : status === 'Rolled back' ? 'The sample change was rolled back.' : `${status}: ${issue.title}`)
    close()
  }
  function audit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const host = new URL(draftUrl).hostname
    if (host !== site) { setStatuses({}); setHistory([]); setEdits({}) }
    setSite(host); setLastAudit(new Date()); setAuditRun(true); close(); go('Site audit')
    setNotice('Sample audit completed. No website was crawled.')
  }
  const metrics: { name: string; value: string; change: string; icon: IconName; sub?: string }[] = [
    { name: 'SEO health score', value: `${score}`, sub: '/ 100', change: `+${score - 74} pts`, icon: 'shield' },
    { name: 'Organic clicks', value: ({ '7': '3.21K', '28': '12.8K', '90': '36.4K' })[range], change: '+18.4%', icon: 'cursor' },
    { name: 'Impressions', value: ({ '7': '82.4K', '28': '284.6K', '90': '891.2K' })[range], change: '+12.7%', icon: 'eye' },
    { name: 'Average CTR', value: ({ '7': '3.90%', '28': '4.50%', '90': '4.08%' })[range], change: '+0.6 pp', icon: 'percent' },
  ]
  function issueTable(title: string, list: Issue[], showFilter = true) {
    return <section className={`${card} min-w-0`}>
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
        <div><h2 className="text-lg font-bold tracking-tight">{title}</h2><p className="mt-1 text-sm text-muted">{list.length} {list.length === 1 ? 'finding' : 'findings'} in this view</p></div>
        {showFilter && <select aria-label="Filter findings by severity" className={outline} value={filter} onChange={e => setFilter(e.target.value)}>{['All severities', 'Critical', 'High', 'Medium', 'Low'].map(v => <option key={v}>{v}</option>)}</select>}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_88px] gap-3 border-y border-edge bg-base px-4 py-2.5 font-mono text-xs tracking-wide text-muted sm:grid-cols-[minmax(0,2fr)_100px_minmax(105px,1fr)_65px_20px] sm:px-5"><span>ISSUE</span><span>SEVERITY</span><span className="hidden sm:block">CATEGORY</span><span className="hidden sm:block">PAGES</span><span className="hidden sm:block" /></div>
      {list.map(issue => <button type="button" key={issue.id} onClick={() => open(issue)} className="grid min-h-13 w-full grid-cols-[minmax(0,1fr)_88px] items-center gap-3 border-b border-edge px-4 py-2.5 text-left text-sm last:rounded-b-xl last:border-0 hover:bg-raised sm:grid-cols-[minmax(0,2fr)_100px_minmax(105px,1fr)_65px_20px] sm:px-5"><span className="font-semibold">{issue.title}</span><span><Severity value={issue.severity} /></span><span className="hidden text-muted sm:block">{issue.category}</span><span className="hidden text-muted sm:block">{issue.pages}</span><span className="hidden text-muted sm:block"><Icon name="upRight" size={16} /></span></button>)}
      {!list.length && <p className="p-5 text-sm text-muted">No findings match this view.</p>}
    </section>
  }
  function panel(title: string, desc: string, content: ReactNode) { return <section className={`${card} p-5`}><h2 className="text-lg font-bold">{title}</h2><p className="mt-1 mb-4 text-sm text-muted">{desc}</p>{content}</section> }
  function reportText() { return [`SEO audit snapshot — ${site}`, `Sample report · ${fmt.format(lastAudit)}`, `Health score: ${score}/100`, '', ...unresolved.map(i => `${i.severity}: ${i.title} (${i.pages} pages). ${i.evidence} Recommendation: ${edits[i.id] ?? i.fix}`)].join('\n\n') }
  const descriptions: Record<string, string> = {
    Overview: 'Your search performance, site health, and next best actions.',
    'Site audit': 'Inspect what is holding your site back, with evidence for every finding.',
    'Keyword research': 'Explore search intent, keyword opportunities, and content gaps.',
    'Authority & local': 'Review backlink signals and the consistency of local listings.',
    'Action plan': 'Review recommendations before any change can be applied.',
    'Change history': 'Trace approvals, simulated changes, and rollbacks.',
    Monitoring: 'Track search performance and configure sample monitoring preferences.',
    Reports: 'Package findings and recommended actions for your stakeholders.',
    Settings: 'Manage the sample workspace and review integration requirements.',
  }
  return (
    <div className="min-h-screen bg-base text-ink lg:grid lg:grid-cols-[236px_minmax(0,1fr)]">
      <aside className={`${mobile ? 'block' : 'hidden'} border-b border-edge bg-[#101a1f] lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:overflow-y-auto lg:border-r lg:border-b-0`}>
        <button onClick={() => go('Overview')} className="flex min-h-[72px] w-full items-center gap-3 px-5 text-left">
          <span className="grid size-9 place-items-center rounded-[10px] bg-mint text-[#0a2821]"><Icon name="mark" size={23} /></span>
          <span><span className="block text-xl leading-none font-extrabold tracking-[-.06em]">Searchline<span className="text-mint">.</span></span><span className="mt-1.5 block font-mono text-xs tracking-[.1em] text-muted">SEO WORKSPACE</span></span>
        </button>
        <div className="px-3.5 pb-3 pt-3"><button onClick={() => open('workspace')} className="flex min-h-14 w-full items-center gap-2.5 rounded-lg border border-edge bg-panel px-2.5 text-left hover:bg-raised"><span className="grid size-8 shrink-0 place-items-center rounded-md bg-[#233b38] text-mint"><Icon name="globe" size={17} /></span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold">{site === 'northstarsupply.co' ? 'Northstar Supply' : site}</span><span className="block truncate text-xs text-muted">{site}</span></span><Icon name="down" size={15} /></button></div>
        <nav aria-label="Workspace" className="space-y-4 px-3.5 pt-2">
          {groups.map(g => <div key={g.label}><p className="mb-1 pl-2.5 font-mono text-xs tracking-[.13em] text-muted">{g.label}</p>{g.items.map(([label, icon]) => <button key={label} onClick={() => go(label)} aria-current={page === label ? 'page' : undefined} className={`relative flex min-h-11 w-full items-center gap-3 rounded-lg px-2.5 text-left text-sm font-semibold ${page === label ? 'bg-[#203a36] text-mint before:absolute before:inset-y-2.5 before:left-0 before:w-0.5 before:rounded-full before:bg-mint' : 'text-muted hover:bg-raised hover:text-ink'}`}><Icon name={icon} size={17} /><span className="flex-1">{label}</span>{label === 'Action plan' && <span className="rounded-md bg-[#30413d] px-1.5 py-0.5 font-mono text-xs text-[#c0f5dd]">{pending.length}</span>}</button>)}</div>)}
        </nav>
        <div className="mt-auto px-3.5 pb-3 pt-5"><button onClick={() => go('Settings')} aria-current={page === 'Settings' ? 'page' : undefined} className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-2.5 text-sm font-semibold hover:bg-raised ${page === 'Settings' ? 'text-mint' : 'text-muted'}`}><Icon name="settings" size={18} />Settings</button><div className="mt-3 flex items-center gap-2.5 border-t border-edge px-2 pt-3"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#353449] text-xs font-bold text-[#e0d8ff]">KB</span><div><p className="text-sm font-semibold">Kumarasamy Balaiyan</p><p className="text-xs text-muted">SEO workspace</p></div></div></div>
      </aside>
      <div className="min-w-0">
        <header className="flex min-h-[66px] flex-wrap items-center justify-between gap-2 border-b border-edge px-4 py-2 sm:px-7">
          <div className="flex items-center gap-2.5 text-sm"><button aria-label="Toggle workspace navigation" aria-expanded={mobile} onClick={() => setMobile(!mobile)} className={`${outline} px-2.5 lg:hidden`}><Icon name={mobile ? 'close' : 'menu'} /></button><span className="hidden text-muted sm:inline">Workspace</span><span className="hidden text-muted sm:inline">/</span><span className="font-semibold">{page}</span></div>
          <div className="flex items-center gap-2.5"><span className="hidden items-center gap-2 rounded-full border border-edge px-3 py-1.5 text-xs font-semibold text-muted sm:flex"><i className="size-1.5 rounded-full bg-mint" />Sample workspace</span><button type="button" aria-label="Notifications" className={`${outline} relative px-3`} onClick={() => open('alerts')}><Icon name="bell" size={17} />{unresolved.some(i => i.severity === 'Critical') && <i className="absolute top-2 right-2 size-1.5 rounded-full bg-mint" />}</button></div>
        </header>
        <main className="mx-auto max-w-[1550px] space-y-5 px-4 py-6 sm:px-7 sm:py-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="mb-1.5 flex items-center gap-2 font-mono text-xs tracking-[.14em] text-mint"><span className="h-px w-4 bg-mint" />{page === 'Overview' ? 'SEARCH INTELLIGENCE' : 'SEARCHLINE WORKSPACE'}</p><h1 className="text-[32px] leading-[1.12] font-extrabold tracking-[-.045em] sm:text-[38px]">{page === 'Overview' ? 'SEO overview' : page}</h1><p className="mt-2 text-sm text-muted sm:text-base">{descriptions[page]}</p></div>
            <div className="flex flex-wrap gap-2.5">
              {(page === 'Overview' || page === 'Monitoring') && <label className={`${outline} cursor-pointer`}><Icon name="calendar" size={16} /><select className="min-h-10 bg-panel" aria-label="Date range" value={range} onChange={e => setRange(e.target.value as Range)}><option value="7">Last 7 days</option><option value="28">Last 28 days</option><option value="90">Last 90 days</option></select></label>}
              {(page === 'Overview' || page === 'Site audit') && <button className={primary} onClick={() => open('audit')}><Icon name="audit" size={18} />Run new audit</button>}
            </div>
          </div>
          {notice && <div role="status" className="flex items-center justify-between gap-2 rounded-lg border border-[#41665a] bg-[#172e28] px-3 text-sm text-[#b5f4da]"><span>{notice}</span><button className="grid size-11 shrink-0 place-items-center" aria-label="Dismiss message" onClick={() => setNotice('')}><Icon name="close" size={17} /></button></div>}
          {page === 'Overview' && <>
            <section className="relative isolate flex min-h-[182px] flex-wrap items-center justify-between gap-3 overflow-hidden rounded-xl border border-[#31584e] bg-[#102a25] px-5 py-5 sm:px-6">
              <Radar />
              <div className="relative max-w-[470px] rounded-lg max-md:bg-[#102a25] max-md:p-2">
                <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[.13em] text-mint"><Icon name="spark" size={16} /> AGENT BRIEFING</p>
                <h2 className="mt-2 text-[25px] leading-tight font-extrabold tracking-[-.035em] sm:text-[29px]">{pending.length ? 'Your next move is clear.' : 'You’re all caught up.'}</h2>
                <p className="mt-2 max-w-[365px] text-sm leading-6 text-[#c0ded3]">{pending.length ? `Your latest audit surfaced ${pending.length} recommendations for review. ${unresolved.some(i => i.severity === 'Critical') ? 'Start with the indexing issue limiting search visibility.' : 'Open the action plan to prioritize your next fixes.'}` : 'Keep an eye on search visibility or run another sample audit when you’re ready.'}</p>
              </div>
              <button onClick={() => go('Action plan')} className="relative inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#648f80] bg-[#163b32] px-3.5 text-sm font-bold text-[#d4ffed] hover:bg-[#255449]">View action plan <Icon name="right" size={17} /></button>
            </section>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {metrics.map(m => <section key={m.name} className={`${card} p-4`}><div className="flex items-center gap-2.5 text-sm font-semibold text-muted"><span className="grid size-8 shrink-0 place-items-center rounded-lg border border-edge bg-[#1b2b30] text-mint"><Icon name={m.icon} size={16} /></span>{m.name}</div><div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-1"><p className="text-[29px] leading-none font-extrabold tracking-[-.055em] tabular-nums">{m.value} {m.sub && <span className="text-sm font-medium tracking-normal text-muted">{m.sub}</span>}</p><span className="flex items-center gap-0.5 rounded-md bg-[#203831] px-1.5 py-1 text-xs font-bold text-mint"><Icon name="upRight" size={13} />{m.change}</span></div><p className="mt-2 text-xs text-muted">{m.sub ? 'vs. previous audit' : 'vs. previous period'}</p></section>)}
            </div>
            <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)]">
              <Performance range={range} />
              <section className={`${card} flex min-w-0 flex-col p-4 sm:p-5`}><div className="flex flex-wrap items-start justify-between gap-2"><div><h2 className="text-lg font-bold tracking-tight">Priority queue</h2><p className="mt-1 text-sm text-muted">Recommended fixes to review first</p></div><span className="rounded-md border border-edge bg-base px-2 py-1 font-mono text-xs text-muted">{pending.length} PENDING</span></div>
                <div className="mt-3">{pending.slice(0, 3).map(i => <button key={i.id} onClick={() => open(i)} className="flex min-h-[63px] w-full items-center gap-2.5 border-b border-edge py-2 text-left hover:bg-raised"><span className={`grid size-8 shrink-0 place-items-center rounded-lg ${tone[i.severity]}`}><Icon name={i.id === 1 ? 'globe' : i.id === 2 ? 'report' : 'chart'} size={16} /></span><span className="min-w-0 flex-1"><span className="block text-sm leading-5 font-semibold">{i.title}</span><span className="block text-xs text-muted">{i.category} · {i.pages} pages</span></span><Severity value={i.severity} /><span className="hidden text-muted 2xl:block"><Icon name="upRight" size={14} /></span></button>)}{!pending.length && <p className="py-6 text-sm text-muted">No recommendations awaiting review.</p>}</div>
                <button onClick={() => go('Action plan')} className="mt-auto flex min-h-11 items-center justify-between pt-1 text-left text-sm font-bold text-mint hover:underline">Open action plan <Icon name="right" size={17} /></button>
              </section>
            </div>
            {issueTable('Latest audit findings', visibleIssues)}
          </>}
          {page === 'Site audit' && <>
            {panel('Audit snapshot', `${auditRun ? 'Sample audit completed' : 'Last sample audit'} · ${fmt.format(lastAudit)} · ${site}`, <div className="grid gap-3 sm:grid-cols-3">{[['Health score', `${score}/100`], ['Pages inspected', '248'], ['Open findings', `${unresolved.length}`]].map(([k, v]) => <div key={k} className="rounded-lg border border-edge bg-base p-4"><p className="text-sm text-muted">{k}</p><p className="mt-1 text-2xl font-bold text-mint">{v}</p></div>)}</div>)}
            {issueTable('Audit findings', visibleIssues)}
          </>}
          {page === 'Action plan' && panel('Recommended changes', `${pending.length} awaiting review · Nothing is applied without your approval.`, <div className="divide-y divide-edge">{issues.map(i => <button key={i.id} onClick={() => open(i)} className="flex min-h-16 w-full flex-wrap items-center gap-3 py-2 text-left hover:bg-raised"><Severity value={i.severity} /><span className="min-w-[145px] flex-1 text-sm font-semibold">{i.title}<span className="mt-1 block text-sm font-normal text-muted">{i.impact} impact · {i.effort} effort</span></span><span className="text-sm text-muted">{statuses[i.id] ?? 'Awaiting review'}</span><Icon name="right" size={17} /></button>)}</div>)}
          {page === 'Change history' && panel('Activity log', 'Review the before and after values for approved work.', history.length ? <div className="divide-y divide-edge">{history.map(({ issue, status, time, after }, n) => <details key={n} className="py-1"><summary className="min-h-11 cursor-pointer py-2 text-sm"><strong>{status}</strong> · {issue.title} <span className="text-muted">· {time}</span></summary><p className="pb-2 text-sm text-muted"><strong>Before:</strong> {issue.evidence}</p><p className="pb-3 text-sm text-muted"><strong>After:</strong> {after}</p>{status === 'Applied' && statuses[issue.id] === 'Applied' && <button className={outline} onClick={() => open(issue)}>Review rollback</button>}</details>)}</div> : <p className="rounded-lg border border-dashed border-edge p-5 text-sm text-muted">No activity yet. Review an item in the action plan to start the log.</p>)}
          {page === 'Keyword research' && panel('Explore a seed topic', 'Sample keyword ideas and content briefs. Volumes and difficulty are illustrative.', <><form className="mb-4 flex flex-wrap gap-2" onSubmit={e => { e.preventDefault(); setResearch(topic.trim() || 'outdoor gear') }}><label className="min-w-[150px] flex-1"><span className="sr-only">Seed topic</span><input className={input} value={topic} onChange={e => setTopic(e.target.value)} placeholder="e.g. outdoor gear" /></label><button className={primary}>Explore keywords</button></form><div className="divide-y divide-edge">{[['best', 'Commercial', '2,400', '32', 'Compare options by use case, budget, and durability.'], ['how to choose', 'Informational', '880', '21', 'Explain selection criteria and include a buyer checklist.'], ['buy', 'Transactional', '590', '40', 'Create a collection with clear product benefits and shopping guidance.']].map(([prefix, intent, volume, diff, brief]) => <details key={prefix}><summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold">{prefix} {research}<span className="ml-2 text-muted">· {intent} · {volume} searches/mo · Difficulty {diff}/100</span></summary><p className="pb-3 text-sm text-muted"><strong>Sample content brief:</strong> {brief} Target 800–1,200 words and use “{prefix} {research}” as the primary keyword.</p></details>)}</div></>)}
          {page === 'Authority & local' && panel('External visibility', 'Illustrative off-page and local SEO findings.', <><div className="mb-4 flex flex-wrap gap-2">{['Backlinks', 'Local listings'].map(a => <button key={a} aria-pressed={a === authority} onClick={() => setAuthority(a)} className={a === authority ? primary : outline}>{a}</button>)}</div><div className="rounded-lg border border-edge bg-base p-4 text-sm"><h3 className="mb-2 font-bold">{authority === 'Backlinks' ? 'Referring domains and outreach' : 'Business profile and directory checks'}</h3><p className="text-muted">{authority === 'Backlinks' ? 'Sample profile: 86 referring domains, with 3 sources flagged for manual review. Look for relevant industry guides that already cover comparable brands.' : 'The sample business profile is missing opening hours, and one directory has an outdated phone number.'}</p>{authority === 'Backlinks' && <button className={`${outline} mt-3`} onClick={() => download('outreach-draft.txt', `Subject: Resource for your guide\n\nHi there,\n\nI’m reaching out from ${site}. If you’re updating your guide, we’d be happy to share a relevant resource for your readers.\n\n[Add context and verify the recipient before sending.]`)}>Export outreach draft</button>}</div></>)}
          {page === 'Monitoring' && <><Performance range={range} />{panel('Monitoring preferences', 'Changes only apply to this preview session. No audits or alerts are scheduled.', <form className="flex flex-wrap items-end gap-3" onSubmit={e => { e.preventDefault(); setNotice(`${cadence} audit preference and ${threshold}-position alert threshold saved for this session.`) }}><label className="text-sm text-muted">Audit cadence<select className={`${input} mt-1 block`} value={cadence} onChange={e => setCadence(e.target.value)}><option>Weekly</option><option>Monthly</option></select></label><label className="text-sm text-muted">Ranking drop threshold<input className={`${input} mt-1 block`} type="number" min="1" max="100" required value={threshold || ''} onChange={e => setThreshold(Number(e.target.value))} /></label><button className={primary}>Save preferences</button></form>)}</>}
          {page === 'Reports' && panel('Audit snapshot', `Latest sample findings for ${site}.`, <div className="flex flex-wrap gap-2"><button className={primary} onClick={() => download('searchline-audit.txt', reportText())}>Download text report</button><button className={outline} onClick={() => { setDialog(null); dialogRef.current?.showModal() }}>Preview report</button><p className="w-full text-sm text-muted">PDF and Word export are planned for the production product.</p></div>)}
          {page === 'Settings' && panel('Workspace and integrations', 'This design prototype does not connect to external services.', <div className="space-y-3"><p className="text-sm">Current site: <strong>{site}</strong></p><p className="text-sm text-muted">Search Console and CMS connectors are not connected. The action plan supports sample simulation and instruction export.</p><button className={outline} onClick={() => open('workspace')}>Change sample site</button></div>)}
          <footer className="flex flex-wrap justify-between gap-2 border-t border-edge py-3 text-xs text-muted"><span>Searchline · Interactive prototype</span><span>Last sample audit: {fmt.format(lastAudit)}</span></footer>
        </main>
      </div>
      <dialog ref={dialogRef} aria-labelledby="dialog-title" className="m-auto max-h-[90dvh] w-[min(94vw,580px)] overflow-auto rounded-xl border border-edge bg-panel p-0 text-ink backdrop:bg-black/70">
        <div className="flex items-start justify-between gap-2 border-b border-edge p-4 sm:px-5"><h2 id="dialog-title" className="pt-2 text-xl font-bold">{typeof dialog === 'object' && dialog !== null ? dialog.title : dialog === 'audit' ? 'Run a sample audit' : dialog === 'workspace' ? 'Select a sample site' : dialog === 'alerts' ? 'Notifications' : 'Audit report preview'}</h2><button aria-label="Close dialog" onClick={close} className={`${outline} shrink-0 px-3`}><Icon name="close" /></button></div>
        <div className="space-y-4 p-4 sm:p-5">
          {(dialog === 'audit' || dialog === 'workspace') && <form onSubmit={audit} className="space-y-4"><p className="text-sm text-muted">Use a root URL to explore the audit flow with sample findings. No live site will be crawled.</p><label className="block text-sm font-semibold">Website URL<input type="url" pattern="https?://.+" required className={`${input} mt-1 block`} value={draftUrl} onChange={e => setDraftUrl(e.target.value)} /></label><label className="block text-sm font-semibold">Target keyword or business type <span className="text-muted">(optional)</span><input className={`${input} mt-1 block`} value={topic} onChange={e => setTopic(e.target.value)} /></label><button className={primary}>{dialog === 'audit' ? 'Run sample audit' : 'Open sample site'}</button></form>}
          {dialog === 'alerts' && <div className="space-y-3 text-sm text-muted">{unresolved.filter(i => i.severity === 'Critical').map(i => <button key={i.id} className="flex min-h-11 w-full items-center gap-3 text-left text-ink hover:underline" onClick={() => { setDraftFix(edits[i.id] ?? i.fix); setDialog(i) }}><Severity value={i.severity} />{i.title}</button>)}{!unresolved.some(i => i.severity === 'Critical') && <p>No critical sample alerts.</p>}<p>Alerts in this prototype are based on sample audit findings.</p></div>}
          {dialog === null && <p className="whitespace-pre-wrap text-sm leading-6 text-muted">{reportText()}</p>}
          {typeof dialog === 'object' && dialog !== null && <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2"><Severity value={dialog.severity} /><span className="text-sm text-muted">{dialog.category} · {dialog.pages} affected pages · Sample audit</span></div>
            <div><h3 className="text-sm font-bold">Evidence</h3><p className="mt-1 text-sm leading-6 text-muted">{dialog.evidence}</p></div>
            <div><h3 className="text-sm font-bold">Likely root cause and impact</h3><p className="mt-1 text-sm leading-6 text-muted">{dialog.cause}</p></div>
            <label className="block text-sm font-bold">Recommended fix<textarea className={`${input} mt-1 min-h-24 py-2 font-normal`} value={draftFix} readOnly={statuses[dialog.id] === 'Applied' || statuses[dialog.id] === 'Approved'} onChange={e => setDraftFix(e.target.value)} /></label>
            <p className="text-sm text-muted">{dialog.impact} expected impact · {dialog.effort} effort · {statuses[dialog.id] ?? 'Awaiting approval'}</p>
            <div className="flex flex-wrap gap-2">
              {statuses[dialog.id] === 'Applied' ? <button className={primary} onClick={() => update(dialog, 'Rolled back')}>Roll back sample change</button> : statuses[dialog.id] === 'Approved' ? <button className={primary} onClick={() => update(dialog, 'Applied')}>Simulate apply</button> : <><button disabled={!draftFix.trim()} className={`${primary} disabled:opacity-60`} onClick={() => update(dialog, 'Approved')}>Approve recommendation</button><button className={outline} onClick={() => update(dialog, 'Rejected')}>Reject</button></>}
              <button className={outline} onClick={() => download('searchline-fix.txt', `${dialog.title}\n\nEvidence: ${dialog.evidence}\n\nSuggested fix: ${draftFix}\n\nVerify this sample guidance before use.`)}>Export instructions</button>
            </div>
          </div>}
        </div>
      </dialog>
    </div>
  )
}
