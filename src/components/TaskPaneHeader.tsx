interface Props {
  selectedCell: string;
}

export default function TaskPaneHeader({ selectedCell }: Props) {
  return (
    <div className="h-10 flex items-center justify-between px-3 border-b border-border bg-background">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded bg-fr-green flex items-center justify-center">
          <span className="font-inter text-[11px] font-bold text-primary-foreground">F</span>
        </div>
        <div className="flex flex-col leading-none">
          <span className="font-lora text-[15px] text-text-primary font-medium">Finrep</span>
          <span className="font-inter text-[10px] text-text-disabled">for Excel</span>
        </div>
      </div>
      <div className="px-2 py-0.5 rounded-md bg-fr-green-light border border-fr-green/25 font-inter text-[11px] font-semibold text-text-green">
        {selectedCell}
      </div>
    </div>
  );
}
