import { useState } from "react";
import ExcelSheet from "@/components/ExcelSheet";
import TaskPaneHeader from "@/components/TaskPaneHeader";
import TabBar from "@/components/TabBar";
import PaneFooter from "@/components/PaneFooter";
import FinaTab from "@/components/FinaTab";
import ActionsTab from "@/components/ActionsTab";
import ContextTab from "@/components/ContextTab";
import ContextMenu from "@/components/ContextMenu";
import HistoryDrawer from "@/components/HistoryDrawer";
import CitationDrawer from "@/components/CitationDrawer";
import type { SelectionInfo } from "@/types/selection";

const Index = () => {
  const [selectedCell, setSelectedCell] = useState("B7");
  const [activeTab, setActiveTab] = useState("Fina");
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; cell: string } | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [chatKey, setChatKey] = useState(0);
  const [openCite, setOpenCite] = useState<string | null>(null);
  const [selection, setSelection] = useState<SelectionInfo | null>(null);

  const handleContextMenu = (e: React.MouseEvent, cell: string) => {
    e.preventDefault();
    setSelectedCell(cell);
    setContextMenu({ x: e.clientX, y: e.clientY, cell });
  };

  const handleContextAction = (action: string) => {
    if (action === "fina") setActiveTab("Fina");
    else if (action === "inject" || action === "variance") setActiveTab("Templates");
    else if (action === "comment") setActiveTab("Context");
  };

  const handleNewChat = () => {
    setChatKey(k => k + 1);
    setActiveTab("Fina");
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background">
      {/* Excel Sheet */}
      <ExcelSheet
        selectedCell={selectedCell}
        onCellSelect={setSelectedCell}
        onContextMenu={handleContextMenu}
        onSelectionChange={setSelection}
      />

      {/* Task Pane */}
      <div className="w-[500px] min-w-[500px] max-w-[500px] border-l border-border flex flex-col h-full bg-background relative">
        <TaskPaneHeader
          onNewChat={handleNewChat}
          onHistoryOpen={() => setShowHistory(true)}
        />
        <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
        <div className="flex-1 overflow-hidden flex flex-col">
          {activeTab === "Fina" && <FinaTab key={chatKey} onCiteOpen={setOpenCite} selection={selection} />}
          {activeTab === "Templates" && <ActionsTab />}
          {activeTab === "Context" && <ContextTab />}
        </div>
        <PaneFooter />

        {/* Citation Drawer — full task pane overlay */}
        <CitationDrawer sourceId={openCite} onClose={() => setOpenCite(null)} />

        {/* History Drawer */}
        <HistoryDrawer
          open={showHistory}
          onClose={() => setShowHistory(false)}
          onNewChat={handleNewChat}
        />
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
