import { useState } from "react";

interface Message {
  role: "user" | "fina";
  content: string;
  sources?: string[];
  isDraft?: boolean;
}

const modes = ["Research", "Draft", "Review"];

const suggestions = [
  "How do peers disclose this?",
  "What ASC guidance applies?",
  "Draft MD&A variance language",
  "Flag comment letter risk",
  "Find Big 4 treatment",
  "How has this changed over 3 periods?",
];

const sampleMessages: Message[] = [
  {
    role: "user",
    content: "How do peers disclose goodwill impairment?",
  },
  {
    role: "fina",
    content:
      "Based on the latest 10-K filings, here are how key peers disclose goodwill impairment testing:\n\nMicrosoft (FY2024): \"The Company performs its annual goodwill impairment test during the fourth quarter using a quantitative assessment comparing the fair value of each reporting unit to its carrying amount, including goodwill.\"\n\nOracle (FY2024): \"We review goodwill for impairment annually and whenever events or changes in circumstances indicate the carrying value may not be recoverable. We first assess qualitative factors to determine whether it is more likely than not that the fair value is less than the carrying amount.\"\n\nSAP (FY2024): \"Goodwill is tested annually for impairment at the operating segment level. The recoverable amount is determined based on value-in-use calculations using discounted cash flow models.\"",
    sources: ["MSFT 10-K 2024", "ORCL 10-K 2024", "SAP 20-F 2024"],
  },
];

export default function FinaTab() {
  const [activeMode, setActiveMode] = useState("Research");
  const [messages, setMessages] = useState<Message[]>(sampleMessages);
  const [input, setInput] = useState("");
  const [expandedSource, setExpandedSource] = useState<string | null>(null);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg: Message = { role: "user", content: input };
    setMessages(prev => [...prev, newMsg]);
    setInput("");

    // Simulate Fina reply
    setTimeout(() => {
      const reply: Message = {
        role: "fina",
        content: activeMode === "Draft"
          ? "Based on the year-over-year analysis, goodwill remained stable at $3,420M, reflecting no impairment indicators identified during our annual assessment. The Company's reporting units continue to demonstrate fair values substantially in excess of their carrying amounts, supported by strong operating performance and favorable market conditions."
          : "The ASC 350-20 framework requires annual impairment testing at the reporting unit level. Key considerations for your current goodwill balance include the qualitative assessment option (Step 0) and the quantitative fair value comparison.",
        sources: activeMode === "Draft" ? ["ASC 350-20-35", "Internal Analysis"] : ["ASC 350-20", "FASB Update 2023"],
        isDraft: activeMode === "Draft",
      };
      setMessages(prev => [...prev, reply]);
    }, 1200);
  };

  const handleChip = (text: string) => {
    setInput(text);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Mode toggle */}
      <div className="px-3 pt-3 pb-2">
        <div className="flex bg-bg-elevated rounded-lg p-0.5 border border-border">
          {modes.map(mode => (
            <button
              key={mode}
              className={`flex-1 py-1.5 font-inter text-[11.5px] font-medium rounded-md transition-colors ${
                activeMode === mode
                  ? "bg-fr-green text-primary-foreground"
                  : "text-text-secondary hover:text-text-primary"
              }`}
              onClick={() => setActiveMode(mode)}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-3">
        {messages.length === 0 ? (
          <div className="mt-4">
            <p className="font-lora text-[14px] text-text-primary leading-relaxed">
              I can see you're looking at Goodwill ($3,420).
              What would you like to know?
            </p>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {suggestions.map(s => (
                <button
                  key={s}
                  className="text-left px-2.5 py-2 bg-bg-elevated border border-border rounded-[20px] font-inter text-[11.5px] text-text-secondary hover:bg-fr-green-light hover:border-fr-green/25 hover:text-text-green transition-all"
                  onClick={() => handleChip(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Greeting */}
            <div className="pt-2">
              <p className="font-lora text-[14px] text-text-primary leading-relaxed">
                I can see you're looking at Goodwill ($3,420). What would you like to know?
              </p>
              <div className="grid grid-cols-2 gap-1.5 mt-3">
                {suggestions.map(s => (
                  <button
                    key={s}
                    className="text-left px-2.5 py-1.5 bg-bg-elevated border border-border rounded-[20px] font-inter text-[11px] text-text-secondary hover:bg-fr-green-light hover:border-fr-green/25 hover:text-text-green transition-all"
                    onClick={() => handleChip(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {messages.map((msg, i) => (
              <div key={i}>
                {msg.role === "user" ? (
                  <div className="flex justify-end">
                    <div className="bg-fr-green text-primary-foreground font-inter text-[12.5px] px-[13px] py-[9px] rounded-xl rounded-br-[3px] max-w-[85%]">
                      {msg.content}
                    </div>
                  </div>
                ) : (
                  <div>
                    {msg.isDraft ? (
                      <div className="bg-fr-green-light border border-fr-green/25 rounded-lg p-3.5 relative">
                        <span className="absolute top-2 right-2 font-inter text-[9px] font-bold bg-fr-amber-light border border-fr-amber-border text-fr-amber px-1.5 py-0.5 rounded">
                          DRAFT
                        </span>
                        <p className="font-lora text-[14px] italic text-text-primary leading-[1.75] pr-12">
                          {msg.content}
                        </p>
                        <div className="flex gap-2 mt-3">
                          <button className="font-inter text-[11px] text-text-secondary border border-border-strong px-3 py-1.5 rounded-md hover:bg-bg-elevated transition-colors">
                            Copy text
                          </button>
                          <button className="font-inter text-[11px] text-text-secondary border border-border-strong px-3 py-1.5 rounded-md hover:bg-bg-elevated transition-colors">
                            Send to Word →
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-bg-surface border-l-[3px] border-l-fr-green rounded-r-lg p-3">
                        <p className="font-lora text-[13.5px] text-text-primary leading-[1.7] whitespace-pre-line">
                          {msg.content}
                        </p>
                      </div>
                    )}
                    {msg.sources && (
                      <div className="flex flex-wrap gap-1.5 mt-1.5 ml-1">
                        {msg.sources.map(src => (
                          <button
                            key={src}
                            className={`font-inter text-[10px] px-[7px] py-[2px] rounded border transition-colors ${
                              expandedSource === src
                                ? "bg-fr-green-light border-fr-green/25 text-text-green"
                                : "bg-bg-elevated border-border text-text-disabled hover:text-text-secondary"
                            }`}
                            onClick={() => setExpandedSource(expandedSource === src ? null : src)}
                          >
                            {src}
                          </button>
                        ))}
                      </div>
                    )}
                    {expandedSource && msg.sources?.includes(expandedSource) && (
                      <div className="mt-1.5 ml-1 bg-bg-surface border-t border-border-strong p-2.5 rounded-b">
                        <p className="font-lora text-[12px] italic text-text-secondary leading-relaxed">
                          "The Company performs its annual goodwill impairment test using a quantitative assessment comparing the fair value of each reporting unit to its carrying amount…"
                        </p>
                        <span className="font-inter text-[9px] text-text-disabled mt-1 block">Source: {expandedSource}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </>
        )}
      </div>

      {/* Input area */}
      <div className="bg-bg-surface border-t border-border px-3 py-2.5">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSend()}
            placeholder="Ask Fina about this cell…"
            className="flex-1 bg-bg-input border border-border rounded-xl px-3 py-2 font-inter text-[12.5px] text-text-primary placeholder:text-text-disabled focus:border-fr-green focus:outline-none transition-colors"
          />
          <button
            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
              input.trim() ? "bg-fr-green text-primary-foreground" : "bg-bg-elevated text-text-disabled"
            }`}
            onClick={handleSend}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
