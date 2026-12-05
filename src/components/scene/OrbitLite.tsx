type Props = { theme?: 'light' | 'dark'; className?: string }

export default function OrbitLite({ theme = 'light', className = '' }: Props) {
  return <svg className={`orbit-lite ${theme === 'dark' ? 'orbit-lite-dark' : ''} ${className}`} viewBox="0 0 360 360" role="img" aria-label="Symplyn formulation rings">
    <defs><radialGradient id="orbit-glow"><stop offset="0" stopColor="#7c3aed" stopOpacity=".28" /><stop offset="1" stopColor="#7c3aed" stopOpacity="0" /></radialGradient></defs>
    <circle cx="180" cy="180" r="150" fill="url(#orbit-glow)" />
    <g className="orbit-lite-ring orbit-lite-ring-a"><ellipse cx="180" cy="180" rx="135" ry="72" /></g>
    <g className="orbit-lite-ring orbit-lite-ring-b"><ellipse cx="180" cy="180" rx="112" ry="142" /></g>
    <g className="orbit-lite-ring orbit-lite-ring-c"><ellipse cx="180" cy="180" rx="76" ry="148" /></g>
    <circle className="orbit-lite-planet orbit-lite-planet-a" cx="180" cy="35" r="7" />
    <circle className="orbit-lite-planet orbit-lite-planet-b" cx="310" cy="180" r="6" />
    <circle className="orbit-lite-planet orbit-lite-planet-c" cx="180" cy="325" r="8" />
  </svg>
}
