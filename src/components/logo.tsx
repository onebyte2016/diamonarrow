export function Logo({ size = 48 }: { size?: number }) {
  return (
    <svg width={size * 1.2} height={size} viewBox="0 0 120 100" aria-hidden="true">
      <path d="M36 10h48l20 24H16z" fill="#3a69e2" />
      <path d="M36 10 16 34h26zM84 10 78 34h26z" fill="#1c41c4" />
      <path d="M60 10 42 34h36z" fill="#9cc2fb" />
      <path d="M16 34h26l18 60z" fill="#264fd3" />
      <path d="M42 34h36L60 94z" fill="#6193f0" />
      <path d="M104 34H78L60 94z" fill="#12288c" />
      <path d="M2 80C26 90 68 82 95 50l-9-6 30-16-4 33-8-5C76 96 24 102 2 80z" fill="#d0142c" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}
