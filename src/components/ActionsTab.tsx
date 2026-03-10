import { useState } from "react";
import {
  ListPlus, Users, TableProperties, TrendingUp, ShieldAlert,
  Landmark, Search, ChevronDown, LayoutGrid, Clock,
} from "lucide-react";

const templates = [
  {
    id: "custom",
    icon: ListPlus,
    title: "Custom Prompts",
    desc: "Create your own analysis queries",
  },
  {
    id: "mda",
    icon: Users,
    title: "MD&A Benchmarking",
    desc: "Summarization of financials, growth factors, guidance & more",
  },
  {
    id: "pay",
    icon: TableProperties,
    title: "Pay vs Performance Benchmarking",
    desc: "Comparative analysis of executive compensation and pay-for-performance versus peers",
  },
  {
    id: "revenue",
    icon: TrendingUp,
    title: "Revenue Benchmarking",
    desc: "Summarization of financials, growth factors, guidance & more",
  },
  {
    id: "risk",
    icon: ShieldAlert,
    title: "Risk Factor Benchmarking",
    desc: "Summarization of financials, growth factors, guidance & more",
  },
  {
    id: "accounting",
    icon: Landmark,
    title: "Significant Accounting Policies Benchmarking",
    desc: "Summarization of financials, growth factors, guidance & more",
  },
];

const sampleReports = [
  {
    id: 1,
    title: "Goodwill Impairment Peer Comparison",
    template: "MD&A Benchmarking",
    date: "2h ago",
    peers: ["MSFT", "ORCL", "SAP"],
  },
  {
    id: 2,
    title: "R&D Expense Disclosure Analysis",
    template: "Risk Factor Benchmarking",
    date: "Yesterday",
    peers: ["GOOGL", "AMZN", "META"],
  },
  {
    id: 3,
    title: "Revenue Recognition Benchmarks",
    template: "Revenue Benchmarking",
    date: "3 days ago",
    peers: ["ADBE", "CRM", "NOW"],
  },
];

const reportTabs = ["All Reports", "Shared Reports", "Created By Me"];

export default function ActionsTab() {
  const [activeTab, setActiveTab] = useState("All Reports");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = sampleReports.filter(r =>
    r.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">

      {/* ── Template section ── */}
      <div className="shrink-0 px-4 pt-4 pb-3 border-b border-zinc-100">

        {/* Section header */}
        <div className="mb-3">
          <p className="font-inter text-[12.5px] font-semibold text-text-primary">
            Select template to create peer grid
          </p>
        </div>

        {/* Horizontally scrollable template cards */}
        <div className="flex gap-2.5 overflow-x-auto pb-1 -mx-1 px-1" style={{ scrollbarWidth: "none" }}>
          {templates.map(({ id, icon: Icon, title, desc }) => (
            <button
              key={id}
              className="shrink-0 w-[160px] flex flex-col items-start gap-2.5 p-3.5 rounded-xl border border-zinc-200 bg-white hover:border-fr-green/40 hover:bg-fr-green-light/20 transition-all text-left shadow-sm group"
            >
              {/* Icon box */}
              <div className="w-10 h-10 rounded-lg border border-zinc-200 bg-zinc-50 flex items-center justify-center group-hover:border-fr-green/30 group-hover:bg-fr-green-light/40 transition-all">
                <Icon size={18} className="text-zinc-400 group-hover:text-text-green transition-colors" />
              </div>
              <div>
                <p className="font-inter text-[12px] font-semibold text-text-primary leading-snug">{title}</p>
                <p className="font-inter text-[10.5px] text-zinc-400 leading-relaxed mt-0.5 line-clamp-2">{desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Reports section ── */}
      <div className="flex flex-col flex-1 overflow-hidden">

        {/* Tabs row */}
        <div className="flex items-center border-b border-zinc-100 shrink-0 px-4">
          {reportTabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative py-3 mr-5 font-inter text-[12.5px] transition-colors ${
                activeTab === tab
                  ? "font-semibold text-text-green"
                  : "text-zinc-400 hover:text-zinc-600"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 inset-x-0 h-[2px] bg-fr-green rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        {/* Search + Sort row */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-zinc-100 shrink-0">
          <div className="flex-1 flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 focus-within:ring-2 focus-within:ring-fr-green/20 transition-all">
            <Search size={12} className="text-zinc-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search"
              className="flex-1 bg-transparent font-inter text-[12px] text-text-primary placeholder:text-zinc-400 focus:outline-none"
            />
          </div>
          <button className="inline-flex items-center gap-1.5 font-inter text-[11.5px] text-zinc-500 border border-zinc-200 rounded-lg px-3 py-1.5 hover:bg-zinc-50 transition-colors whitespace-nowrap">
            Sort by: Latest first <ChevronDown size={11} />
          </button>
        </div>

        {/* Reports list */}
        <div className="flex-1 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-center px-8">
              <div className="w-12 h-12 rounded-xl border border-zinc-200 bg-zinc-50 flex items-center justify-center">
                <LayoutGrid size={20} className="text-zinc-300" />
              </div>
              <div>
                <p className="font-inter text-[13px] font-semibold text-zinc-400">No reports found</p>
                <p className="font-inter text-[11.5px] text-zinc-300 mt-0.5">
                  {searchQuery ? "Try a different search term" : "Use a template above to create your first grid report"}
                </p>
              </div>
            </div>
          ) : (
            <div className="p-4 space-y-2">
              {filtered.map(report => (
                <button
                  key={report.id}
                  className="w-full text-left rounded-xl border border-zinc-200 bg-white hover:bg-zinc-50 px-4 py-3 transition-colors shadow-sm group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg border border-zinc-200 bg-zinc-50 flex items-center justify-center shrink-0 mt-0.5 group-hover:border-fr-green/30 group-hover:bg-fr-green-light/30 transition-all">
                      <LayoutGrid size={14} className="text-zinc-400 group-hover:text-text-green transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-inter text-[12.5px] font-semibold text-text-primary truncate">{report.title}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="font-inter text-[11px] text-zinc-400">{report.template}</span>
                        <span className="text-zinc-200">·</span>
                        <span className="inline-flex items-center gap-1 font-inter text-[11px] text-zinc-400">
                          <Clock size={9} />{report.date}
                        </span>
                      </div>
                      <div className="flex gap-1 mt-1.5">
                        {report.peers.map(p => (
                          <span
                            key={p}
                            className="inline-flex font-inter text-[10px] font-semibold bg-fr-green-light border border-fr-green/20 text-text-green px-1.5 py-0.5 rounded-md"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
