import { useState, useEffect } from 'react'

const read = () => window.location.hash.replace(/^#/, '') || '/'

export default function useHashRoute() {
  const [path, setPath] = useState(read)
  useEffect(() => {
    const onChange = () => {
      setPath(read())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return path
}