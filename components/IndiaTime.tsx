'use client'

import { useEffect, useState } from 'react'

const timeFormat = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
})

export default function IndiaTime() {
  const [now, setNow] = useState<Date>()

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    function update() {
      const current = new Date()
      setNow(current)
      timer = setTimeout(update, 60_000 - (current.getTime() % 60_000))
    }
    update()
    return () => clearTimeout(timer)
  }, [])

  if (!now) return <span>India Standard Time</span>

  const difference = 330 + now.getTimezoneOffset()
  const hours = Math.floor(Math.abs(difference) / 60)
  const minutes = Math.abs(difference) % 60
  const offset = [hours ? hours + 'h' : '', minutes ? minutes + 'm' : ''].filter(Boolean).join(' ')
  const comparison = difference === 0 ? 'Same as your time' : offset + (difference > 0 ? ' ahead' : ' behind')

  return (
    <span>
      <time dateTime={now.toISOString()}>{timeFormat.format(now).toUpperCase()} IST</time>
      <span className="profile-time-offset"> · {comparison}</span>
    </span>
  )
}
