'use client'

import { cloneElement, useEffect, useState } from 'react'
import { ActivityCalendar, type Activity } from 'react-activity-calendar'
import { ArrowUpRight } from 'lucide-react'
import { portfolioLinks } from './PortfolioLinks'

const theme = {
  light: ['#e5edf3', '#b9def4', '#76bce6', '#3594cb', '#086994'],
  dark: ['#192b38', '#1c465f', '#246e93', '#469fc6', '#7dd3fc'],
}
const format = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const dateLabel = (date: string) => format.format(new Date(date + 'T00:00:00Z'))
const activityLabel = (day: Activity) => day.count + (day.count === 1 ? ' contribution on ' : ' contributions on ') + dateLabel(day.date)
const daySteps: Record<string, number> = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 }

export default function GithubContributions() {
  const [days, setDays] = useState<Activity[]>([])
  const [failed, setFailed] = useState(false)
  const [light, setLight] = useState(false)
  const [selected, setSelected] = useState<Activity | null>(null)
  const [activeDate, setActiveDate] = useState('')

  useEffect(() => {
    const update = () => setLight(document.documentElement.classList.contains('light'))
    update()
    const observer = new MutationObserver(update)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      for (const url of ['/api/contributions', 'https://github-contributions-api.jogruber.de/v4/imayushsawant?y=last']) {
        try {
          const res = await fetch(url, { signal: controller.signal })
          if (!res.ok) continue
          const { contributions } = await res.json()
          if (!Array.isArray(contributions) || !contributions.length) continue
          setDays(contributions)
          setActiveDate(contributions[contributions.length - 1].date)
          return
        } catch {
          if (controller.signal.aborted) return
        }
      }
      setFailed(true)
    }
    load()
    return () => controller.abort()
  }, [])

  return (
    <section className="panel calendar-panel" aria-labelledby="github-heading">
      <div className="panel-heading">
        <h2 id="github-heading">GitHub contributions</h2>
        <a href={portfolioLinks.github.href} target="_blank" rel="noreferrer" className="text-link">GitHub <ArrowUpRight size={14} /></a>
      </div>
      {days.length ? (
        <div className="calendar-body">
          <ActivityCalendar data={days} theme={theme} colorScheme={light ? 'light' : 'dark'}
            blockSize={12} blockMargin={2} blockRadius={0} fontSize={11}
            tooltips={{ activity: { text: activityLabel, hoverRestMs: 30 } }}
            labels={{ totalCount: '{{count}} contributions · ' + dateLabel(days[0].date) + ' – ' + dateLabel(days[days.length - 1].date) }}
            renderBlock={(block, day) => cloneElement(block, {
              tabIndex: activeDate === day.date ? 0 : -1,
              role: 'button',
              'aria-label': activityLabel(day),
              onClick: () => { setActiveDate(day.date); setSelected(day) },
              onFocus: () => { setActiveDate(day.date); setSelected(day) },
              onBlur: () => setSelected(null),
              onKeyDownCapture: event => {
                if (event.key === 'Escape') { setSelected(null); return }
                if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelected(day); return }
                const step = daySteps[event.key]
                if (!step) return
                event.preventDefault()
                const target = days[days.findIndex(item => item.date === day.date) + step]
                if (target) event.currentTarget.ownerSVGElement?.querySelector<SVGRectElement>('[data-date="' + target.date + '"]')?.focus()
              },
            })}
          />
          {selected && <p className="day-readout" role="status">{activityLabel(selected)}</p>}
        </div>
      ) : <p className="calendar-status" role="status">{failed ? 'Activity is unavailable. Visit GitHub to view contributions.' : 'Loading activity…'}</p>}
    </section>
  )
}
