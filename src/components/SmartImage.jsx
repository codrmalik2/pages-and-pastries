import { useState } from 'react'

/**
 * Renders real photography with a graceful fallback: if the remote image
 * fails to load, it swaps to a pastel gradient + emoji so a card never
 * shows a broken-image placeholder.
 */
export default function SmartImage({ src, alt, emoji, tint = 'from-blush to-sage', className = '', imgClassName = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed || !src) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br ${tint} ${className}`} role="img" aria-label={alt}>
        <span className="text-6xl drop-shadow-[0_8px_8px_rgba(74,53,37,0.25)]">{emoji}</span>
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${tint} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  )
}
