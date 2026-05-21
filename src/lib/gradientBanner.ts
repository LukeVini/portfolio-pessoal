const BANNER_GRADIENTS = [
  'linear-gradient(135deg, #d8b08c 0%, #b7795f 100%)',
  'linear-gradient(135deg, #c4a882 0%, #8f8f6a 100%)',
  'linear-gradient(135deg, #e8c4a8 0%, #c58f7c 100%)',
  'linear-gradient(135deg, #b8c9b0 0%, #7a9b8e 100%)',
  'linear-gradient(135deg, #d4c4e8 0%, #9b8ab8 100%)',
  'linear-gradient(135deg, #f0d4c4 0%, #d89a7a 100%)',
  'linear-gradient(135deg, #c9d6e3 0%, #7a9eb8 100%)',
  'linear-gradient(135deg, #e6d5b8 0%, #a67c52 100%)',
  'linear-gradient(135deg, #d8cfc4 0%, #9a8578 100%)',
  'linear-gradient(135deg, #e8d0c0 0%, #b7795f 55%, #8f8f6a 100%)',
] as const

function hashString(value: string): number {
  let hash = 0
  for (let i = 0; i < value.length; i += 1) {
    hash = value.charCodeAt(i) + ((hash << 5) - hash)
  }
  return Math.abs(hash)
}

/** Degradê estável por projeto — parece aleatório, mas não muda a cada render */
export function getBannerGradient(seed: string): string {
  const index = hashString(seed) % BANNER_GRADIENTS.length
  return BANNER_GRADIENTS[index]
}
