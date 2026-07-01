import { images } from '../assets/images'

export const siteContent = {
  company: {
    name: 'Domestic Goddesses Cleaning Services',
    shortName: 'Domestic Goddesses',
    tagline: 'Professional, Reliable, Local',
    description:
      'We offer a friendly and professional cleaning service in Barnsley and surrounding areas.',
    about:
      'We offer a friendly, professional cleaning service and expect every job that is undertaken to be of the highest standard.',
    copyright: 'Copyright 2025 Domestic Goddesses Cleaning Services',
  },

  contact: {
    phone: '01226 752217',
    mobile: '07990925959',
    email: 'emma.heeley@hotmail.co.uk',
    address: '5 Garden Grove, Hemingfield, S73 0PR, United Kingdom',
    addressShort: '5 Garden Grove, Hemingfield, Barnsley, S73 0PR',
  },

  navLinks: [
    { label: 'Home', href: '#home', active: true },
    { label: 'Our Services', href: '#services' },
    { label: 'Image Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact Us', href: '#contact' },
  ],

  whyChooseUs: [
    { icon: 'badge', text: 'No Sign Up Fees' },
    { icon: 'wallet', text: 'No Upfront Costs' },
    { icon: 'clock', text: '24hr Cancellation Notice' },
    { icon: 'banknote', text: 'Cash or Bank Transfer' },
  ],

  pricing: 'Only £15 p/h',

  trust: {
    heading: 'Full Insurance & Trusted',
    description:
      'We are fully insured and recognised for excellence in cleaning services.',
    badges: [
      { name: 'FSB', subtitle: 'Federation of Small Businesses', image: images.iconFsb },
      { name: 'Guild of Master Craftsmen', subtitle: 'Trusted Craftsman', image: images.iconGuild },
      { name: 'Three Best Rated', subtitle: 'Award Winner', image: images.iconThreeBest },
    ],
  },

  services: {
    eyebrow: 'View Our Services',
    heading: 'We have NO sign up fees, NO upfront costs.',
    body: `Only 24hrs notice is required for cancellations. We accept payments via Cash or Bank Transfer. (£15 p/h)

We cover the whole of Barnsley and surrounding areas, offering daily, weekly, and fortnightly cleans. We do have a minimum of a 1 hour booking policy, time increases in 30 min instalments after that.`,
  },

  areas: {
    heading: 'Areas We Cover',
    description:
      'Although the main office is based in Hemingfield, we cover all areas of Barnsley and some areas of Rotherham and Sheffield. Here are some areas to give you an idea — if your area isn\'t listed, just ask.',
    towns: [
      'Ardsley', 'Athersley', 'Barnsley Centre', 'Barugh Green', 'Billingley',
      'Birdwell', 'Bolton Upon Dearne', 'Brampton', 'Brierley', 'Carlton',
      'Cawthorne', 'Chapeltown', 'Cudworth', 'Darfield', 'Darton',
      'Dodworth', 'Elsecar', 'Goldthorpe', 'Great Houghton', 'Grimethorpe',
      'Hemingfield', 'Higham', 'Hoyland Common', 'Hoyland', 'Hoylandsawine',
      'Ingbirchworth', 'Jump', 'Lundwood', 'Monk Bretton', 'Notton',
      'Penistone', 'Pilley', 'Pogmoor', 'Redbrook', 'Royston',
      'Shafton', 'Silkstone', 'Stainborough', 'Staincross', 'Swinton',
      'Tankersley', 'Thurnscoe', 'Wath upon Dearne', 'Wentworth', 'West Melton',
      'Wilthorpe', 'Wombwell', 'Woolley Grange', 'Worsborough',
    ],
  },

  featureCards: [
    {
      title: 'What We Offer',
      description: 'Professional cleaning tailored to your home and schedule.',
      button: 'Read More',
      href: '#services',
      image: images.last1,
    },
    {
      title: 'Image Gallery',
      description: 'See our team in action and the results we deliver.',
      button: 'View Gallery',
      href: '#gallery',
      image: images.last2,
    },
    {
      title: 'Get In Touch',
      description: "We're here to help. Let's make your home sparkle.",
      button: 'Contact Us',
      href: '#contact',
      image: images.last3,
    },
  ],

  newsletter: {
    heading: 'Newsletter',
    description:
      'Keep up to date on the latest news by subscribing to our newsletter. Enter your e-mail address below to continue.',
  },

  footerLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Our Services', href: '#services' },
    { label: 'Image Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact Us', href: '#contact' },
  ],

  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
    { name: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
    { name: 'WhatsApp', href: 'https://wa.me/447990925959', icon: 'whatsapp' },
  ],

  images: {
    logo: images.logo,
    hero: images.homeBanner,
    services: images.secondBanner,
  },
}
