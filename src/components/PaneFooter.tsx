export default function PaneFooter() {
  return (
    <div className="h-9 bg-muted/50 border-t border-border flex items-center justify-between px-4">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fr-green opacity-50" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-fr-green" />
        </span>
        <span className="font-inter text-[11px] text-muted-foreground">Connected to Finrep</span>
      </div>
      <button className="inline-flex items-center gap-1 font-inter text-[11px] text-muted-foreground hover:text-text-green transition-colors">
        Open Finrep
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17L17 7M7 7h10v10"/>
        </svg>
      </button>
    </div>
  );
}
