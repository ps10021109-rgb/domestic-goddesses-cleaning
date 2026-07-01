import { images } from '../assets/images'

const sizeMap = {
  header: 'h-24 sm:h-28 md:h-32 lg:h-36 xl:h-[152px]',
  footer: 'h-20 md:h-24',
  default: 'h-16 md:h-20',
}

export default function Logo({ className = '', variant = 'default' }) {
  const sizeClass = sizeMap[variant] || sizeMap.default

  return (
    <a
      href="#home"
      className={`block ${className}`}
      aria-label="Domestic Goddesses Cleaning Services — Home"
    >
      <img
        src={images.logo}
        alt="Domestic Goddesses Cleaning Services"
        className={`${sizeClass} w-auto object-contain`}
      />
    </a>
  )
}
