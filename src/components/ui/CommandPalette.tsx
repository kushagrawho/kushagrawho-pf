"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Terminal,
  ArrowUpRight,
  Copy,
  Check,
  FileText,
  Sparkles,
  X,
} from "lucide-react";
import { NAV_ITEMS, PROFILE, PROJECTS } from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface CommandAction {
  id: string;
  label: string;
  group: string;
  hint: string;
  run: () => void;
}

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      }
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const actions = useMemo<CommandAction[]>(() => {
    const navActions: CommandAction[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      label: `Jump to ${item.label}`,
      group: "Navigation",
      hint: `#${item.id}`,
      run: () => {
        onClose();
        document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
      },
    }));

    const projectActions: CommandAction[] = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      label: `Open ${project.title}`,
      group: "Projects",
      hint: project.category,
      run: () => {
        window.open(project.webapp, "_blank", "noopener,noreferrer");
        onClose();
      },
    }));

    const quickActions: CommandAction[] = [
      {
        id: "download-cv",
        label: "Download / View Resume (CV)",
        group: "Quick Actions",
        hint: "Google Drive",
        run: () => {
          window.open(PROFILE.resumeUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "copy-email",
        label: `Copy Email (${PROFILE.email})`,
        group: "Quick Actions",
        hint: copied ? "Copied!" : "Clipboard",
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "open-github",
        label: "Visit GitHub (@kushagrawho)",
        group: "Links",
        hint: "github.com",
        run: () => {
          window.open(PROFILE.socials.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "open-linkedin",
        label: "Connect on LinkedIn",
        group: "Links",
        hint: "linkedin.com",
        run: () => {
          window.open(PROFILE.socials.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "open-x",
        label: "Follow on X (@kushagrawho)",
        group: "Links",
        hint: "x.com",
        run: () => {
          window.open(PROFILE.socials.twitter, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    return [...quickActions, ...navActions, ...projectActions];
  }, [copied, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md flex items-start justify-center pt-[14vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-obsidian-900/95 border border-violet-500/30 shadow-[0_24px_90px_rgba(0,0,0,0.85),0_0_40px_rgba(139,92,246,0.2)] overflow-hidden"
          >
            {/* Header Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-cyan-400 shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, section, or project..."
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none font-mono"
              />
              <button
                onClick={onClose}
                className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500 font-mono">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((action) => (
                  <button
                    key={action.id}
                    onClick={action.run}
                    className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left hover:bg-violet-500/15 border border-transparent hover:border-violet-400/25 transition group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.05] text-violet-300 group-hover:text-cyan-300 transition">
                        {action.id === "copy-email" ? (
                          copied ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )
                        ) : action.id === "download-cv" ? (
                          <FileText className="w-3.5 h-3.5" />
                        ) : action.group === "Projects" ? (
                          <Sparkles className="w-3.5 h-3.5" />
                        ) : (
                          <Terminal className="w-3.5 h-3.5" />
                        )}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-slate-100">
                          {action.label}
                        </p>
                        <p className="text-[11px] font-mono text-slate-500">
                          {action.group}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 group-hover:text-cyan-300">
                      {action.hint}
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </button>
                ))
              )}
            </div>

            {/* Footer hint */}
            <div className="px-4 py-2.5 border-t border-white/10 bg-white/[0.02] flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span>KUSHAGRA.AI // COMMAND INTERFACE</span>
              <span>ESC TO CLOSE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
