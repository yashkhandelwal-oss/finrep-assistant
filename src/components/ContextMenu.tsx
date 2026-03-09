interface Props {
  x: number;
  y: number;
  cell: string;
  onClose: () => void;
  onAction: (action: string) => void;
}

const items = [
  { label: "Ask Fina about this cell", action: "fina" },
  { label: "Inject peer data here", action: "inject" },
  { label: "Run variance scan here", action: "variance" },
  { label: "Check comment letter risk", action: "comment" },
];

export default function ContextMenu({ x, y, onClose, onAction }: Props) {
  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div
        className="fixed z-50 bg-background border border-border rounded-md py-1 shadow-sm min-w-[200px]"
        style={{ left: x, top: y }}
      >
        {/* Standard Excel items */}
        <div className="px-3 py-1.5 font-inter text-[12px] text-text-secondary hover:bg-bg-elevated cursor-pointer">Cut</div>
        <div className="px-3 py-1.5 font-inter text-[12px] text-text-secondary hover:bg-bg-elevated cursor-pointer">Copy</div>
        <div className="px-3 py-1.5 font-inter text-[12px] text-text-secondary hover:bg-bg-elevated cursor-pointer">Paste</div>
        <div className="h-px bg-border my-1" />
        {/* Finrep items */}
        {items.map(item => (
          <div
            key={item.action}
            className="px-3 py-1.5 font-inter text-[12px] text-text-green hover:bg-fr-green-light cursor-pointer flex items-center gap-2"
            onClick={() => { onAction(item.action); onClose(); }}
          >
            <span className="w-4 h-4 rounded bg-fr-green flex items-center justify-center text-[8px] text-primary-foreground font-bold">F</span>
            {item.label}
          </div>
        ))}
      </div>
    </>
  );
}
