import { useState } from 'react'
import { profile } from '../data/portfolio'

type ProfilePhotoProps = {
  size?: 'sm' | 'lg'
}

const sizeClasses = {
  sm: 'size-12 text-sm',
  lg: 'size-36 sm:size-44 text-2xl',
}

export function ProfilePhoto({ size = 'lg' }: ProfilePhotoProps) {
  const [hasError, setHasError] = useState(false)
  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  if (hasError) {
    return (
      <div
        className={`${sizeClasses[size]} grid shrink-0 place-items-center rounded-full border border-line bg-panel-soft font-semibold text-brand`}
        aria-label={profile.name}
      >
        {initials}
      </div>
    )
  }

  return (
    <img
      src={profile.photo}
      alt={`Foto de ${profile.name}`}
      className={`${sizeClasses[size]} shrink-0 rounded-full border border-line object-cover shadow-sm`}
      onError={() => setHasError(true)}
    />
  )
}
