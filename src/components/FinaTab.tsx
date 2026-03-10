import { useState, useRef, useEffect } from "react";
import {
  FileText, ArrowRight,
  Brain, Mic, ChevronDown, Target, X, Check, Paperclip, Globe, Copy, Grid3x3,
  Lock, Eye, PenLine, ShieldCheck, ShieldX,
} from "lucide-react";
import { citeSources } from "@/data/citeSources";
import type { SelectionInfo } from "@/types/selection";

// ─── Rich message types ───────────────────────────────────────────────────────
type Run = { type: "text"; text: string } | { type: "cite"; id: string };
type PermItem = { label: string; detail: string };
type Block =
  | { type: "para";    runs: Run[] }
  | { type: "heading"; text: string }
  | { type: "bullets"; items: Run[][] }
  | { type: "table";   headers: string[]; rows: string[][] }
  | { type: "permission"; permId: string; reads: PermItem[]; writes: PermItem[]; purpose: string };
interface FinaMessage {
  role: "user" | "fina";
  text?: string;
  blocks?: Block[];
  selectionCtx?: string; // e.g. "B2:F7 · Revenue → EBIT · 6×5"
}

// ─── Sample conversation ──────────────────────────────────────────────────────
const initMessages: FinaMessage[] = [
  { role: "user", text: "How do peers disclose goodwill impairment testing? Include a benchmark comparison." },
  {
    role: "fina",
    blocks: [
      { type: "heading", text: "Goodwill Impairment — Peer Disclosure Analysis" },
      {
        type: "para",
        runs: [
          { type: "text", text: "Across your peer set, goodwill impairment testing disclosures vary significantly in depth. Most peers test annually in Q4 " },
          { type: "cite", id: "MSFT 10-K '24" }, { type: "cite", id: "ORCL 10-K '24" }, { type: "cite", id: "GOOGL 10-K '24" },
          { type: "text", text: ", while SAP tests at the operating segment level using a value-in-use DCF model " },
          { type: "cite", id: "SAP 20-F '24" },
          { type: "text", text: ". Under ASC 350-20 " }, { type: "cite", id: "ASC 350-20" },
          { type: "text", text: ", both qualitative and quantitative approaches are permitted." },
        ],
      },
      { type: "heading", text: "Testing Methodology by Peer" },
      {
        type: "bullets",
        items: [
          [{ type: "text", text: "Microsoft uses a quantitative-first approach with DCF + market methods. Fair values substantially exceeded carrying values in FY2024 " }, { type: "cite", id: "MSFT 10-K '24" }],
          [{ type: "text", text: "Oracle applies a qualitative Step 0 screen before escalating to quantitative testing " }, { type: "cite", id: "ORCL 10-K '24" }],
          [{ type: "text", text: "SAP discloses specific WACC (8.4%) and terminal growth rates — considered best practice by Big 4 reviewers " }, { type: "cite", id: "SAP 20-F '24" }, { type: "cite", id: "PwC Guide '24" }],
          [{ type: "text", text: "Alphabet applies qualitative-first, escalating to quantitative only when headroom is uncertain " }, { type: "cite", id: "GOOGL 10-K '24" }],
        ],
      },
      { type: "heading", text: "Peer Benchmark Table" },
      {
        type: "table",
        headers: ["Company", "Timing", "Method", "WACC Disclosed", "Sensitivity"],
        rows: [
          ["MSFT",  "Q4 Annual", "Quantitative",     "No",         "No"],
          ["ORCL",  "Q4 Annual", "Qual → Quant",     "No",         "No"],
          ["SAP",   "H1 Annual", "Value-in-Use DCF", "Yes (8.4%)", "Yes"],
          ["GOOGL", "Q4 Annual", "Qualitative",      "No",         "No"],
          ["You",   "Q4 Annual", "Qualitative",      "No",         "No"],
        ],
      },
      { type: "heading", text: "Key Observations" },
      {
        type: "bullets",
        items: [
          [{ type: "text", text: "SEC has flagged omission of key assumptions and sensitivity analysis as a recurring comment area " }, { type: "cite", id: "SEC EDGAR '24" }],
          [{ type: "text", text: "SAP and MSFT's WACC disclosure is considered best practice by Big 4 reviewers " }, { type: "cite", id: "PwC Guide '24" }],
          [{ type: "text", text: "Your disclosure currently aligns with Oracle's qualitative-first approach, falling below SAP-level transparency" }],
        ],
      },
      {
        type: "para",
        runs: [
          { type: "text", text: "Adopting SAP's disclosure model " }, { type: "cite", id: "SAP 20-F '24" },
          { type: "text", text: " — specifically WACC ranges and sensitivity analysis — would address 5 unmapped items in your ASC 350-20 checklist and reduce SEC comment risk " },
          { type: "cite", id: "SEC EDGAR '24" }, { type: "text", text: "." },
        ],
      },
    ],
  },
];

// ─── Scope / action data ──────────────────────────────────────────────────────
const scopeFilters = [
  { id: "publisher",   label: "Publisher",    chips: ["SEC", "FASB", "PCAOB", "IASB", "AICPA"] },
  { id: "company",     label: "Company",      chips: ["MSFT", "ORCL", "SAP", "GOOGL", "AMZN", "META"] },
  { id: "filerStatus", label: "Filer Status", chips: ["Large Accelerated", "Accelerated", "Non-Accelerated", "Smaller Reporting"] },
  { id: "sector",      label: "Sector",       chips: ["Technology", "Healthcare", "Financials", "Energy"] },
  { id: "marketCap",   label: "Market Cap",   chips: ["Mega Cap", "Large Cap", "Mid Cap", "Small Cap"] },
  { id: "auditor",     label: "Auditor",      chips: ["Big 4", "Top 25", "Regional"] },
];
const actionItems = [
  { icon: Paperclip, label: "Add file",   desc: "Upload a document or spreadsheet" },
  { icon: Globe,     label: "Web search", desc: "Search the live web for context" },
];

// ─── Component ────────────────────────────────────────────────────────────────
interface Props {
  onCiteOpen: (id: string) => void;
  selection?: SelectionInfo | null;
}

export default function FinaTab({ onCiteOpen, selection }: Props) {
  const [messages, setMessages]         = useState<FinaMessage[]>(initMessages);
  const [input, setInput]               = useState("");
  const [showActionsMenu, setShowActionsMenu] = useState(false);
  const [dismissedRef, setDismissedRef] = useState<string>("");
  const [permStates, setPermStates]     = useState<Record<string, "pending" | "allowed" | "denied">>({});
  const actionsRef = useRef<HTMLDivElement>(null);

  const [showScopeSheet, setShowScopeSheet] = useState(false);
  const [selectedScope, setSelectedScope]   = useState<Record<string, string[]>>({});
  const [appliedScope,  setAppliedScope]    = useState<Record<string, string[]>>({});

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (actionsRef.current && !actionsRef.current.contains(e.target as Node))
        setShowActionsMenu(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const toggleChip = (filterId: string, chip: string) => {
    setSelectedScope(prev => {
      const cur = prev[filterId] ?? [];
      return { ...prev, [filterId]: cur.includes(chip) ? cur.filter(c => c !== chip) : [...cur, chip] };
    });
  };
  const openScope  = () => { setSelectedScope(appliedScope); setShowScopeSheet(true); };
  const applyScope = () => { setAppliedScope(selectedScope); setShowScopeSheet(false); };
  const clearScope = () => setSelectedScope({});
  const appliedCount = Object.values(appliedScope).flat().length;

  // Show context chip when there's a selection that hasn't been dismissed
  const showCtx = !!selection && selection.ref !== dismissedRef;
  const ctxLabel = selection
    ? `${selection.ref} · ${selection.label}${selection.rowCount > 1 || selection.colCount > 1 ? ` · ${selection.rowCount}×${selection.colCount}` : ""}`
    : "";

  const handleAllow = (permId: string) => {
    setPermStates(prev => ({ ...prev, [permId]: "allowed" }));
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: "fina",
        blocks: [{ type: "para", runs: [
          { type: "text", text: "Access granted. Under ASC 350-20 " }, { type: "cite", id: "ASC 350-20" },
          { type: "text", text: ", annual impairment testing is required at the reporting unit level. The qualitative assessment (Step 0) is available before quantitative testing is required. I've noted this in your sheet." },
        ]}],
      }]);
    }, 1000);
  };

  const handleDeny = (permId: string) => {
    setPermStates(prev => ({ ...prev, [permId]: "denied" }));
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: "fina",
        blocks: [{ type: "para", runs: [
          { type: "text", text: "Understood — I won't access your spreadsheet. I can still answer based on regulatory guidance and peer disclosures without reading or writing to the sheet. Just let me know how you'd like to proceed." },
        ]}],
      }]);
    }, 600);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const permId = `perm-${Date.now()}`;
    const msg: FinaMessage = { role: "user", text: input };
    if (showCtx && selection) msg.selectionCtx = ctxLabel;
    setMessages(prev => [...prev, msg]);
    if (showCtx && selection) setDismissedRef(selection.ref);
    setInput("");

    const reads: PermItem[] = selection
      ? [
          { label: selection.ref, detail: selection.label },
          { label: "Row & column headers", detail: "Sheet structure and cell formatting" },
        ]
      : [
          { label: "Active sheet", detail: "Current worksheet data for analysis" },
          { label: "Named ranges", detail: "Any defined ranges relevant to your query" },
        ];

    const writes: PermItem[] = [
      { label: selection ? selection.ref.split(":")[0] : "Active cell", detail: "Insert inline annotation with analysis result" },
      { label: "Comment thread", detail: "Attach sourced commentary to the selected range" },
    ];

    setTimeout(() => {
      setPermStates(prev => ({ ...prev, [permId]: "pending" }));
      setMessages(prev => [...prev, {
        role: "fina",
        blocks: [{
          type: "permission",
          permId,
          reads,
          writes,
          purpose: `To answer this, Fina needs to read your spreadsheet${selection ? ` (${selection.ref})` : ""} and write the analysis result back to the sheet.`,
        }],
      }]);
    }, 800);
  };

  // ─── Citation pill ──────────────────────────────────────────────────────────
  const CitePill = ({ id }: { id: string }) => (
    <button
      onClick={() => onCiteOpen(id)}
      className="inline-flex items-center gap-0.5 mx-0.5 align-middle font-inter text-[10px] px-1.5 py-0.5 rounded-full border transition-all bg-zinc-50 border-zinc-200 text-zinc-400 hover:bg-fr-green-light hover:border-fr-green/30 hover:text-text-green"
    >
      <FileText size={8} className="shrink-0" />{id}
    </button>
  );

  const renderRuns = (runs: Run[]) => (
    <span>{runs.map((r, i) => r.type === "text" ? <span key={i}>{r.text}</span> : <CitePill key={i} id={r.id} />)}</span>
  );

  const renderBlock = (block: Block, i: number) => {
    switch (block.type) {
      case "heading": return <p key={i} className="font-inter text-[12.5px] font-semibold text-text-primary mt-4 mb-1 first:mt-0">{block.text}</p>;
      case "para":    return <p key={i} className="font-lora text-[13px] text-text-primary leading-[1.8]">{renderRuns(block.runs)}</p>;
      case "bullets": return (
        <ul key={i} className="space-y-1.5 my-1">
          {block.items.map((runs, j) => (
            <li key={j} className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-fr-green shrink-0 mt-[7px]" />
              <span className="font-lora text-[13px] text-text-primary leading-[1.8]">{renderRuns(runs)}</span>
            </li>
          ))}
        </ul>
      );
      case "table": return (
        <div key={i} className="my-2 overflow-x-auto rounded-lg border border-zinc-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-50 border-b border-zinc-200">
                {block.headers.map(h => <th key={h} className="px-3 py-2 font-inter text-[10px] font-semibold text-zinc-400 uppercase tracking-wide whitespace-nowrap">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => {
                const isYou = row[0] === "You";
                return (
                  <tr key={ri} className={`border-b border-zinc-100 last:border-0 ${isYou ? "bg-fr-green-light/40" : ri % 2 === 0 ? "bg-white" : "bg-zinc-50/40"}`}>
                    {row.map((cell, ci) => (
                      <td key={ci} className={`px-3 py-2 font-inter text-[11.5px] whitespace-nowrap ${ci === 0 ? (isYou ? "font-bold text-text-green" : "font-semibold text-text-primary") : "text-zinc-600"}`}>{cell}</td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
      case "permission": {
        const state = permStates[block.permId] ?? "pending";
        return (
          <div key={i} className="rounded-xl border border-zinc-200 overflow-hidden">
            {/* Card header */}
            <div className={`flex items-center gap-2.5 px-4 py-3 border-b ${state === "allowed" ? "bg-fr-green-light border-fr-green/20" : state === "denied" ? "bg-red-50 border-red-100" : "bg-amber-50 border-amber-100"}`}>
              {state === "allowed" ? (
                <ShieldCheck size={15} className="text-text-green shrink-0" />
              ) : state === "denied" ? (
                <ShieldX size={15} className="text-red-400 shrink-0" />
              ) : (
                <Lock size={15} className="text-amber-500 shrink-0" />
              )}
              <p className={`font-inter text-[12px] font-semibold ${state === "allowed" ? "text-text-green" : state === "denied" ? "text-red-500" : "text-amber-700"}`}>
                {state === "allowed" ? "Access Granted" : state === "denied" ? "Access Denied" : "Permission Request"}
              </p>
            </div>

            {/* Purpose */}
            <div className="px-4 pt-3 pb-0">
              <p className="font-inter text-[12px] text-zinc-500 leading-relaxed">{block.purpose}</p>
            </div>

            {/* Read / Write sections */}
            <div className="px-4 pt-3 pb-3 space-y-3">
              {/* READ */}
              <div>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Eye size={10} className="text-zinc-400" />
                  <span className="font-inter text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Read Access</span>
                </div>
                <div className="space-y-1.5">
                  {block.reads.map((item, ri) => (
                    <div key={ri} className="flex items-start gap-2 rounded-lg bg-zinc-50 border border-zinc-100 px-3 py-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-300 shrink-0 mt-[5px]" />
                      <div>
                        <p className="font-inter text-[11.5px] font-semibold text-text-primary">{item.label}</p>
                        <p className="font-inter text-[10.5px] text-zinc-400">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* WRITE */}
              <div>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <PenLine size={10} className="text-zinc-400" />
                  <span className="font-inter text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Write Access</span>
                </div>
                <div className="space-y-1.5">
                  {block.writes.map((item, wi) => (
                    <div key={wi} className="flex items-start gap-2 rounded-lg bg-zinc-50 border border-zinc-100 px-3 py-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-300 shrink-0 mt-[5px]" />
                      <div>
                        <p className="font-inter text-[11.5px] font-semibold text-text-primary">{item.label}</p>
                        <p className="font-inter text-[10.5px] text-zinc-400">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            {state === "pending" && (
              <div className="flex items-center gap-2 px-4 py-3 border-t border-zinc-100 bg-zinc-50/60">
                <button
                  onClick={() => handleDeny(block.permId)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 font-inter text-[12px] font-semibold text-zinc-500 bg-white border border-zinc-200 hover:bg-zinc-100 rounded-lg px-4 py-2 transition-colors"
                >
                  <X size={11} /> Deny
                </button>
                <button
                  onClick={() => handleAllow(block.permId)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 font-inter text-[12px] font-semibold text-white bg-fr-green hover:opacity-90 rounded-lg px-4 py-2 transition-opacity shadow-sm"
                >
                  <Check size={11} /> Allow
                </button>
              </div>
            )}
            {state !== "pending" && (
              <div className={`flex items-center gap-1.5 px-4 py-2.5 border-t ${state === "allowed" ? "border-fr-green/15 bg-fr-green-light/60" : "border-red-100 bg-red-50/60"}`}>
                {state === "allowed"
                  ? <><Check size={11} className="text-text-green" /><span className="font-inter text-[11px] font-medium text-text-green">You allowed Fina to access this sheet</span></>
                  : <><X size={11} className="text-red-400" /><span className="font-inter text-[11px] font-medium text-red-400">You denied sheet access</span></>
                }
              </div>
            )}
          </div>
        );
      }
      default: return null;
    }
  };

  const renderMessage = (msg: FinaMessage, i: number) => {
    if (msg.role === "user") return (
      <div key={i} className="flex flex-col items-end gap-1.5">
        {msg.selectionCtx && (
          <div className="flex items-center gap-1.5 font-inter text-[10px] font-medium text-text-green bg-fr-green-light border border-fr-green/25 rounded-lg px-2.5 py-1 max-w-[85%]">
            <Grid3x3 size={10} className="shrink-0" />
            <span className="truncate">{msg.selectionCtx}</span>
          </div>
        )}
        <div className="bg-fr-green text-white font-inter text-[13px] px-4 py-2.5 rounded-2xl rounded-br-sm max-w-[85%] shadow-sm leading-relaxed">{msg.text}</div>
      </div>
    );
    return (
      <div key={i} className="rounded-xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-50 border-b border-zinc-100">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-md bg-fr-green flex items-center justify-center">
              <span className="font-inter text-[8px] font-bold text-white">F</span>
            </div>
            <span className="font-inter text-[11px] font-semibold text-text-green">Fina</span>
          </div>
          <button className="inline-flex items-center gap-1 font-inter text-[10.5px] text-zinc-400 hover:text-zinc-600 transition-colors">
            <Copy size={10} /> Copy
          </button>
        </div>
        <div className="px-4 py-3 space-y-1">{msg.blocks?.map((b, bi) => renderBlock(b, bi))}</div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-background">

      {/* ── Messages ── */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4 bg-background">
        {messages.length === 0 && (
          <div className="pt-1">
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-5 h-5 rounded-md bg-fr-green flex items-center justify-center">
                <span className="font-inter text-[9px] font-bold text-white">F</span>
              </div>
              <span className="font-inter text-[11px] font-semibold text-text-green">Fina</span>
            </div>
            <p className="font-lora text-[15px] text-text-primary leading-relaxed">Hi Yash, how can I help you today?</p>
          </div>
        )}
        {messages.map((msg, i) => renderMessage(msg, i))}
      </div>

      {/* ── Research Scope Sheet ── */}
      <div className={`shrink-0 overflow-hidden transition-all duration-300 ease-in-out ${showScopeSheet ? "max-h-[400px]" : "max-h-0"}`}>
        <div className="flex flex-col bg-white border-t-2 border-fr-green/20" style={{ boxShadow: "0 -6px 24px -4px rgba(0,0,0,0.08)", maxHeight: 400 }}>
          <div className="flex items-center justify-between px-4 pt-3.5 pb-2 shrink-0 border-b border-zinc-100">
            <div>
              <div className="flex items-center gap-2"><Target size={14} className="text-text-green" /><p className="font-inter text-[13px] font-semibold text-text-primary">Research Scope</p></div>
              <p className="font-inter text-[11px] text-muted-foreground mt-0.5 pl-5">Limit Fina to your defined scope</p>
            </div>
            <button onClick={() => setShowScopeSheet(false)} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-zinc-100 transition-colors"><X size={13} className="text-zinc-400" /></button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3.5">
            {scopeFilters.map(filter => (
              <div key={filter.id}>
                <p className="font-inter text-[10px] font-semibold text-zinc-400 mb-2 uppercase tracking-widest">{filter.label}</p>
                <div className="flex flex-wrap gap-1.5">
                  {filter.chips.map(chip => {
                    const active = (selectedScope[filter.id] ?? []).includes(chip);
                    return (
                      <button key={chip} onClick={() => toggleChip(filter.id, chip)}
                        className={`inline-flex items-center gap-1.5 font-inter text-[11.5px] px-3 py-1 rounded-full border transition-all ${active ? "bg-fr-green-light border-fr-green/40 text-text-green font-semibold" : "bg-zinc-50 border-zinc-200 text-zinc-600 hover:border-zinc-300"}`}>
                        {active && <Check size={9} className="text-text-green" />}{chip}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-100 bg-zinc-50/60 shrink-0">
            <button onClick={clearScope} className="font-inter text-[12px] text-zinc-400 hover:text-zinc-700 transition-colors">Clear all</button>
            <button onClick={applyScope} className="inline-flex items-center gap-1.5 bg-fr-green text-white font-inter text-[12.5px] font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity shadow-sm">
              <Check size={12} /> Apply Scope
            </button>
          </div>
        </div>
      </div>

      {/* ── Input tray ── */}
      <div className="shrink-0 bg-zinc-100/80 px-3 py-3">
        <div className="rounded-2xl border border-zinc-200 bg-white shadow-[0_1px_6px_rgba(0,0,0,0.07)] px-4 pt-3 pb-3">

          {/* Selection context chip */}
          {showCtx && selection && (
            <div className="flex items-center gap-2 mb-2.5 pb-2.5 border-b border-zinc-100">
              <div className="flex-1 flex items-center gap-1.5 bg-fr-green-light border border-fr-green/25 rounded-lg px-2.5 py-1.5 min-w-0">
                <Grid3x3 size={11} className="text-text-green shrink-0" />
                <span className="font-inter text-[11px] font-medium text-text-green truncate">{ctxLabel}</span>
              </div>
              <button
                onClick={() => setDismissedRef(selection.ref)}
                className="w-5 h-5 rounded-md flex items-center justify-center text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 transition-colors shrink-0"
              >
                <X size={11} />
              </button>
            </div>
          )}

          <textarea rows={2} value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            placeholder="Ask Fina anything…"
            className="w-full bg-transparent font-inter text-[13px] text-text-primary placeholder:text-zinc-400 focus:outline-none resize-none leading-relaxed" />
          <div className="flex items-center justify-between mt-2 pt-2.5 border-t border-zinc-100">
            <div className="flex items-center gap-1">
              <div className="relative" ref={actionsRef}>
                <button onClick={() => setShowActionsMenu(v => !v)} className="w-7 h-7 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 transition-colors">
                  <Paperclip size={14} />
                </button>
                {showActionsMenu && (
                  <div className="absolute bottom-full left-0 mb-2 w-52 bg-white border border-zinc-200 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.1)] z-50 overflow-hidden">
                    {actionItems.map(({ icon: Icon, label, desc }) => (
                      <button key={label} onClick={() => setShowActionsMenu(false)} className="w-full flex items-start gap-3 px-3 py-2.5 hover:bg-zinc-50 transition-colors text-left">
                        <Icon size={13} className="text-zinc-400 mt-0.5 shrink-0" />
                        <div><p className="font-inter text-[12.5px] font-medium text-text-primary">{label}</p><p className="font-inter text-[11px] text-zinc-400">{desc}</p></div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="w-px h-4 bg-zinc-200 mx-0.5" />
              <button onClick={openScope} className={`inline-flex items-center gap-1.5 font-inter text-[11.5px] rounded-lg px-2.5 py-1.5 transition-all ${appliedCount > 0 ? "bg-fr-green-light border border-fr-green/30 text-text-green font-medium" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700"}`}>
                <Target size={12} />Research Scope
                {appliedCount > 0 && <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-fr-green text-white font-inter text-[9px] font-bold">{appliedCount}</span>}
                <ChevronDown size={10} className={`transition-transform ${showScopeSheet ? "rotate-180" : ""}`} />
              </button>
            </div>
            <div className="flex items-center gap-1.5">
              <button className="inline-flex items-center gap-1 font-inter text-[11.5px] font-medium text-zinc-500 bg-zinc-100 hover:bg-zinc-200 rounded-lg px-2.5 py-1.5 transition-colors">
                <Brain size={11} className="text-zinc-400" />Expert<ChevronDown size={9} className="text-zinc-400" />
              </button>
              <button className="w-7 h-7 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-zinc-100 transition-colors"><Mic size={13} /></button>
              <button onClick={handleSend} className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all shadow-sm ${input.trim() ? "bg-fr-green text-white hover:opacity-90" : "bg-zinc-200 text-zinc-400 cursor-default"}`}>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
