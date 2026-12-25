'use client'

import { motion } from 'framer-motion'

interface DaySelectorProps {
  selectedDay: number // 0-6 for Mon-Sun
  onDayChange: (day: number) => void
  daysInRoutine?: number // Number of days in the routine
}

export function DaySelector({ selectedDay, onDayChange, daysInRoutine = 7 }: DaySelectorProps) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const today = (new Date().getDay() + 6) % 7 // Convert Sun=0 to Mon=0

  return (
    <div className="w-full overflow-x-auto scrollbar-hide">
      <div className="flex gap-1.5 px-4 py-3">
        {days.slice(0, daysInRoutine).map((day, index) => {
          const isSelected = selectedDay === index
          const isToday = today === index

          return (
            <motion.button
              key={day}
              whileTap={{ scale: 0.95 }}
              onClick={() => onDayChange(index)}
              className={`
                relative flex-1 min-w-0 px-1 py-2.5 rounded-xl text-center font-semibold text-sm
                transition-all duration-200
                ${isSelected
                  ? 'bg-primary/20 border border-primary/40 text-primary-dark dark:text-gray-50 font-bold shadow-[0_12px_34px_rgba(47,58,143,0.16)]'
                  : 'glass-soft border border-primary/20 text-gray-800 dark:text-gray-50 hover:bg-primary/12'
                }
                ui-focus-ring
              `}
            >
              <span>{day}</span>
              {isToday && !isSelected && (
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary-light rounded-full" />
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
