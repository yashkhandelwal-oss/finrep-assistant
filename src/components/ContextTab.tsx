import { useState, useRef } from "react";
import { Search, X, Plus, Upload, FileText, BookOpen, Users, Info, Check } from "lucide-react";

const defaultPeers = [
  { ticker: "MSFT", name: "Microsoft Corp." },
  { ticker: "ORCL", name: "Oracle Corp." },
  { ticker: "SAP", name: "SAP SE" },
  { ticker: "GOOGL", name: "Alphabet Inc." },
];

const tickerSuggestions = [
  { ticker: "ADBE", name: "Adobe Inc." },
  { ticker: "CRM", name: "Salesforce Inc." },
  { ticker: "INTU", name: "Intuit Inc." },
  { ticker: "NOW", name: "ServiceNow Inc." },
  { ticker: "AMZN", name: "Amazon.com Inc." },
  { ticker: "META", name: "Meta Platforms Inc." },
  { ticker: "SNOW", name: "Snowflake Inc." },
  { ticker: "WDAY", name: "Workday Inc." },
];

interface UploadedFile {
  name: string;
  size: string;
  type: "document" | "handbook";
}

export default function ContextTab() {
  const [peers, setPeers] = useState(defaultPeers);
  const [tickerSearch, setTickerSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [addedTicker, setAddedTicker] = useState<string | null>(null);
  const [documents, setDocuments] = useState<UploadedFile[]>([
    { name: "10-K FY2024 Draft.pdf", size: "2.4 MB", type: "document" },
    { name: "MD&A Notes Q4.docx", size: "340 KB", type: "document" },
  ]);
  const [handbooks, setHandbooks] = useState<UploadedFile[]>([
    { name: "Disclosure Checklist ASC 350.pdf", size: "1.1 MB", type: "handbook" },
  ]);

  const docInputRef = useRef<HTMLInputElement>(null);
  const handbookInputRef = useRef<HTMLInputElement>(null);

  const filtered = tickerSuggestions.filter(
    s =>
      !peers.find(p => p.ticker === s.ticker) &&
      (s.ticker.toLowerCase().includes(tickerSearch.toLowerCase()) ||
        s.name.toLowerCase().includes(tickerSearch.toLowerCase()))
  );

  const addPeer = (peer: { ticker: string; name: string }) => {
    setPeers(prev => [...prev, peer]);
    setAddedTicker(peer.ticker);
    setTickerSearch("");
    setShowSuggestions(false);
    setTimeout(() => setAddedTicker(null), 1800);
  };

  const removePeer = (ticker: string) => {
    setPeers(prev => prev.filter(p => p.ticker !== ticker));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: "document" | "handbook") => {
    const file = e.target.files?.[0];
    if (!file) return;
    const size = file.size > 1024 * 1024
      ? `${(file.size / 1024 / 1024).toFixed(1)} MB`
      : `${Math.round(file.size / 1024)} KB`;
    const entry: UploadedFile = { name: file.name, size, type };
    if (type === "document") setDocuments(prev => [...prev, entry]);
    else setHandbooks(prev => [...prev, entry]);
    e.target.value = "";
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">

      {/* Persistent context banner */}
      <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 flex gap-3">
        <Info size={15} className="text-blue-500 mt-0.5 shrink-0" />
        <p className="font-inter text-[12px] text-blue-700 leading-relaxed">
          Everything you add here — peers, documents, and handbooks — will be available as context <span className="font-semibold">across all your Fina chats</span>, automatically.
        </p>
      </div>

      {/* PEERS */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border">
          <Users size={14} className="text-text-green" />
          <span className="font-inter text-[13px] font-semibold text-text-primary">Peer Companies</span>
          <span className="ml-auto font-inter text-[11px] text-muted-foreground">{peers.length} added</span>
        </div>

        <div className="px-4 py-3 space-y-3">
          {/* Current peers */}
          <div className="flex flex-wrap gap-2">
            {peers.map(p => (
              <div
                key={p.ticker}
                className={`inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1.5 rounded-full border font-inter text-[12px] font-medium transition-all ${
                  addedTicker === p.ticker
                    ? "bg-fr-green-light border-fr-green/30 text-text-green"
                    : "bg-muted border-border text-text-primary"
                }`}
              >
                {addedTicker === p.ticker && <Check size={11} className="text-text-green" />}
                <span>{p.ticker}</span>
                <span className="text-muted-foreground font-normal hidden sm:inline">· {p.name.split(" ")[0]}</span>
                <button
                  onClick={() => removePeer(p.ticker)}
                  className="ml-0.5 w-4 h-4 rounded-full flex items-center justify-center hover:bg-border transition-colors"
                >
                  <X size={9} className="text-muted-foreground" />
                </button>
              </div>
            ))}
          </div>

          {/* Ticker search */}
          <div className="relative">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 focus-within:ring-2 focus-within:ring-ring transition-all">
              <Search size={13} className="text-muted-foreground shrink-0" />
              <input
                type="text"
                value={tickerSearch}
                onChange={e => { setTickerSearch(e.target.value); setShowSuggestions(true); }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search ticker or company name…"
                className="flex-1 bg-transparent font-inter text-[12.5px] text-text-primary placeholder:text-muted-foreground focus:outline-none"
              />
              {tickerSearch && (
                <button onClick={() => { setTickerSearch(""); setShowSuggestions(false); }}>
                  <X size={12} className="text-muted-foreground" />
                </button>
              )}
            </div>

            {showSuggestions && tickerSearch && filtered.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-background border border-border rounded-xl shadow-lg z-20 overflow-hidden">
                {filtered.slice(0, 5).map(s => (
                  <button
                    key={s.ticker}
                    className="w-full flex items-center justify-between px-3 py-2.5 hover:bg-muted transition-colors text-left"
                    onClick={() => addPeer(s)}
                  >
                    <div>
                      <span className="font-inter text-[12.5px] font-semibold text-text-primary">{s.ticker}</span>
                      <span className="font-inter text-[12px] text-muted-foreground ml-2">{s.name}</span>
                    </div>
                    <Plus size={13} className="text-text-green shrink-0" />
                  </button>
                ))}
              </div>
            )}

            {showSuggestions && tickerSearch && filtered.length === 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-background border border-border rounded-xl shadow-lg z-20 px-3 py-3">
                <p className="font-inter text-[12px] text-muted-foreground text-center">No matches for "{tickerSearch}"</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* DOCUMENTS */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border">
          <FileText size={14} className="text-text-green" />
          <span className="font-inter text-[13px] font-semibold text-text-primary">Documents</span>
          <span className="ml-auto font-inter text-[11px] text-muted-foreground">{documents.length} uploaded</span>
        </div>

        <div className="px-4 py-3 space-y-2">
          <p className="font-inter text-[11.5px] text-muted-foreground">
            10-Ks, 10-Qs, earnings releases, MD&A drafts — Fina will reference these in context.
          </p>

          {documents.map((doc, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg border border-border bg-muted/50 px-3 py-2.5">
              <FileText size={14} className="text-text-green shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-inter text-[12.5px] text-text-primary font-medium truncate">{doc.name}</p>
                <p className="font-inter text-[10.5px] text-muted-foreground">{doc.size}</p>
              </div>
              <button
                onClick={() => setDocuments(prev => prev.filter((_, idx) => idx !== i))}
                className="w-6 h-6 rounded-md flex items-center justify-center hover:bg-border transition-colors"
              >
                <X size={11} className="text-muted-foreground" />
              </button>
            </div>
          ))}

          <input
            ref={docInputRef}
            type="file"
            accept=".pdf,.docx,.xlsx,.txt"
            className="hidden"
            onChange={e => handleFileUpload(e, "document")}
          />
          <button
            onClick={() => docInputRef.current?.click()}
            className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-border rounded-lg py-3 font-inter text-[12.5px] text-muted-foreground hover:border-fr-green/40 hover:text-text-green hover:bg-fr-green-light/30 transition-all"
          >
            <Upload size={13} /> Upload document
          </button>
        </div>
      </div>

      {/* HANDBOOKS */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border">
          <BookOpen size={14} className="text-text-green" />
          <span className="font-inter text-[13px] font-semibold text-text-primary">Handbooks & Checklists</span>
          <span className="ml-auto font-inter text-[11px] text-muted-foreground">{handbooks.length} uploaded</span>
        </div>

        <div className="px-4 py-3 space-y-2">
          <p className="font-inter text-[11.5px] text-muted-foreground">
            Internal style guides, disclosure checklists, ASC references — Fina will follow your firm's standards.
          </p>

          {handbooks.map((hb, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg border border-border bg-muted/50 px-3 py-2.5">
              <BookOpen size={14} className="text-text-green shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-inter text-[12.5px] text-text-primary font-medium truncate">{hb.name}</p>
                <p className="font-inter text-[10.5px] text-muted-foreground">{hb.size}</p>
              </div>
              <button
                onClick={() => setHandbooks(prev => prev.filter((_, idx) => idx !== i))}
                className="w-6 h-6 rounded-md flex items-center justify-center hover:bg-border transition-colors"
              >
                <X size={11} className="text-muted-foreground" />
              </button>
            </div>
          ))}

          <input
            ref={handbookInputRef}
            type="file"
            accept=".pdf,.docx,.xlsx,.txt"
            className="hidden"
            onChange={e => handleFileUpload(e, "handbook")}
          />
          <button
            onClick={() => handbookInputRef.current?.click()}
            className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-border rounded-lg py-3 font-inter text-[12.5px] text-muted-foreground hover:border-fr-green/40 hover:text-text-green hover:bg-fr-green-light/30 transition-all"
          >
            <Upload size={13} /> Upload handbook or checklist
          </button>
        </div>
      </div>
    </div>
  );
}
