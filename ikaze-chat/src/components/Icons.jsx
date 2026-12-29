// Small icons, drawn with SVG so we need no extra package.
function Icon({ children, className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
}

export const SendIcon = () => (
  <Icon><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" /></Icon>
)
export const CloseIcon = () => (
  <Icon><path d="M6 6l12 12M18 6 6 18" /></Icon>
)
export const DownIcon = () => (
  <Icon className="size-4"><path d="M12 5v14M6 13l6 6 6-6" /></Icon>
)
export const PeopleIcon = () => (
  <Icon>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.800a3.5 3.5 0 0 1 0 6.400M18 14.500c2.2.8 3.5 2.8 3.5 5.5" />
  </Icon>
)
