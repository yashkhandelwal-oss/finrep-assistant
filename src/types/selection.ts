export interface SelectionInfo {
  ref: string;      // e.g. "B2:F7" or "B7"
  label: string;    // e.g. "Revenue → EBIT"
  rowCount: number;
  colCount: number;
}
