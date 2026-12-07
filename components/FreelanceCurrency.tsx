'use client'

import { useEffect, useState } from 'react'

export type Currency = 'USD' | 'INR'
const key = 'freelance-currency'
const eventName = 'freelance-currency-change'

export function useFreelanceCurrency() {
  const [currency, setCurrency] = useState<Currency>('USD')
  useEffect(() => {
    const read = () => {
      try {
        setCurrency(localStorage.getItem(key) === 'INR' ? 'INR' : 'USD')
      } catch {}
    }
    read()
    window.addEventListener(eventName, read)
    window.addEventListener('storage', read)
    return () => {
      window.removeEventListener(eventName, read)
      window.removeEventListener('storage', read)
    }
  }, [])
  function changeCurrency(value: Currency) {
    setCurrency(value)
    try {
      localStorage.setItem(key, value)
      window.dispatchEvent(new Event(eventName))
    } catch {}
  }
  return { currency, changeCurrency }
}

export default function CurrencyToggle() {
  const { currency, changeCurrency } = useFreelanceCurrency()
  return (
    <div role="group" aria-label="Freelance pricing currency" className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-1 gap-1">
      {(['USD', 'INR'] as const).map(value => (
        <button key={value} type="button" aria-pressed={currency === value}
          onClick={() => changeCurrency(value)}
          className={'px-3 py-1.5 rounded-md text-xs font-mono transition-colors ' + (currency === value ? 'bg-[var(--text)] text-[var(--bg)]' : 'text-[var(--text-dim)] hover:text-[var(--text)]')}>
          {value}
        </button>
      ))}
    </div>
  )
}
