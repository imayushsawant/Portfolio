'use client'

import { useEffect, useState } from 'react'

export default function LocalGreeting() {
  const [greeting, setGreeting] = useState('Hello')
  useEffect(() => {
    function update() {
      const hour = new Date().getHours()
      setGreeting(hour < 5 || hour >= 18 ? 'Good evening' : hour < 12 ? 'Good morning' : 'Good afternoon')
    }
    update()
    const timer = window.setInterval(update, 60000)
    return () => window.clearInterval(timer)
  }, [])
  return <span>{greeting}</span>
}
