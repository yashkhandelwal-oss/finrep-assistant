import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

const topics = [
  "Revenue Recognition", "Goodwill / Intangibles", "Leases (ASC 842)",
  "Stock Compensation (ASC 718)", "Income Tax (ASC 740)", "Segment Reporting (ASC 280)",
  "Fair Value (ASC 820)", "Business Combinations (ASC 805)",
];

const peers = ["MSFT", "ORCL", "SAP", "ADBE", "CRM", "INTU", "NOW"];

const scanChecks = [
  "YoY movement vs. revenue growth",
  "Margin compression detection",
  "Disclosure gap (no MD&A language found)",
  "Prior period consistency check",
  "SEC comment pattern match",
];

const varianceResults = [
  { cell: "E6", severity: "MATERIAL", color: "red" as const, desc: "R&D expense growth (24.8%) significantly outpaces revenue growth (10.0%). SEC may request additional MD&A disclosure." },
  { cell: "E8", severity: "REVIEW", color: "amber" as const, desc: "Intangibles decline of -15.1% without corresponding impairment disclosure language detected." },
  { cell: "E3", severity: "REVIEW", color: "amber" as const, desc: "COGS growth (12.0%) exceeds revenue growth — margin compression warrants MD&A explanation." },
  { cell: "B7", severity: "SEC SCRUTINY", color: "blue" as const, desc: "Zero goodwill movement in two consecutive periods. 34% of sector comment letters flag this pattern." },
  { cell: "D8", severity: "REVIEW", color: "amber" as const, desc: "Intangible asset decrease of $1,210M without amortization schedule disclosure." },
];

const checklistItems = [
  { text: "Annual impairment test performed", mapped: true, peerPct: "9/10" },
  { text: "Reporting unit identification", mapped: true, peerPct: "8/10" },
  { text: "Valuation methodology disclosed", mapped: true, peerPct: "7/10" },
  { text: "Key assumptions described", mapped: true, peerPct: "7/10" },
  { text: "Sensitivity analysis provided", mapped: false, peerPct: "6/10" },
  { text: "Qualitative factors discussed", mapped: false, peerPct: "5/10" },
  { text: "Triggering events assessment", mapped: false, peerPct: "4/10" },
  { text: "Goodwill by segment", mapped: false, peerPct: "8/10" },
  { text: "Prior period comparison", mapped: false, peerPct: "3/10" },
];

export default function ActionsTab() {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    peer: true, variance: false, checklist: false,
  });
  const [selectedTopics, setSelectedTopics] = useState<string[]>(["Goodwill / Intangibles"]);
  const [selectedPeers, setSelectedPeers] = useState<string[]>(["MSFT", "ORCL", "SAP"]);
  const [dataType, setDataType] = useState("Both");
  const [period, setPeriod] = useState("Latest");
  const [injected, setInjected] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [scanChecked, setScanChecked] = useState(scanChecks.map(() => true));

  const toggle = (section: string) =>
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));

  const toggleChip = (item: string, list: string[], setList: (v: string[]) => void) => {
    setList(list.includes(item) ? list.filter(x => x !== item) : [...list, item]);
  };

  const SectionHeader = ({ id, label, badge }: { id: string; label: string; badge?: string }) => (
    <button
      className="w-full flex items-center justify-between px-3 py-2.5 bg-bg-surface border border-border rounded-lg font-inter text-[13px] font-semibold text-text-primary hover:bg-bg-elevated transition-colors"
      onClick={() => toggle(id)}
    >
      <div className="flex items-center gap-2">
        {openSections[id] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        {label}
      </div>
      {badge && (
        <span className="font-inter text-[10px] font-semibold bg-fr-amber-light border border-fr-amber-border text-fr-amber px-1.5 py-0.5 rounded">
          {badge}
        </span>
      )}
    </button>
  );

  const colorMap = {
    red: { bg: "bg-fr-red-light", border: "border-fr-red-border", text: "text-fr-red" },
    amber: { bg: "bg-fr-amber-light", border: "border-fr-amber-border", text: "text-fr-amber" },
    blue: { bg: "bg-fr-blue-light", border: "border-fr-blue-border", text: "text-fr-blue" },
  };

  return (
    <div className="flex-1 overflow-y-auto p-3 space-y-2">
      {/* PEER INJECT */}
      <div>
        <SectionHeader id="peer" label="Peer Inject" />
        {openSections.peer && (
          <div className="mt-2 space-y-3 pl-1">
            <div>
              <label className="font-inter text-[10px] font-semibold text-text-disabled uppercase tracking-wider">Benchmarking Topic</label>
              <div className="grid grid-cols-2 gap-1.5 mt-1.5">
                {topics.map(t => (
                  <button
                    key={t}
                    className={`text-left px-2.5 py-1.5 rounded-[20px] font-inter text-[11.5px] border transition-all ${
                      selectedTopics.includes(t)
                        ? "bg-fr-green-light border-fr-green/25 text-text-green font-semibold"
                        : "bg-bg-elevated border-border text-text-secondary hover:border-border-strong"
                    }`}
                    onClick={() => toggleChip(t, selectedTopics, setSelectedTopics)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-inter text-[10px] font-semibold text-text-disabled uppercase tracking-wider">Peers</label>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {peers.map(p => (
                  <button
                    key={p}
                    className={`px-2.5 py-1 rounded-[20px] font-inter text-[11.5px] border transition-all ${
                      selectedPeers.includes(p)
                        ? "bg-fr-green-light border-fr-green/25 text-text-green font-semibold"
                        : "bg-bg-elevated border-border text-text-secondary"
                    }`}
                    onClick={() => toggleChip(p, selectedPeers, setSelectedPeers)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-inter text-[10px] font-semibold text-text-disabled uppercase tracking-wider">Data Type</label>
              <div className="flex bg-bg-elevated rounded-lg p-0.5 border border-border mt-1.5">
                {["Numbers", "Language", "Both"].map(d => (
                  <button
                    key={d}
                    className={`flex-1 py-1.5 font-inter text-[11.5px] font-medium rounded-md transition-colors ${
                      dataType === d ? "bg-fr-green text-primary-foreground" : "text-text-secondary"
                    }`}
                    onClick={() => setDataType(d)}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-inter text-[10px] font-semibold text-text-disabled uppercase tracking-wider">Period</label>
              <div className="flex bg-bg-elevated rounded-lg p-0.5 border border-border mt-1.5">
                {["Latest", "YoY Compare", "3-Period"].map(p => (
                  <button
                    key={p}
                    className={`flex-1 py-1.5 font-inter text-[11.5px] font-medium rounded-md transition-colors ${
                      period === p ? "bg-fr-green text-primary-foreground" : "text-text-secondary"
                    }`}
                    onClick={() => setPeriod(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-inter text-[10px] font-semibold text-text-disabled uppercase tracking-wider">Insert At</label>
              <input
                defaultValue="B14"
                className="mt-1.5 w-full bg-bg-input border border-border rounded-[7px] px-3 py-1.5 font-inter text-[12px] text-text-primary focus:border-fr-green focus:outline-none"
              />
            </div>

            <div className="bg-bg-elevated border border-border rounded-md px-2.5 py-2">
              <span className="font-inter text-[11.5px] text-text-secondary">5 rows × 4 columns will be inserted at B14</span>
            </div>

            {!injected ? (
              <button
                className="w-full bg-fr-green text-primary-foreground font-inter text-[13px] font-semibold py-2 rounded-lg hover:bg-fr-green-mid transition-colors"
                onClick={() => setInjected(true)}
              >
                ⬇ Inject into Sheet
              </button>
            ) : (
              <div>
                <div className="bg-fr-green-light border border-fr-green/25 rounded-lg px-3 py-2">
                  <span className="font-inter text-[12px] text-text-green">✓ 20 cells injected at B14</span>
                </div>
                <button className="mt-1.5 w-full font-inter text-[12px] text-text-secondary border border-border-strong rounded-md py-1.5 hover:bg-bg-elevated transition-colors">
                  Refresh data
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* VARIANCE SCAN */}
      <div>
        <SectionHeader id="variance" label="Variance Scan" badge={scanned ? "5 flags" : undefined} />
        {openSections.variance && (
          <div className="mt-2 space-y-3 pl-1">
            <button className="w-full border border-dashed border-border-strong rounded-md py-2.5 font-inter text-[12px] text-text-secondary hover:bg-bg-elevated transition-colors">
              📐 Select range in sheet…
            </button>
            <button className="font-inter text-[11px] text-text-green hover:underline">
              Auto-detect used range
            </button>

            <div className="space-y-1.5">
              {scanChecks.map((check, i) => (
                <label key={i} className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={scanChecked[i]}
                    onChange={() => {
                      const next = [...scanChecked];
                      next[i] = !next[i];
                      setScanChecked(next);
                    }}
                    className="mt-0.5 accent-[hsl(152,64%,30%)]"
                  />
                  <span className="font-inter text-[12px] text-text-primary">{check}</span>
                </label>
              ))}
            </div>

            {!scanned ? (
              <button
                className="w-full bg-fr-green text-primary-foreground font-inter text-[13px] font-semibold py-2 rounded-lg hover:bg-fr-green-mid transition-colors"
                onClick={() => setScanned(true)}
              >
                🔍 Run Variance Scan
              </button>
            ) : (
              <div className="space-y-2">
                {varianceResults.map((r, i) => {
                  const c = colorMap[r.color];
                  return (
                    <div key={i} className={`${c.bg} border ${c.border} rounded-lg px-3 py-2.5`}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-inter text-[11px] font-bold text-text-green">{r.cell}</span>
                        <span className={`font-inter text-[9px] font-bold ${c.text} ${c.bg} border ${c.border} px-1.5 py-0.5 rounded`}>
                          {r.severity}
                        </span>
                      </div>
                      <p className="font-inter text-[12px] text-text-primary leading-relaxed">{r.desc}</p>
                      <button className="font-inter text-[11px] text-text-green mt-1.5 hover:underline">Ask Fina →</button>
                    </div>
                  );
                })}
                <button className="w-full font-inter text-[12px] text-text-secondary border border-border-strong rounded-md py-1.5 hover:bg-bg-elevated transition-colors">
                  Export flags to new sheet
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* CHECKLIST MAP */}
      <div>
        <SectionHeader id="checklist" label="Checklist Map" badge="4/9" />
        {openSections.checklist && (
          <div className="mt-2 space-y-3 pl-1">
            <select className="w-full bg-bg-input border border-border rounded-[7px] px-3 py-1.5 font-inter text-[12px] text-text-primary focus:border-fr-green focus:outline-none">
              <option>ASC 350 — Goodwill / Intangibles</option>
              <option>ASC 842 — Leases</option>
              <option>ASC 718 — Stock Compensation</option>
              <option>ASC 740 — Income Tax</option>
            </select>

            {/* Progress ring */}
            <div className="flex flex-col items-center py-2">
              <svg width="64" height="64" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="28" fill="none" stroke="hsl(var(--border))" strokeWidth="4" />
                <circle
                  cx="32" cy="32" r="28" fill="none"
                  stroke="hsl(var(--green))" strokeWidth="4"
                  strokeDasharray={`${(4 / 9) * 176} 176`}
                  strokeLinecap="round"
                  transform="rotate(-90 32 32)"
                />
              </svg>
              <span className="font-lora text-[16px] font-semibold text-text-green -mt-10">4/9</span>
              <span className="font-inter text-[10px] text-text-disabled mt-5">items mapped</span>
            </div>

            <div className="space-y-1">
              {checklistItems.map((item, i) => (
                <div
                  key={i}
                  className={`bg-bg-surface border border-border rounded-md px-3 py-2 flex items-center justify-between border-l-2 ${
                    item.mapped ? "border-l-fr-green" : "border-l-fr-red"
                  }`}
                >
                  <div>
                    <p className="font-inter text-[12px] text-text-primary">{item.text}</p>
                    <p className="font-inter text-[10px] text-text-disabled">{item.peerPct} peers include this</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${item.mapped ? "bg-fr-green" : "bg-fr-red"}`} />
                    {!item.mapped && (
                      <button className="font-inter text-[10px] text-text-secondary hover:text-text-green">Map to cell</button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full font-inter text-[12px] text-text-secondary border border-border-strong rounded-md py-1.5 hover:bg-bg-elevated transition-colors">
              ✨ Auto-map with Fina
            </button>
            <button className="w-full font-inter text-[12px] text-text-secondary border border-border-strong rounded-md py-1.5 hover:bg-bg-elevated transition-colors">
              Export compliance memo →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
