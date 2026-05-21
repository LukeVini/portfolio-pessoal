import { useState } from 'react'
import { getBannerGradient } from '../lib/gradientBanner'

type ProjectImageFrameProps = {
  src?: string
  alt: string
  title: string
  seed: string
  variant: 'cover' | 'detail'
  className?: string
  /** Na página do projeto: sem imagem = não renderiza nada */
  showFallback?: boolean
}

export function ProjectImageFrame({
  src,
  alt,
  title,
  seed,
  variant,
  className = '',
  showFallback = true,
}: ProjectImageFrameProps) {
  const [hasError, setHasError] = useState(false)
  const showImage = Boolean(src) && !hasError

  if (!showImage && !showFallback) {
    return null
  }

  const frameClass = variant === 'cover' ? 'media-frame-cover' : 'media-frame-detail'
  const titleClass = variant === 'cover' ? 'media-banner-title-cover' : 'media-banner-title-detail'

  return (
    <div className={`${frameClass} ${className}`.trim()}>
      {showImage ? (
        <img src={src} alt={alt} onError={() => setHasError(true)} />
      ) : (
        <div
          className="media-banner-fallback"
          style={{ background: getBannerGradient(seed) }}
          aria-label={alt}
        >
          <span className={titleClass}>{title}</span>
        </div>
      )}
    </div>
  )
}
