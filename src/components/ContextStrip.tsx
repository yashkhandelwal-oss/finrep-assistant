interface Props {
  selectedCell: string;
}

const cellInfo: Record<string, { label: string; value: string; filing: string }> = {
  "B7": { label: "Goodwill", value: "$3,420", filing: "10-K" },
  "B2": { label: "Revenue", value: "$56,420", filing: "10-K" },
  "B3": { label: "COGS", value: "$22,168", filing: "10-K" },
  "B4": { label: "Gross Profit", value: "$34,252", filing: "10-K" },
  "B5": { label: "SG&A", value: "$12,840", filing: "10-K" },
  "B6": { label: "R&D", value: "$8,920", filing: "10-K" },
  "B8": { label: "Intangibles", value: "$6,810", filing: "10-K" },
  "B9": { label: "Total Assets", value: "$89,450", filing: "10-K" },
  "B10": { label: "Leases (ROU)", value: "$4,230", filing: "10-K" },
  "B11": { label: "Stock Comp", value: "$2,150", filing: "10-K" },
  "E6": { label: "R&D Δ", value: "24.8%", filing: "10-K" },
  "E8": { label: "Intangibles Δ", value: "-15.1%", filing: "10-K" },
};

export default function ContextStrip({ selectedCell }: Props) {
  const info = cellInfo[selectedCell] || { label: "Cell", value: "—", filing: "—" };

  return (
    <div className="h-[38px] bg-bg-surface border-b border-border flex items-center px-3 gap-2 overflow-hidden">
      <span className="text-text-green text-[13px]">📍</span>
      <span className="font-lora text-[13px] font-semibold text-text-green">{selectedCell}</span>
      <span className="text-text-disabled text-[10px]">·</span>
      <span className="font-inter text-[12px] text-text-secondary truncate">{info.label}</span>
      <span className="text-text-disabled text-[10px]">·</span>
      <span className="font-lora text-[13px] font-semibold text-text-primary">{info.value}</span>
      <span className="text-text-disabled text-[10px]">·</span>
      <span className="font-inter text-[10px] text-text-secondary bg-bg-elevated border border-border rounded px-1.5 py-0.5">{info.filing}</span>
    </div>
  );
}
