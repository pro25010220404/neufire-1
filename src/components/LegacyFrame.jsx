import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const FILE_ROUTES = {
  'neufire-lucky-infinite-route.html': '/map',
  'neufire-map-book.html': '/map-book',
  'neufire-learning-dungeon.html': '/dungeon',
  'neufire-buddy-space.html': '/buddy',
  'neufire-learning-profile.html': '/learning-profile',
  'neufire-message-center.html': '/messages',
  'neufire-assistant.html': '/assistant',
  'neufire-profile-center.html': '/account',
  'neufire-task-detail.html': '/task',
}

function routeFor(url) {
  const file = url.pathname.split('/').pop() || ''
  const route = FILE_ROUTES[file]
  if (!route) return null
  return route === '/task' ? `${route}${url.search}` : route
}

export default function LegacyFrame({ src, title }) {
  const frameRef = useRef(null)
  const cleanupRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => () => cleanupRef.current?.(), [])

  function handleLoad() {
    cleanupRef.current?.()
    const frame = frameRef.current
    if (!frame) return

    let doc
    try {
      doc = frame.contentDocument
    } catch {
      return
    }
    if (!doc) return

    const onClick = (event) => {
      const anchor = event.target.closest?.('a[href]')
      if (!anchor) return
      if (anchor.target === '_blank') return
      const href = anchor.getAttribute('href')
      if (!href || href.startsWith('#') || /^(mailto:|tel:|https?:)/i.test(href)) return

      let url
      try {
        url = new URL(href, frame.contentWindow.location.href)
      } catch {
        return
      }
      const target = routeFor(url)
      if (!target) return
      event.preventDefault()
      navigate(target)
    }

    doc.addEventListener('click', onClick, true)
    cleanupRef.current = () => doc.removeEventListener('click', onClick, true)

    try {
      const loaded = new URL(frame.contentWindow.location.href)
      const target = routeFor(loaded)
      if (target && target !== `${location.pathname}${location.search}`) {
        navigate(target, { replace: true })
      }
    } catch {
      // Cross-origin or not ready; navigation will be handled by the link listener.
    }
  }

  return (
    <iframe
      ref={frameRef}
      className="legacy-frame"
      src={src}
      title={title}
      onLoad={handleLoad}
    />
  )
}
