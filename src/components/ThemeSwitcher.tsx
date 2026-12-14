"use client";

import { Check, ChevronDown, Palette } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export const REIN_THEMES = [
  { id: "dracula", name: "Dracula", swatches: ["#ff79c6", "#bd93f9", "#ffb86c", "#282a36"] },
  { id: "night", name: "Night", swatches: ["#38bdf8", "#818cf8", "#f472b6", "#0f172a"] },
  { id: "sunset", name: "Sunset", swatches: ["#ff865b", "#fd6f9c", "#b387fa", "#152026"] },
  { id: "forest", name: "Forest", swatches: ["#1eb854", "#1fd65f", "#1db8ab", "#1b1717"] },
  { id: "cupcake", name: "Cupcake", swatches: ["#65c3c8", "#ef9fbc", "#eeaf3a", "#291334"] },
  { id: "nord", name: "Nord", swatches: ["#5e81ac", "#81a1c1", "#88c0d0", "#4c566a"] },
  { id: "lofi", name: "Lo-Fi", swatches: ["#0d0d0d", "#1a1919", "#52525b", "#ffffff"] },
  { id: "lemonade", name: "Lemonade", swatches: ["#519903", "#a3e635", "#e9e92e", "#365314"] },
] as const;

export type ReinThemeId = (typeof REIN_THEMES)[number]["id"];

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<ReinThemeId>("dracula");
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("rein-theme") as ReinThemeId | null;
    if (saved && REIN_THEMES.some((t) => t.id === saved)) {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    } else {
      document.documentElement.setAttribute("data-theme", "dracula");
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const selectTheme = (id: ReinThemeId) => {
    setTheme(id);
    document.documentElement.setAttribute("data-theme", id);
    localStorage.setItem("rein-theme", id);
    setOpen(false);
  };

  const active = REIN_THEMES.find((t) => t.id === theme) ?? REIN_THEMES[0];

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ y: -1 }}
        whileTap={{ y: 1 }}
        className="chamfer-btn rein-frame inline-block cursor-pointer p-0.5"
        aria-label="Switch Rein theme"
        aria-expanded={open}
      >
        <span className="chamfer-btn-inner rein-surface-alt rein-text inline-flex items-center gap-2 px-3 py-1.5 font-mono text-xs font-bold uppercase">
          <Palette className="rein-pink-text h-3.5 w-3.5" />
          <span className="hidden items-center gap-0.5 sm:inline-flex">
            {active.swatches.slice(0, 3).map((hex) => (
              <span
                key={hex}
                style={{ backgroundColor: hex }}
                className="h-2.5 w-2.5 rounded-xs"
              />
            ))}
          </span>
          <span className="hidden sm:inline">{active.name}</span>
          <ChevronDown
            className={`rein-muted h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </span>
      </motion.button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  aria-hidden="true"
                  onClick={() => setOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  className="chamfer-box rein-frame-accent fixed top-20 right-4 z-50 w-80 p-0.5 shadow-2xl sm:right-8"
                >
                  <div className="chamfer-box-inner rein-surface p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="rein-text font-mono text-xs font-bold uppercase">
                        Rein Themes (8)
                      </p>
                      <span className="rein-muted font-mono text-xs">{active.name}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {REIN_THEMES.map((item) => {
                        const isSelected = item.id === theme;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => selectTheme(item.id)}
                            className={`cursor-pointer border p-2.5 text-left transition ${
                              isSelected
                                ? "rein-surface-alt border-2"
                                : "rein-surface rein-divider border hover:opacity-95"
                            }`}
                            style={
                              isSelected ? { borderColor: "var(--rein-pink)" } : undefined
                            }
                          >
                            <div className="mb-2 flex items-center gap-1">
                              {item.swatches.map((hex) => (
                                <span
                                  key={hex}
                                  style={{ backgroundColor: hex }}
                                  className="h-3.5 w-5 rounded-xs"
                                />
                              ))}
                            </div>
                            <div className="rein-text flex items-center justify-between font-mono text-xs font-bold">
                              <span>{item.name}</span>
                              {isSelected && <Check className="rein-pink-text h-3.5 w-3.5" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
