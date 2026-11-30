"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Plus, Minus } from "lucide-react"
import { FAQS } from "@/lib/catalog"

export default function FaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null)

  return (
    <section
      id="faq-section"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-6 scroll-mt-16"
    >
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <span className="w-2 h-2 bg-[#ff5628] inline-block" />
          <span className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold">
            Clear Doubts
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1]">
          Frequently Asked Questions
        </h2>
        <p className="text-sm text-[#c8c6c5] mt-1">
          Everything you need to know about delivery, setup, and guarantees.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {FAQS.map((faq) => {
          const expanded = openFaqId === faq.id
          return (
            <div
              key={faq.id}
              className="rounded-lg bg-[#201f1f] border border-[#2a2a2a] overflow-hidden self-start"
            >
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setOpenFaqId(expanded ? null : faq.id)}
                className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <span className="font-display text-base uppercase text-[#e5e2e1]">
                  {faq.question}
                </span>
                <span className="text-[#ff5628] shrink-0">
                  {expanded ? (
                    <Minus className="w-5 h-5" />
                  ) : (
                    <Plus className="w-5 h-5" />
                  )}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="px-4 sm:px-5 pb-4 sm:pb-5 text-sm text-[#c8c6c5] leading-relaxed border-t border-[#2a2a2a]/60 pt-3"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
