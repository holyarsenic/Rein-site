"use client";

import { Check, Copy, Terminal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface CopyCodeBlockProps {
  label: string;
  command: string;
  /** Show the "$" shell prompt. Turn off for config snippets. */
  showPrompt?: boolean;
}

export default function CopyCodeBlock({ label, command, showPrompt = true }: CopyCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="chamfer-box min-w-0 bg-violet-600 p-0.5">
      <div className="chamfer-box-inner bg-zinc-950 text-zinc-100">
        <div className="flex items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900 px-3.5 py-2 font-mono text-xs">
          <span className="flex min-w-0 items-center gap-2 font-bold text-zinc-200">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-violet-400" />
            <span className="truncate">{label}</span>
          </span>

          <motion.button
            type="button"
            onClick={handleCopy}
            whileTap={{ scale: 0.95 }}
            className={`chamfer-btn inline-flex shrink-0 cursor-pointer items-center gap-1.5 px-3 py-1 text-xs font-bold uppercase transition-colors ${
              copied
                ? "bg-violet-600 text-white"
                : "bg-zinc-800 text-zinc-100 hover:bg-violet-600"
            }`}
          >
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.span
                  key="copied"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex items-center gap-1"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>COPIED</span>
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex items-center gap-1"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>COPY</span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        <div className="flex items-start gap-2 overflow-x-auto px-3.5 py-3 font-mono text-xs leading-relaxed">
          {showPrompt && <span className="select-none font-bold text-violet-400">$</span>}
          <code className="whitespace-pre text-purple-100">{command}</code>
        </div>
      </div>
    </div>
  );
}
