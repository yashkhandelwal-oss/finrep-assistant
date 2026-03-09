interface Props {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = ["Fina", "Actions", "Context"];

export default function TabBar({ activeTab, onTabChange }: Props) {
  return (
    <div className="h-9 bg-bg-surface border-b border-border flex items-end px-2 gap-0">
      {tabs.map(tab => (
        <button
          key={tab}
          className={`px-4 py-2 font-inter text-[12.5px] font-medium transition-colors ${
            activeTab === tab
              ? "text-text-green border-b-2 border-fr-green"
              : "text-text-secondary border-b-2 border-transparent hover:text-text-primary"
          }`}
          onClick={() => onTabChange(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
