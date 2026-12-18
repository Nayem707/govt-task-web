import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { faqs } from "../constants";
import FadeIn from "./FadeIn.jsx";

export default function FaqSection() {
  const [openItems, setOpenItems] = useState(() => new Set([0]));
  const shouldReduceMotion = useReducedMotion();

  function toggleItem(index) {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return (
    <section id="faq" className="scroll-mt-20">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20">
        <FadeIn className="text-center">
          <p className="text-brand-700 text-sm font-semibold">সাধারণ জিজ্ঞাসা</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
            সচরাচর জিজ্ঞাসা
          </h2>
        </FadeIn>
        <div className="mt-10 space-y-3">
          {faqs.map(([question, answer], index) => {
            const isOpen = openItems.has(index);

            return (
              <FadeIn key={question} delay={index * 0.05}>
                <div className="ring-ink-100 rounded-2xl bg-white p-5 ring-1">
                  <button
                    type="button"
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left font-semibold"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => toggleItem(index)}
                  >
                    {question}
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.2,
                      }}
                    >
                      <ChevronDownIcon
                        className="chev h-5 w-5 shrink-0 transition"
                        aria-hidden="true"
                      />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${index}`}
                        key="answer"
                        initial={
                          shouldReduceMotion ? false : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          shouldReduceMotion
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.25,
                          ease: "easeInOut",
                        }}
                        className="overflow-hidden"
                      >
                        <p className="text-ink-500 pt-3 text-sm">{answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
