import { Phone, MapPin, Mail } from 'lucide-react'
import { siteContent } from '../data/content'

const items = [
  {
    icon: Phone,
    label: 'Call Us',
    value: siteContent.contact.phone,
    href: `tel:${siteContent.contact.phone.replace(/\s/g, '')}`,
  },
  {
    icon: MapPin,
    label: 'Our Location',
    value: siteContent.contact.addressShort,
    href: '#areas',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: siteContent.contact.email,
    href: `mailto:${siteContent.contact.email}`,
  },
]

export default function ContactBar() {
  return (
    <section className="relative z-10 -mt-8 md:-mt-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-4 md:gap-6">
        {items.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="glass-card p-5 md:p-6 flex items-start gap-4 hover:border-gold/30 transition-colors group"
          >
            <span className="flex items-center justify-center w-12 h-12 rounded-xl liquid-glass text-gold shrink-0 group-hover:border-gold/40 transition-colors">
              <item.icon size={22} />
            </span>
            <div>
              <p className="text-sm font-semibold text-gold mb-1">{item.label}</p>
              <p className="text-white/80 text-sm leading-relaxed">{item.value}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
