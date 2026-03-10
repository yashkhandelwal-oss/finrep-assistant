import { useState, useEffect, useRef } from "react";
import type { SelectionInfo } from "@/types/selection";

interface CellData {
  value: string;
  isHeader?: boolean;
  isInjected?: boolean;
  varianceFlag?: "red" | "amber" | null;
  secScrutiny?: boolean;
  checklistMapped?: boolean;
}

const COLS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];

const sheetData: Record<string, CellData> = {
  // Headers
  "A1": { value: "", isHeader: true },
  "B1": { value: "FY2024", isHeader: true },
  "C1": { value: "FY2023", isHeader: true },
  "D1": { value: "FY2022", isHeader: true },
  "E1": { value: "Δ YoY", isHeader: true },
  "F1": { value: "% Change", isHeader: true },
  "G1": { value: "MSFT", isHeader: true },
  "H1": { value: "ORCL", isHeader: true },
  "I1": { value: "SAP", isHeader: true },
  "J1": { value: "GOOGL", isHeader: true },
  "K1": { value: "AMZN", isHeader: true },
  "L1": { value: "META", isHeader: true },
  // Income Statement
  "A2": { value: "Revenue" },
  "B2": { value: "56,420" },
  "C2": { value: "51,300" },
  "D2": { value: "46,200" },
  "E2": { value: "5,120" },
  "F2": { value: "10.0%" },
  "A3": { value: "COGS" },
  "B3": { value: "22,168" },
  "C3": { value: "19,800" },
  "D3": { value: "17,900" },
  "E3": { value: "2,368" },
  "F3": { value: "12.0%", varianceFlag: "amber" },
  "A4": { value: "Gross Profit" },
  "B4": { value: "34,252" },
  "C4": { value: "31,500" },
  "D4": { value: "28,300" },
  "E4": { value: "2,752" },
  "F4": { value: "8.7%" },
  "A5": { value: "SG&A" },
  "B5": { value: "12,840" },
  "C5": { value: "11,600" },
  "D5": { value: "10,400" },
  "E5": { value: "1,240" },
  "F5": { value: "10.7%" },
  "A6": { value: "R&D" },
  "B6": { value: "8,920" },
  "C6": { value: "7,150" },
  "D6": { value: "5,800" },
  "E6": { value: "1,770" },
  "F6": { value: "24.8%", varianceFlag: "red", secScrutiny: true },
  "A7": { value: "EBIT" },
  "B7": { value: "12,492" },
  "C7": { value: "12,750" },
  "D7": { value: "12,100" },
  "E7": { value: "-258" },
  "F7": { value: "-2.0%", varianceFlag: "amber" },
  "A8": { value: "Net Income" },
  "B8": { value: "9,840" },
  "C8": { value: "9,200" },
  "D8": { value: "8,500" },
  "E8": { value: "640" },
  "F8": { value: "7.0%" },
  "A9": { value: "EPS (Diluted)" },
  "B9": { value: "4.12" },
  "C9": { value: "3.85" },
  "D9": { value: "3.54" },
  "E9": { value: "0.27" },
  "F9": { value: "7.0%" },
  // Balance Sheet
  "A10": { value: "" },
  "A11": { value: "Goodwill" },
  "B11": { value: "3,420", checklistMapped: true },
  "C11": { value: "3,420" },
  "D11": { value: "3,100" },
  "E11": { value: "—" },
  "F11": { value: "0.0%" },
  "A12": { value: "Intangibles" },
  "B12": { value: "6,810" },
  "C12": { value: "8,020" },
  "D12": { value: "9,200" },
  "E12": { value: "-1,210" },
  "F12": { value: "-15.1%", varianceFlag: "amber" },
  "A13": { value: "Total Assets" },
  "B13": { value: "89,450" },
  "C13": { value: "82,100" },
  "D13": { value: "75,400" },
  "E13": { value: "7,350" },
  "F13": { value: "9.0%" },
  "A14": { value: "Total Liabilities" },
  "B14": { value: "52,300" },
  "C14": { value: "48,700" },
  "D14": { value: "44,100" },
  "E14": { value: "3,600" },
  "F14": { value: "7.4%" },
  "A15": { value: "Leases (ROU)" },
  "B15": { value: "4,230" },
  "C15": { value: "3,900" },
  "D15": { value: "3,600" },
  "E15": { value: "330" },
  "F15": { value: "8.5%", checklistMapped: true },
  "A16": { value: "Stock Comp" },
  "B16": { value: "2,150" },
  "C16": { value: "1,820" },
  "D16": { value: "1,540" },
  "E16": { value: "330" },
  "F16": { value: "18.1%" },
  "A17": { value: "Deferred Tax" },
  "B17": { value: "1,840" },
  "C17": { value: "1,650" },
  "D17": { value: "1,420" },
  "E17": { value: "190" },
  "F17": { value: "11.5%" },
  // Cash Flow
  "A18": { value: "" },
  "A19": { value: "Operating CF" },
  "B19": { value: "14,620" },
  "C19": { value: "13,100" },
  "D19": { value: "11,800" },
  "E19": { value: "1,520" },
  "F19": { value: "11.6%" },
  "A20": { value: "Capex" },
  "B20": { value: "-3,480" },
  "C20": { value: "-3,100" },
  "D20": { value: "-2,750" },
  "E20": { value: "-380" },
  "F20": { value: "12.3%", varianceFlag: "amber" },
  "A21": { value: "Free Cash Flow" },
  "B21": { value: "11,140" },
  "C21": { value: "10,000" },
  "D21": { value: "9,050" },
  "E21": { value: "1,140" },
  "F21": { value: "11.4%" },
  "A22": { value: "Dividends" },
  "B22": { value: "-1,200" },
  "C22": { value: "-1,100" },
  "D22": { value: "-980" },
  "E22": { value: "-100" },
  "F22": { value: "9.1%" },
  "A23": { value: "Share Buybacks" },
  "B23": { value: "-2,500" },
  "C23": { value: "-2,000" },
  "D23": { value: "-1,500" },
  "E23": { value: "-500" },
  "F23": { value: "25.0%", varianceFlag: "red", secScrutiny: true },
  // Ratios
  "A24": { value: "" },
  "A25": { value: "Gross Margin" },
  "B25": { value: "60.7%" },
  "C25": { value: "61.4%" },
  "D25": { value: "61.3%" },
  "E25": { value: "-0.7pp" },
  "F25": { value: "" },
  "A26": { value: "EBIT Margin" },
  "B26": { value: "22.1%" },
  "C26": { value: "24.9%" },
  "D26": { value: "26.2%" },
  "E26": { value: "-2.8pp" },
  "F26": { value: "", varianceFlag: "red" },
  "A27": { value: "Net Margin" },
  "B27": { value: "17.4%" },
  "C27": { value: "17.9%" },
  "D27": { value: "18.4%" },
  "E27": { value: "-0.5pp" },
  "F27": { value: "" },
  "A28": { value: "ROE" },
  "B28": { value: "26.8%" },
  "C28": { value: "25.1%" },
  "D28": { value: "23.6%" },
  "E28": { value: "1.7pp" },
  "F28": { value: "" },
  "A29": { value: "Debt / EBITDA" },
  "B29": { value: "1.8x" },
  "C29": { value: "2.0x" },
  "D29": { value: "2.3x" },
  "E29": { value: "-0.2x" },
  "F29": { value: "", checklistMapped: true },
  "A30": { value: "P/E Ratio" },
  "B30": { value: "24.5x" },
  "C30": { value: "21.8x" },
  "D30": { value: "19.2x" },
  "E30": { value: "2.7x" },
  "F30": { value: "" },
  // Injected peer data
  "G2": { value: "211,900", isInjected: true },
  "H2": { value: "52,400", isInjected: true },
  "I2": { value: "34,200", isInjected: true },
  "J2": { value: "307,400", isInjected: true },
  "K2": { value: "574,800", isInjected: true },
  "L2": { value: "134,900", isInjected: true },
  "G8": { value: "88,200", isInjected: true },
  "H8": { value: "11,400", isInjected: true },
  "I8": { value: "3,620", isInjected: true },
  "J8": { value: "73,800", isInjected: true },
  "K8": { value: "30,400", isInjected: true },
  "L8": { value: "39,100", isInjected: true },
  "G11": { value: "68,400", isInjected: true },
  "H11": { value: "44,200", isInjected: true },
  "I11": { value: "12,350", isInjected: true },
  "J11": { value: "22,800", isInjected: true },
  "K11": { value: "18,900", isInjected: true },
  "L11": { value: "9,740", isInjected: true },
  "G12": { value: "21,100", isInjected: true },
  "H12": { value: "8,900", isInjected: true },
  "I12": { value: "15,600", isInjected: true },
  "J12": { value: "14,200", isInjected: true },
  "K12": { value: "7,500", isInjected: true },
  "L12": { value: "6,200", isInjected: true },
  "G25": { value: "69.8%", isInjected: true },
  "H25": { value: "78.2%", isInjected: true },
  "I25": { value: "72.1%", isInjected: true },
  "J25": { value: "57.2%", isInjected: true },
  "K25": { value: "46.5%", isInjected: true },
  "L25": { value: "81.0%", isInjected: true },
};

const ROWS = 30;

// ─── Selection helpers ────────────────────────────────────────────────────────
const parseCell = (key: string) => ({
  col: key.match(/^[A-Z]+/)?.[0] ?? "A",
  row: parseInt(key.match(/\d+$/)?.[0] ?? "1"),
});

const inRange = (cellKey: string, anchor: string, active: string): boolean => {
  const { col: ac, row: ar } = parseCell(anchor);
  const { col: zc, row: zr } = parseCell(active);
  const { col: cc, row: cr } = parseCell(cellKey);
  const minColIdx = Math.min(COLS.indexOf(ac), COLS.indexOf(zc));
  const maxColIdx = Math.max(COLS.indexOf(ac), COLS.indexOf(zc));
  const minRow = Math.min(ar, zr);
  const maxRow = Math.max(ar, zr);
  return COLS.indexOf(cc) >= minColIdx && COLS.indexOf(cc) <= maxColIdx && cr >= minRow && cr <= maxRow;
};

const buildSelection = (anchor: string, active: string): SelectionInfo => {
  const { col: ac, row: ar } = parseCell(anchor);
  const { col: zc, row: zr } = parseCell(active);
  const minColIdx = Math.min(COLS.indexOf(ac), COLS.indexOf(zc));
  const maxColIdx = Math.max(COLS.indexOf(ac), COLS.indexOf(zc));
  const minRow = Math.min(ar, zr);
  const maxRow = Math.max(ar, zr);
  const minCol = COLS[minColIdx];
  const maxCol = COLS[maxColIdx];
  const rowCount = maxRow - minRow + 1;
  const colCount = maxColIdx - minColIdx + 1;

  const isSingle = anchor === active;
  const ref = isSingle ? anchor : `${minCol}${minRow}:${maxCol}${maxRow}`;

  let label: string;
  if (isSingle) {
    const rowLabel = sheetData[`A${ar}`]?.value;
    const colLabel = sheetData[`${ac}1`]?.value;
    label = [rowLabel, colLabel].filter(Boolean).join(" · ") || anchor;
  } else {
    const startRowLabel = sheetData[`A${minRow}`]?.value || `Row ${minRow}`;
    const endRowLabel   = sheetData[`A${maxRow}`]?.value || `Row ${maxRow}`;
    const startColLabel = sheetData[`${minCol}1`]?.value || minCol;
    const endColLabel   = sheetData[`${maxCol}1`]?.value || maxCol;
    if (rowCount === 1) {
      label = `${startRowLabel} · ${startColLabel} → ${endColLabel}`;
    } else if (colCount === 1) {
      label = `${startColLabel} · ${startRowLabel} → ${endRowLabel}`;
    } else {
      label = `${startRowLabel} → ${endRowLabel}`;
    }
  }

  return { ref, label, rowCount, colCount };
};

// ─── Props ────────────────────────────────────────────────────────────────────
interface ExcelSheetProps {
  selectedCell: string;
  onCellSelect: (cell: string) => void;
  onContextMenu: (e: React.MouseEvent, cell: string) => void;
  onSelectionChange: (sel: SelectionInfo | null) => void;
}

export default function ExcelSheet({ selectedCell, onCellSelect, onContextMenu, onSelectionChange }: ExcelSheetProps) {
  const [anchorCell, setAnchorCell] = useState("B7");
  const isDragging = useRef(false);

  // Stop dragging on mouseup anywhere
  useEffect(() => {
    const stop = () => { isDragging.current = false; };
    window.addEventListener("mouseup", stop);
    return () => window.removeEventListener("mouseup", stop);
  }, []);

  const startSelection = (cellKey: string) => {
    isDragging.current = true;
    setAnchorCell(cellKey);
    onCellSelect(cellKey);
    onSelectionChange(buildSelection(cellKey, cellKey));
  };

  const extendSelection = (cellKey: string) => {
    onCellSelect(cellKey);
    onSelectionChange(buildSelection(anchorCell, cellKey));
  };

  const handleCellMouseDown = (e: React.MouseEvent, cellKey: string) => {
    e.preventDefault();
    if (e.shiftKey) {
      extendSelection(cellKey);
    } else {
      startSelection(cellKey);
    }
  };

  const handleCellMouseEnter = (cellKey: string) => {
    if (!isDragging.current) return;
    extendSelection(cellKey);
  };

  // Select entire row on row-number click
  const handleRowClick = (rowNum: number) => {
    const anchor = `A${rowNum}`;
    const active = `L${rowNum}`;
    setAnchorCell(anchor);
    onCellSelect(active);
    onSelectionChange(buildSelection(anchor, active));
  };

  // Select entire column on column header click
  const handleColClick = (col: string) => {
    const anchor = `${col}1`;
    const active = `${col}${ROWS}`;
    setAnchorCell(anchor);
    onCellSelect(active);
    onSelectionChange(buildSelection(anchor, active));
  };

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
      <div className="flex-1 overflow-auto select-none">
        <table className="border-collapse w-full" style={{ minWidth: 960 }}>
          <thead>
            <tr>
              <th className="w-10 min-w-[40px] bg-excel-header border border-excel-border font-inter text-[10px] text-text-disabled font-medium" />
              {COLS.map(col => (
                <th
                  key={col}
                  onClick={() => handleColClick(col)}
                  className="min-w-[80px] h-6 bg-excel-header border border-excel-border font-inter text-[11px] text-text-secondary font-medium text-center cursor-pointer hover:bg-blue-50 hover:text-[#3B82F6] transition-colors"
                >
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
                  <td
                    onClick={() => handleRowClick(rowNum)}
                    className="bg-excel-header border border-excel-border font-inter text-[10px] text-text-disabled text-center w-10 cursor-pointer hover:bg-blue-50 hover:text-[#3B82F6] transition-colors"
                  >
                    {rowNum}
                  </td>
                  {COLS.map(col => {
                    const cellKey = `${col}${rowNum}`;
                    const cell = sheetData[cellKey];
                    const isActive = cellKey === selectedCell;
                    const isInRange = inRange(cellKey, anchorCell, selectedCell);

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

                    // Range highlight (non-active cells in selection)
                    const rangeHighlight = isInRange && !isActive && anchorCell !== selectedCell;

                    return (
                      <td
                        key={cellKey}
                        className={`relative h-6 border border-excel-border px-2 cursor-cell ${bgClass} ${
                          isActive
                            ? "ring-2 ring-[#3B82F6] ring-inset z-10"
                            : rangeHighlight
                            ? "bg-blue-50/60 ring-1 ring-[#3B82F6]/30 ring-inset"
                            : ""
                        }`}
                        style={extraStyle}
                        onMouseDown={(e) => handleCellMouseDown(e, cellKey)}
                        onMouseEnter={() => handleCellMouseEnter(cellKey)}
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
        <div className="px-3 py-1 font-inter text-[11px] text-text-disabled">Notes</div>
        <div className="px-3 py-1 font-inter text-[11px] text-text-disabled">MD&A</div>
      </div>
    </div>
  );
}
