import { useState } from "react";
import ExcelSheet from "@/components/ExcelSheet";
import TaskPaneHeader from "@/components/TaskPaneHeader";
import ContextStrip from "@/components/ContextStrip";
import TabBar from "@/components/TabBar";
import PaneFooter from "@/components/PaneFooter";
import FinaTab from "@/components/FinaTab";
import ActionsTab from "@/components/ActionsTab";
import ContextTab from "@/components/ContextTab";
import ContextMenu from "@/components/ContextMenu";

const Index = () => {
  const [selectedCell, setSelectedCell] = useState("B7");
  const [activeTab, setActiveTab] = useState("Fina");
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; cell: string } | null>(null);

  const handleContextMenu = (e: React.MouseEvent, cell: string) => {
    e.preventDefault();
    setSelectedCell(cell);
    setContextMenu({ x: e.clientX, y: e.clientY, cell });
  };

  const handleContextAction = (action: string) => {
    if (action === "fina") setActiveTab("Fina");
    else if (action === "inject" || action === "variance") setActiveTab("Actions");
    else if (action === "comment") setActiveTab("Context");
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background">
      {/* Excel Sheet */}
      <ExcelSheet
        selectedCell={selectedCell}
        onCellSelect={setSelectedCell}
        onContextMenu={handleContextMenu}
      />

      {/* Task Pane */}
      <div className="w-80 min-w-[320px] max-w-[320px] border-l border-border flex flex-col h-full bg-background">
        <TaskPaneHeader selectedCell={selectedCell} />
        <ContextStrip selectedCell={selectedCell} />
        <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
        <div className="flex-1 overflow-hidden flex flex-col">
          {activeTab === "Fina" && <FinaTab />}
          {activeTab === "Actions" && <ActionsTab />}
          {activeTab === "Context" && <ContextTab />}
        </div>
        <PaneFooter />
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          cell={contextMenu.cell}
          onClose={() => setContextMenu(null)}
          onAction={handleContextAction}
        />
      )}
    </div>
  );
};

export default Index;
