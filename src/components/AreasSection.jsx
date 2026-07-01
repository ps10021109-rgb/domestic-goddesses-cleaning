import { MapPin } from 'lucide-react'
import { siteContent } from '../data/content'

function AreaMap() {
  return (
    <div className="relative w-full aspect-square max-w-md mx-auto">
      <svg viewBox="0 0 400 400" className="w-full h-full" aria-hidden="true">
        <defs>
          <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="rgba(255,255,255,0.15)" />
          </pattern>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f5c518" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#f5c518" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="400" fill="url(#dots)" rx="24" />
        <ellipse cx="200" cy="200" rx="120" ry="100" fill="none" stroke="rgba(245,197,24,0.2)" strokeWidth="1" strokeDasharray="4 4" />
        <ellipse cx="200" cy="200" rx="80" ry="65" fill="none" stroke="rgba(245,197,24,0.15)" strokeWidth="1" />
        <circle cx="200" cy="200" r="60" fill="url(#glow)" />
        <circle cx="200" cy="200" r="8" fill="#f5c518" />
        <circle cx="200" cy="200" r="16" fill="none" stroke="#f5c518" strokeWidth="2" opacity="0.5" />
        <circle cx="200" cy="200" r="24" fill="none" stroke="#f5c518" strokeWidth="1" opacity="0.3" />
      </svg>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <MapPin className="text-gold w-8 h-8 drop-shadow-lg" fill="#f5c518" stroke="#0d0d0d" strokeWidth={1} />
      </div>
    </div>
  )
}

export default function AreasSection() {
  const { areas } = siteContent

  return (
    <section id="areas" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto glass-card p-8 md:p-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="section-heading mb-4">{areas.heading}</h2>
            <p className="text-white/60 mb-8 leading-relaxed">{areas.description}</p>

            <div className="flex flex-wrap gap-2">
              {areas.towns.map((town) => (
                <span key={town} className="area-tag">
                  {town}
                </span>
              ))}
              <span className="area-tag border-gold/40 text-gold font-medium">
                + Many More
              </span>
            </div>
          </div>

          <div className="liquid-glass rounded-2xl p-6 md:p-8">
            <AreaMap />
            <p className="text-center text-white/50 text-sm mt-4">
              Based in Hemingfield, serving Barnsley &amp; beyond
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
