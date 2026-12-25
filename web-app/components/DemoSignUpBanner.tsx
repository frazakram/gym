'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, X } from 'lucide-react'

export function DemoSignUpBanner() {
  const [dismissed, setDismissed] = useState(false)
  const router = useRouter()

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300, delay: 1 }}
          style={{ bottom: "calc(104px + env(safe-area-inset-bottom, 0px))" }}
          className="fixed left-3 right-3 z-40 flex items-center justify-between gap-3 rounded-2xl border border-[var(--gb-line)] bg-[var(--gb-surface)] px-4 py-2.5 shadow-lg"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles size={14} className="text-[var(--gb-primary)] shrink-0" aria-hidden="true" />
            <span className="text-xs font-medium text-[var(--gb-muted)] truncate">You are exploring a demo</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => router.push('/login?mode=register')}
              className="rounded-lg bg-[var(--gb-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--gb-on-primary)] transition-transform active:scale-95"
            >
              Sign Up Free →
            </button>
            <button
              onClick={() => setDismissed(true)}
              aria-label="Dismiss"
              className="rounded-full p-1.5 text-[var(--gb-muted)] hover:bg-black/5 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
