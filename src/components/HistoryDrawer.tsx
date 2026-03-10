import { useEffect } from "react";
import { X, SquarePen, ChevronRight, Clock } from "lucide-react";

const pastChats = [
  { id: 1, title: "R&D expense disclosure — SEC risk", preview: "24.8% growth flagged vs. peers…", time: "2h ago", cell: "E6" },
  { id: 2, title: "Goodwill impairment peer benchmarking", preview: "MSFT, ORCL, SAP comparison complete", time: "Yesterday", cell: "B11" },
  { id: 3, title: "Lease obligations ASC 842 treatment", preview: "ROU asset recognition guidance…", time: "Yesterday", cell: "B15" },
  { id: 4, title: "Intangibles decline — comment risk", preview: "-15.1% without impairment language…", time: "2 days ago", cell: "F12" },
  { id: 5, title: "Share buyback variance explanation", preview: "25% increase — draft MD&A language", time: "3 days ago", cell: "F23" },
  { id: 6, title: "EPS dilution sensitivity analysis", preview: "ASC 260 framework applied…", time: "4 days ago", cell: "B9" },
  { id: 7, title: "Deferred tax balances review", preview: "Temporary differences flagged…", time: "5 days ago", cell: "B17" },
];

interface Props {
  open: boolean;
  onClose: () => void;
  onNewChat: () => void;
}

export default function HistoryDrawer({ open, onClose, onNewChat }: Props) {
  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/20 z-40 transition-opacity duration-200 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`absolute inset-y-0 right-0 w-full bg-background z-50 flex flex-col shadow-xl transition-transform duration-250 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3.5 border-b border-border">
          <div className="flex items-center gap-2">
            <Clock size={14} className="text-muted-foreground" />
            <h3 className="font-inter text-[13.5px] font-semibold text-text-primary">Chat History</h3>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-muted transition-colors"
          >
            <X size={14} className="text-muted-foreground" />
          </button>
        </div>

        {/* Chat list */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
          {pastChats.map(chat => (
            <button
              key={chat.id}
              onClick={onClose}
              className="w-full text-left rounded-xl border border-border bg-card hover:bg-muted px-4 py-3 transition-colors group"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-flex items-center font-inter text-[10px] font-semibold bg-fr-green-light border border-fr-green/20 text-text-green px-1.5 py-0.5 rounded-md shrink-0">
                      {chat.cell}
                    </span>
                    <span className="font-inter text-[10.5px] text-muted-foreground">{chat.time}</span>
                  </div>
                  <p className="font-inter text-[12.5px] font-medium text-text-primary truncate">{chat.title}</p>
                  <p className="font-inter text-[11.5px] text-muted-foreground truncate mt-0.5">{chat.preview}</p>
                </div>
                <ChevronRight size={14} className="text-muted-foreground mt-1 shrink-0 group-hover:text-text-primary transition-colors" />
              </div>
            </button>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="px-4 py-3 border-t border-border">
          <button
            onClick={() => { onNewChat(); onClose(); }}
            className="w-full inline-flex items-center justify-center gap-2 bg-fr-green text-white font-inter text-[13px] font-semibold py-2.5 rounded-xl hover:opacity-90 transition-opacity shadow-sm"
          >
            <SquarePen size={14} /> Start new chat
          </button>
        </div>
      </div>
    </>
  );
}
