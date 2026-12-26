const paths = {
  house: <path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-5.5h4V20" />,
  people: <><circle cx="12" cy="7.5" r="3" /><circle cx="5" cy="9.5" r="2.2" /><circle cx="19" cy="9.5" r="2.2" /><path d="M6.5 20v-.5a5.5 5.5 0 0 1 11 0v.5M1.5 18.5a3.8 3.8 0 0 1 5-3.6M22.5 18.5a3.8 3.8 0 0 0-5-3.6" /></>,
  passport: <><rect x="5" y="2.5" width="14" height="19" rx="2" /><circle cx="12" cy="10" r="3.6" /><path d="M8.4 10h7.2M12 6.4c-1.7 2.3-1.7 5 0 7.2 1.7-2.2 1.7-4.9 0-7.2M9 17.5h6" /></>,
  plane: <path d="M10.5 21h2l3.6-7.5H21a1.5 1.5 0 0 0 0-3h-4.9L12.5 3h-2l1.8 7.5H7.1L5.4 8.4H3.6l1 3.6-1 3.6h1.8l1.7-2.1h5.2z" />,
  container: <><rect x="2.5" y="8" width="19" height="12" rx="1" /><path d="M6.5 11v6M10 11v6M14 11v6M17.5 11v6M8 8l4-4.5L16 8" /></>,
  broom: <path d="M20 3.5 12.5 11M9.6 9.4l5 5-2.3 6.4C9 20.3 5.6 18.2 3.6 14.6L9.6 9.4ZM6.8 16.8l2.4-2.4M10.4 19.4l1.5-2.4M18.5 14v5M16 16.5h5" />,
}

export type IconName = keyof typeof paths

// The group's icon inside a cut-stone shape, like the diamond in the logo.
export function Gem({ icon, size = 64 }: { icon: IconName; size?: number }) {
  return (
    <svg className="gem-badge" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path className="gem-o" d="M18 2h28l16 16v28L46 62H18L2 46V18z" />
      <path className="gem-i" d="M21 9h22l12 12v22L43 55H21L9 43V21z" />
      <path className="gem-f" d="M18 2l3 7M46 2l-3 7M62 18l-7 3M62 46l-7-3M46 62l-3-7M18 62l3-7M2 46l7-3M2 18l7 3" />
      <g transform="translate(17 17) scale(1.25)" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="gem-s">
        {paths[icon]}
      </g>
    </svg>
  )
}
