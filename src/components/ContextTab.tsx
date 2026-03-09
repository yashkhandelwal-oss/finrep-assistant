import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

const commentSignals = [
  {
    topic: "Zero goodwill movement disclosure",
    frequency: "Appeared in 34% of sector comment letters FY22–24",
    excerpt: "\"Please tell us how you considered whether a triggering event occurred given the lack of any change in goodwill balance…\"",
  },
  {
    topic: "Impairment test methodology",
    frequency: "Appeared in 28% of sector comment letters FY22–24",
    excerpt: "\"We note your goodwill impairment testing relies on qualitative assessment. Please describe the quantitative factors considered…\"",
  },
  {
    topic: "Reporting unit aggregation",
    frequency: "Appeared in 19% of sector comment letters FY22–24",
    excerpt: "\"Please explain how you determined it is appropriate to aggregate components into a single reporting unit for goodwill testing…\"",
  },
];

const checklistStatus = [
  { text: "Annual impairment test performed", mapped: true },
  { text: "Reporting unit identification", mapped: true },
  { text: "Valuation methodology disclosed", mapped: true },
  { text: "Key assumptions described", mapped: true },
  { text: "Sensitivity analysis provided", mapped: false },
  { text: "Qualitative factors discussed", mapped: false },
];

export default function ContextTab() {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    peer: true, comment: true, checklist: true,
  });

  const toggle = (s: string) => setOpenSections(p => ({ ...p, [s]: !p[s] }));

  const SectionLabel = ({ children }: { children: React.ReactNode }) => (
    <span className="font-inter text-[10px] font-bold text-text-disabled uppercase tracking-[0.6px]">
      {children}
    </span>
  );

  return (
    <div className="flex-1 overflow-y-auto p-3 space-y-3">
      {/* CELL IDENTITY */}
      <div className="bg-bg-surface border border-border rounded-lg p-3">
        <SectionLabel>Cell Identity</SectionLabel>
        <p className="font-lora text-[14px] font-semibold text-text-primary mt-1.5">
          Goodwill — ASC 350 (Intangibles)
        </p>
        <div className="mt-2 space-y-1.5">
          <div className="flex gap-2 items-baseline">
            <span className="font-inter text-[10px] text-text-disabled w-20">Classification</span>
            <span className="font-lora text-[12px] text-text-primary">Balance sheet · intangible asset</span>
          </div>
          <div className="flex gap-2 items-baseline">
            <span className="font-inter text-[10px] text-text-disabled w-20">Period context</span>
            <span className="font-lora text-[12px] text-text-primary">FY2024 vs FY2023 comparison detected</span>
          </div>
          <div className="flex gap-2 items-baseline">
            <span className="font-inter text-[10px] text-text-disabled w-20">Confidence</span>
            <span className="font-inter text-[9px] font-bold bg-fr-green-light border border-fr-green/25 text-text-green px-1.5 py-0.5 rounded">HIGH</span>
          </div>
        </div>
      </div>

      {/* PEER SNAPSHOT */}
      <div>
        <button className="w-full flex items-center justify-between mb-1.5" onClick={() => toggle("peer")}>
          <SectionLabel>Peer Snapshot</SectionLabel>
          <div className="flex items-center gap-2">
            <span className="font-inter text-[10px] text-text-green">Expand in Actions →</span>
            {openSections.peer ? <ChevronDown size={12} className="text-text-disabled" /> : <ChevronRight size={12} className="text-text-disabled" />}
          </div>
        </button>
        {openSections.peer && (
          <div>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-excel-header">
                  <th className="border border-excel-border px-2 py-1 font-inter text-[10px] font-semibold text-text-disabled text-left" />
                  <th className="border border-excel-border px-2 py-1 font-inter text-[10px] font-semibold text-text-disabled bg-fr-green-light border-r-fr-green/25">You</th>
                  <th className="border border-excel-border px-2 py-1 font-inter text-[10px] font-semibold text-text-disabled">MSFT</th>
                  <th className="border border-excel-border px-2 py-1 font-inter text-[10px] font-semibold text-text-disabled">ORCL</th>
                  <th className="border border-excel-border px-2 py-1 font-inter text-[10px] font-semibold text-text-disabled">SAP</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "Goodwill", you: "3,420", msft: "68,400", orcl: "44,200", sap: "12,350" },
                  { label: "% Assets", you: "3.8%", msft: "14.2%", orcl: "21.8%", sap: "8.1%" },
                  { label: "YoY Δ", you: "0.0%", msft: "+2.1%", orcl: "-1.4%", sap: "+5.3%" },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 1 ? "bg-bg-surface" : ""}>
                    <td className="border border-excel-border px-2 py-1 font-inter text-[10px] text-text-disabled">{row.label}</td>
                    <td className="border border-excel-border px-2 py-1 font-lora text-[12.5px] text-text-primary bg-fr-green-light border-r-fr-green/25">{row.you}</td>
                    <td className="border border-excel-border px-2 py-1 font-lora text-[12.5px] text-text-primary">{row.msft}</td>
                    <td className="border border-excel-border px-2 py-1 font-lora text-[12.5px] text-text-primary">{row.orcl}</td>
                    <td className="border border-excel-border px-2 py-1 font-lora text-[12.5px] text-text-primary">{row.sap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <span className="font-inter text-[10px] text-text-disabled mt-1 block">Latest 10-K filings · Finrep EDGAR</span>
          </div>
        )}
      </div>

      {/* COMMENT LETTER SIGNALS */}
      <div>
        <button className="w-full flex items-center justify-between mb-1.5" onClick={() => toggle("comment")}>
          <SectionLabel>Comment Letter Signals</SectionLabel>
          {openSections.comment ? <ChevronDown size={12} className="text-text-disabled" /> : <ChevronRight size={12} className="text-text-disabled" />}
        </button>
        {openSections.comment && (
          <div className="space-y-2">
            {commentSignals.map((s, i) => (
              <div key={i} className="bg-fr-blue-light border border-fr-blue-border border-l-[3px] border-l-fr-blue rounded-r-lg px-3 py-2.5">
                <p className="font-inter text-[11.5px] font-semibold text-text-primary">{s.topic}</p>
                <p className="font-inter text-[10px] text-text-disabled mt-0.5">{s.frequency}</p>
                <p className="font-lora text-[12px] italic text-text-secondary mt-1.5 leading-relaxed">{s.excerpt}</p>
                <button className="font-inter text-[10px] text-text-green mt-1 hover:underline">Read full thread →</button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ASC CHECKLIST STATUS */}
      <div>
        <button className="w-full flex items-center justify-between mb-1.5" onClick={() => toggle("checklist")}>
          <div>
            <SectionLabel>ASC Checklist Status</SectionLabel>
            <span className="font-inter text-[10px] text-text-disabled ml-2">ASC 350-20 · 4/9 mapped</span>
          </div>
          {openSections.checklist ? <ChevronDown size={12} className="text-text-disabled" /> : <ChevronRight size={12} className="text-text-disabled" />}
        </button>
        {openSections.checklist && (
          <div>
            <div className="space-y-0.5">
              {checklistStatus.map((item, i) => (
                <div key={i} className="flex items-center gap-2 bg-bg-surface py-1.5 px-2 border-b border-border">
                  {item.mapped ? (
                    <span className="text-text-green text-[12px]">✓</span>
                  ) : (
                    <span className="w-3 h-3 rounded-full border border-border-strong" />
                  )}
                  <span className={`font-inter text-[11.5px] ${item.mapped ? "text-text-primary" : "text-text-disabled"}`}>
                    {item.text}
                  </span>
                </div>
              ))}
              <div className="py-1 px-2">
                <span className="font-inter text-[10px] text-text-disabled">+ 3 more</span>
              </div>
            </div>
            <button className="font-inter text-[11px] text-text-green mt-2 hover:underline">
              Open full checklist →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
