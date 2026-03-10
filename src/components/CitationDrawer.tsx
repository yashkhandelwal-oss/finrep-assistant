import { useState, useEffect, useRef } from "react";
import { FileText, X } from "lucide-react";
import { citeSources } from "@/data/citeSources";

interface Props {
  sourceId: string | null;
  onClose: () => void;
}

export default function CitationDrawer({ sourceId, onClose }: Props) {
  const [activeSection, setActiveSection] = useState<string>("");
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const carouselRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const source = sourceId ? citeSources[sourceId] : null;

  useEffect(() => {
    if (source) setActiveSection(source.sections[0]?.id ?? "");
  }, [sourceId]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const section = sectionRefs.current[id];
    const body = bodyRef.current;
    if (section && body) {
      body.scrollTo({ top: section.offsetTop, behavior: "smooth" });
    }
    // Scroll the carousel card into view horizontally
    const card = carouselRef.current?.querySelector(`[data-sec="${id}"]`) as HTMLElement | null;
    if (card && carouselRef.current) {
      const carousel = carouselRef.current;
      carousel.scrollTo({ left: card.offsetLeft - carousel.offsetWidth / 2 + card.offsetWidth / 2, behavior: "smooth" });
    }
  };

  return (
    <div
      className={`absolute inset-0 z-[100] bg-white flex flex-col transition-transform duration-300 ease-in-out ${
        sourceId ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {source && (
        <>
          {/* ── Header ── */}
          <div className="shrink-0 px-5 pt-5 pb-4 border-b border-zinc-100">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap gap-1.5 mb-2.5">
                  <span className="font-inter text-[10px] font-semibold text-text-green bg-fr-green-light border border-fr-green/20 px-2 py-0.5 rounded-full">
                    {source.type}
                  </span>
                  <span className="font-inter text-[10px] text-zinc-400 bg-zinc-100 border border-zinc-200 px-2 py-0.5 rounded-full">
                    {source.date}
                  </span>
                </div>
                <p className="font-inter text-[14px] font-bold text-text-primary leading-snug">{source.title}</p>
                <p className="font-inter text-[11.5px] text-zinc-400 mt-0.5">{source.org}</p>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-xl flex items-center justify-center bg-zinc-100 hover:bg-zinc-200 transition-colors shrink-0"
              >
                <X size={14} className="text-zinc-500" />
              </button>
            </div>

            {/* ── Section carousel ── */}
            <div
              ref={carouselRef}
              className="flex gap-2 mt-4 overflow-x-auto pb-0.5"
              style={{ scrollbarWidth: "none" }}
            >
              {source.sections.map(sec => {
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    data-sec={sec.id}
                    onClick={() => scrollToSection(sec.id)}
                    className={`shrink-0 flex flex-col items-start gap-1 px-3.5 py-2.5 rounded-xl border transition-all text-left ${
                      isActive
                        ? "bg-fr-green-light border-fr-green/30 shadow-sm"
                        : "bg-zinc-50 border-zinc-200 hover:bg-white hover:border-zinc-300"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-md flex items-center justify-center ${isActive ? "bg-fr-green" : "bg-zinc-200"}`}>
                      <FileText size={10} className={isActive ? "text-white" : "text-zinc-500"} />
                    </div>
                    <span className={`font-inter text-[11px] font-semibold whitespace-nowrap ${isActive ? "text-text-green" : "text-zinc-600"}`}>
                      {sec.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Document body ── */}
          <div ref={bodyRef} className="flex-1 overflow-y-auto px-5 py-5 space-y-8">
            {source.sections.map((sec, si) => (
              <div key={sec.id} ref={el => { sectionRefs.current[sec.id] = el; }}>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-5 h-5 rounded-md bg-fr-green flex items-center justify-center shrink-0">
                    <span className="font-inter text-[8px] font-bold text-white">{si + 1}</span>
                  </div>
                  <p className="font-inter text-[13px] font-bold text-text-primary">{sec.label}</p>
                </div>
                <div className="rounded-xl bg-zinc-50 border border-zinc-100 px-4 py-4">
                  <p className="font-lora text-[13.5px] text-text-primary leading-[1.85]">{sec.content}</p>
                </div>
              </div>
            ))}
          </div>

        </>
      )}
    </div>
  );
}
