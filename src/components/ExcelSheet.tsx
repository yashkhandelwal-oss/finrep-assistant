import { useState } from "react";

interface CellData {
  value: string;
  isHeader?: boolean;
  isInjected?: boolean;
  varianceFlag?: "red" | "amber" | null;
  secScrutiny?: boolean;
  checklistMapped?: boolean;
  isSelected?: boolean;
}

const COLS = ["A", "B", "C", "D", "E", "F", "G", "H"];

const sheetData: Record<string, CellData> = {
  "A1": { value: "", isHeader: true },
  "B1": { value: "FY2024", isHeader: true },
  "C1": { value: "FY2023", isHeader: true },
  "D1": { value: "Δ YoY", isHeader: true },
  "E1": { value: "% Change", isHeader: true },
  "F1": { value: "MSFT", isHeader: true },
  "G1": { value: "ORCL", isHeader: true },
  "H1": { value: "SAP", isHeader: true },
  "A2": { value: "Revenue" },
  "B2": { value: "56,420" },
  "C2": { value: "51,300" },
  "D2": { value: "5,120" },
  "E2": { value: "10.0%" },
  "A3": { value: "COGS" },
  "B3": { value: "22,168" },
  "C3": { value: "19,800" },
  "D3": { value: "2,368" },
  "E3": { value: "12.0%", varianceFlag: "amber" },
  "A4": { value: "Gross Profit" },
  "B4": { value: "34,252" },
  "C4": { value: "31,500" },
  "D4": { value: "2,752" },
  "E4": { value: "8.7%" },
  "A5": { value: "SG&A" },
  "B5": { value: "12,840" },
  "C5": { value: "11,600" },
  "D5": { value: "1,240" },
  "E5": { value: "10.7%" },
  "A6": { value: "R&D" },
  "B6": { value: "8,920" },
  "C6": { value: "7,150" },
  "D6": { value: "1,770" },
  "E6": { value: "24.8%", varianceFlag: "red", secScrutiny: true },
  "A7": { value: "Goodwill" },
  "B7": { value: "3,420", checklistMapped: true },
  "C7": { value: "3,420" },
  "D7": { value: "—" },
  "E7": { value: "0.0%" },
  "A8": { value: "Intangibles" },
  "B8": { value: "6,810" },
  "C8": { value: "8,020" },
  "D8": { value: "-1,210" },
  "E8": { value: "-15.1%", varianceFlag: "amber" },
  "A9": { value: "Total Assets" },
  "B9": { value: "89,450" },
  "C9": { value: "82,100" },
  "D9": { value: "7,350" },
  "E9": { value: "9.0%" },
  "A10": { value: "Leases (ROU)" },
  "B10": { value: "4,230" },
  "C10": { value: "3,900" },
  "D10": { value: "330" },
  "E10": { value: "8.5%", checklistMapped: true },
  "A11": { value: "Stock Comp" },
  "B11": { value: "2,150" },
  "C11": { value: "1,820" },
  "D11": { value: "330" },
  "E11": { value: "18.1%" },
  // Injected peer data
  "F7": { value: "68,400", isInjected: true },
  "G7": { value: "44,200", isInjected: true },
  "H7": { value: "12,350", isInjected: true },
  "F8": { value: "21,100", isInjected: true },
  "G8": { value: "8,900", isInjected: true },
  "H8": { value: "15,600", isInjected: true },
};

const ROWS = 16;

interface ExcelSheetProps {
  selectedCell: string;
  onCellSelect: (cell: string) => void;
  onContextMenu: (e: React.MouseEvent, cell: string) => void;
}

export default function ExcelSheet({ selectedCell, onCellSelect, onContextMenu }: ExcelSheetProps) {
  return (
    <div className="flex-1 flex flex-col h-full bg-background overflow-hidden">
      {/* Ribbon */}
      <div className="h-8 bg-excel-green flex items-center px-3 gap-4">
        <span className="font-inter text-[11px] font-semibold text-primary-foreground">File</span>
        <span className="font-inter text-[11px] font-medium text-primary-foreground/80">Home</span>
        <span className="font-inter text-[11px] font-medium text-primary-foreground/80">Insert</span>
        <span className="font-inter text-[11px] font-medium text-primary-foreground/80">Formulas</span>
        <span className="font-inter text-[11px] font-medium text-primary-foreground/80">Data</span>
        <span className="font-inter text-[11px] font-medium text-primary-foreground/80">Review</span>
        <span className="font-inter text-[11px] font-medium text-primary-foreground/80">Finrep</span>
      </div>

      {/* Formula bar */}
      <div className="h-7 bg-background border-b border-excel-border flex items-center px-1 gap-1">
        <div className="w-14 h-5 border border-excel-border flex items-center justify-center">
          <span className="font-inter text-[11px] text-text-primary font-medium">{selectedCell}</span>
        </div>
        <div className="flex-1 h-5 border border-excel-border px-2 flex items-center">
          <span className="font-inter text-[11px] text-text-secondary">
            {sheetData[selectedCell]?.value || ""}
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-auto">
        <table className="border-collapse w-full" style={{ minWidth: 600 }}>
          <thead>
            <tr>
              <th className="w-10 min-w-[40px] bg-excel-header border border-excel-border font-inter text-[10px] text-text-disabled font-medium" />
              {COLS.map(col => (
                <th key={col} className="min-w-[80px] h-6 bg-excel-header border border-excel-border font-inter text-[11px] text-text-secondary font-medium text-center">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: ROWS }, (_, rowIdx) => {
              const rowNum = rowIdx + 1;
              return (
                <tr key={rowNum}>
                  <td className="bg-excel-header border border-excel-border font-inter text-[10px] text-text-disabled text-center w-10">
                    {rowNum}
                  </td>
                  {COLS.map(col => {
                    const cellKey = `${col}${rowNum}`;
                    const cell = sheetData[cellKey];
                    const isSelected = cellKey === selectedCell;

                    let bgClass = "bg-background";
                    let extraStyle: React.CSSProperties = {};

                    if (cell?.isHeader) bgClass = "bg-excel-header";
                    if (cell?.isInjected) bgClass = "bg-inject-bg";
                    if (cell?.varianceFlag === "red") {
                      bgClass = "bg-fr-red-light";
                      extraStyle.borderStyle = "dashed";
                      extraStyle.borderColor = "hsl(var(--red))";
                    }
                    if (cell?.varianceFlag === "amber") {
                      bgClass = "bg-fr-amber-light";
                      extraStyle.borderStyle = "dashed";
                      extraStyle.borderColor = "hsl(var(--amber))";
                    }
                    if (rowNum > 1 && !cell?.isHeader && col > "A") {
                      // alternating subtle bg for data rows
                    }

                    return (
                      <td
                        key={cellKey}
                        className={`relative h-6 border border-excel-border px-2 cursor-cell ${bgClass} ${
                          isSelected ? "ring-2 ring-[#3B82F6] ring-inset z-10" : ""
                        }`}
                        style={extraStyle}
                        onClick={() => onCellSelect(cellKey)}
                        onContextMenu={(e) => onContextMenu(e, cellKey)}
                      >
                        <span className={`${cell?.isHeader ? "font-inter text-[11px] font-semibold text-text-primary" : "font-lora text-[12px] text-text-primary"} whitespace-nowrap`}>
                          {cell?.value || ""}
                        </span>
                        {cell?.isInjected && (
                          <span className="absolute top-0 right-0.5 font-inter text-[8px] text-text-green font-bold">F</span>
                        )}
                        {cell?.secScrutiny && (
                          <span className="absolute top-0.5 right-0.5 w-[5px] h-[5px] rounded-full bg-fr-blue" />
                        )}
                        {cell?.checklistMapped && (
                          <span className="absolute bottom-0.5 left-0.5 w-[6px] h-[6px] rounded-sm bg-fr-green" />
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Sheet tabs */}
      <div className="h-7 bg-excel-header border-t border-excel-border flex items-center px-2 gap-1">
        <div className="px-3 py-1 bg-background border-t-2 border-t-fr-green rounded-t font-inter text-[11px] text-text-primary">
          Financial Statements
        </div>
        <div className="px-3 py-1 font-inter text-[11px] text-text-disabled">
          Notes
        </div>
        <div className="px-3 py-1 font-inter text-[11px] text-text-disabled">
          MD&A
        </div>
      </div>
    </div>
  );
}
