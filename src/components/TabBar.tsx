interface Props {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = ["Fina", "Templates", "Context"];

export default function TabBar({ activeTab, onTabChange }: Props) {
  return (
    <div className="px-4 py-2.5 border-b border-border bg-background">
      <div className="flex bg-muted rounded-lg p-1 gap-0.5">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`flex-1 py-1.5 rounded-md font-inter text-[12.5px] font-medium transition-all duration-150 ${
              activeTab === tab
                ? "bg-background text-text-green shadow-sm ring-1 ring-border"
                : "text-muted-foreground hover:text-text-primary"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}
