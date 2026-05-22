import { Sparkles } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-fg/[0.06] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-[12px] text-fg/55 sm:flex-row">
        <span>© 2026 BIM Team — Internal Knowledge Base</span>
        <span className="flex items-center gap-1.5">
          <Sparkles size={12} className="text-revit-orange/70" />
          Built by <span className="font-medium text-fg/60">Sathaporn Butcha</span> via AI
        </span>
      </div>
    </footer>
  );
}
