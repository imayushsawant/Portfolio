'use client'

import { cloneElement, useEffect, useState } from 'react'
import { ActivityCalendar, type Activity } from 'react-activity-calendar'
import { portfolioLinks } from './PortfolioLinks'

const theme = {
  light: ['#eeeeee', '#d2d2d2', '#a7a7a7', '#747474', '#414141'],
  dark: ['#202020', '#323232', '#4a4a4a', '#676767', '#888888'],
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
    <section id="github-contributions" className="panel calendar-panel" aria-labelledby="github-heading">
      <h2 className="sr-only" id="github-heading">GitHub contributions</h2>
      {days.length ? (
        <div className="calendar-body">
          <ActivityCalendar data={days} theme={theme} colorScheme={light ? 'light' : 'dark'}
            blockSize={12} blockMargin={2} blockRadius={0} fontSize={11}
            tooltips={{ activity: { text: activityLabel, hoverRestMs: 30 } }}
            showTotalCount={false} showColorLegend={false}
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
          <div className="calendar-caption">
            <p>{days.reduce((count, day) => count + day.count, 0).toLocaleString('en-GB')} contributions, {dateLabel(days[0].date)} – {dateLabel(days[days.length - 1].date)}. Source{' '}
              <a href={portfolioLinks.github.href} target="_blank" rel="noreferrer">GitHub</a>
            </p>
            <div className="calendar-scale" aria-hidden="true">
              Less
              {(light ? theme.light : theme.dark).map(color => <span key={color} style={{ backgroundColor: color }} />)}
              More
            </div>
          </div>
          {selected && <p className="day-readout" role="status">{activityLabel(selected)}</p>}
        </div>
      ) : <p className="calendar-status" role="status">{failed
        ? <>Activity is unavailable. <a href={portfolioLinks.github.href}>View contributions on GitHub</a>.</>
        : 'Loading GitHub activity…'}</p>}
    </section>
  )
}
