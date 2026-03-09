export default function PaneFooter() {
  return (
    <div className="h-[30px] bg-bg-surface border-t border-border flex items-center justify-between px-3">
      <div className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-fr-green" />
        <span className="font-inter text-[10px] text-text-disabled">Connected to Finrep</span>
      </div>
      <button className="font-inter text-[10px] text-text-secondary hover:text-text-green transition-colors">
        Open Finrep →
      </button>
    </div>
  );
}
