import { useState, useRef, useEffect } from "react";
import { User, Building2, Users, CreditCard, BookOpen, LogOut, ChevronDown, SquarePen, Clock } from "lucide-react";

interface Props {
  onNewChat: () => void;
  onHistoryOpen: () => void;
}

export default function TaskPaneHeader({ onNewChat, onHistoryOpen }: Props) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const items = [
    { icon: User, label: "My Account" },
    { icon: Building2, label: "Organization" },
    { icon: Users, label: "Team Members" },
    { icon: CreditCard, label: "Billing" },
    { icon: BookOpen, label: "Learn More" },
  ];

  return (
    <div className="h-12 flex items-center justify-between px-4 border-b border-border bg-background shadow-sm">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-6 h-6 rounded-md bg-fr-green flex items-center justify-center shadow-sm">
          <span className="font-inter text-[11px] font-bold text-white">F</span>
        </div>
        <span className="font-lora text-[16px] text-text-primary font-semibold tracking-tight">Finrep</span>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-1">
        {/* History */}
        <button
          onClick={onHistoryOpen}
          title="Chat history"
          className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-text-primary transition-colors"
        >
          <Clock size={15} />
        </button>

        {/* New Chat */}
        <button
          onClick={onNewChat}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-fr-green text-white font-inter text-[12px] font-medium hover:opacity-90 transition-opacity shadow-sm"
        >
          <SquarePen size={13} />
          New chat
        </button>

        {/* Account Menu */}
        <div className="relative ml-1" ref={menuRef}>
          <button
            onClick={() => setOpen(v => !v)}
            className="flex items-center gap-1 px-1 py-1 rounded-lg hover:bg-muted transition-colors"
          >
            <div className="w-6 h-6 rounded-full bg-fr-green flex items-center justify-center">
              <span className="font-inter text-[10px] font-bold text-white">Y</span>
            </div>
            <ChevronDown size={11} className={`text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
          </button>

          {open && (
            <div className="absolute right-0 top-10 w-52 bg-background border border-border rounded-xl shadow-lg z-50 overflow-hidden">
              <div className="px-3 py-3 border-b border-border bg-muted/50">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-fr-green flex items-center justify-center shrink-0">
                    <span className="font-inter text-[12px] font-bold text-white">Y</span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-inter text-[12.5px] font-semibold text-text-primary truncate">Yash Khandelwal</p>
                    <p className="font-inter text-[11px] text-muted-foreground truncate">yash@finrep.io</p>
                  </div>
                </div>
              </div>
              <div className="py-1">
                {items.map(({ icon: Icon, label }) => (
                  <button
                    key={label}
                    className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-muted transition-colors text-left group"
                    onClick={() => setOpen(false)}
                  >
                    <Icon size={13} className="text-muted-foreground group-hover:text-text-secondary shrink-0 transition-colors" />
                    <span className="font-inter text-[12.5px] text-text-secondary group-hover:text-text-primary transition-colors">{label}</span>
                  </button>
                ))}
              </div>
              <div className="border-t border-border py-1">
                <button
                  className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-red-50 transition-colors text-left"
                  onClick={() => setOpen(false)}
                >
                  <LogOut size={13} className="text-red-400 shrink-0" />
                  <span className="font-inter text-[12.5px] text-red-500">Sign out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
