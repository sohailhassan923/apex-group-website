import { HeartPulse, Zap, Shield } from 'lucide-react'

export interface Company {
  name: string
  description: string
}

export interface Vertical {
  slug: string
  title: string
  subtitle: string
  icon: typeof HeartPulse
  color: string
  accentBg: string
  accentText: string
  accentBorder: string
  overview: string
  solutions: string[]
  targetCustomers: string[]
  companies: Company[]
  caseStudies: string[]
}

export const verticals: Vertical[] = [
  {
    slug: 'healthcare-technology',
    title: 'Healthcare Technology',
    subtitle: 'Transforming Healthcare Through Innovation',
    icon: HeartPulse,
    color: 'emerald',
    accentBg: 'bg-emerald-500/10',
    accentText: 'text-emerald-400',
    accentBorder: 'border-emerald-500/30',
    overview:
      'Apex delivers cutting-edge healthcare solutions that improve patient outcomes, reduce costs, and expand access to quality care. From AI-powered diagnostics to comprehensive hospital management systems, our healthcare vertical leverages technology to transform how medical services are delivered worldwide.',
    solutions: [
      'AI-powered radiology and medical imaging diagnostics (DeepTek AI)',
      'Hospital technology infrastructure and process consulting',
      'Medical equipment, devices, and supplies distribution',
      'Personal protective equipment (PPE) procurement',
      'Healthcare IT solutions and software platforms',
      'Telehealth and remote diagnostics systems',
      'Quality healthcare delivery optimization',
    ],
    targetCustomers: [
      'Government healthcare facilities',
      'Private hospitals and clinic networks',
      'NGO health programs',
      'Military medical operations',
      'Emerging market health ministries',
    ],
    companies: [
      {
        name: 'Apex Hospital System',
        description:
          'Provides a wide range of services including quality healthcare solutions, reduced healthcare costs, decreased paperwork, and expanded access to affordable healthcare.',
      },
      {
        name: 'Apex Rx Solutions',
        description:
          'A progressing reseller of medical equipment, devices, and supplies throughout the world, catering to commercial, government, NGO, and private sector hospitals.',
      },
      {
        name: 'DeepTek AI',
        description:
          'AI-powered radiology and medical imaging platform delivering rapid, accurate diagnostic analysis. Transforming radiological workflows with artificial intelligence.',
      },
    ],
    caseStudies: [
      'Deployed AI radiology solutions reducing diagnostic turnaround by 60%',
      'Supplied medical equipment to government facilities across multiple continents',
      'Established telehealth frameworks for remote and underserved regions',
    ],
  },
  {
    slug: 'infrastructure-energy',
    title: 'Infrastructure & Energy',
    subtitle: 'Building the Foundation for Global Growth',
    icon: Zap,
    color: 'amber',
    accentBg: 'bg-amber-500/10',
    accentText: 'text-amber-400',
    accentBorder: 'border-amber-500/30',
    overview:
      'From natural gas infrastructure and virtual pipeline logistics to large-scale real estate development and global supply chain management, Apex\'s Infrastructure & Energy vertical delivers end-to-end solutions that power economic growth. With a strategic focus on Guyana and emerging markets, we are positioning our partners at the forefront of the global energy transition.',
    solutions: [
      'Natural gas infrastructure development',
      'Virtual pipeline / CNG / LNG logistics and distribution',
      'Energy conservation and green renewable energy solutions',
      'Real estate development and acquisition',
      'Large-scale construction and EPC partnerships',
      'Supply chain management and global procurement',
      'International trade and equipment logistics',
      'Oil and gas field supplies and equipment',
    ],
    targetCustomers: [
      'Energy companies and utilities',
      'Government infrastructure agencies',
      'Real estate developers and investors',
      'International development organizations',
      'Oil and gas operators',
      'Construction and EPC firms',
    ],
    companies: [
      {
        name: 'Apex Petroleum Energy Express',
        description:
          'Delivers comprehensive energy products and services, specializing in petroleum distribution and energy logistics solutions.',
      },
      {
        name: 'Apex Worldwide Logistics',
        description:
          'Global supply chain management and logistics provider serving defense forces, government organizations, and private sector clients across multiple continents.',
      },
      {
        name: 'Guyana Global Development',
        description:
          'Focused on infrastructure development, real estate, and strategic investment opportunities in Guyana, one of the world\'s fastest-growing economies.',
      },
      {
        name: '8th Wonder Holdings',
        description:
          'Strategic holding company managing diversified investments across energy, real estate, and infrastructure sectors.',
      },
      {
        name: 'Apex Joint Ventures',
        description:
          'Holding company offering and managing commercial real estate and investment opportunities for various establishments within the Apex Group.',
      },
      {
        name: 'Apex Merchant Services',
        description:
          'Financial services including credit card processing, payment terminals, and merchant solutions for businesses.',
      },
      {
        name: 'Apex Worldwide Insurance Group',
        description:
          'Expert financial planners providing assistance on investment growth, asset maintenance, and financial protection.',
      },
    ],
    caseStudies: [
      'Secured strategic partnerships for natural gas infrastructure in South America',
      'Managed multi-million dollar procurement operations across the Middle East',
      'Developed workforce housing and commercial real estate projects in emerging markets',
      'Established virtual pipeline logistics for remote energy distribution',
    ],
  },
  {
    slug: 'defense-security',
    title: 'Defense & Security Technology',
    subtitle: 'Protecting What Matters Most',
    icon: Shield,
    color: 'sky',
    accentBg: 'bg-sky-500/10',
    accentText: 'text-sky-400',
    accentBorder: 'border-sky-500/30',
    overview:
      'Apex provides advanced defense and security solutions to military forces, government agencies, and critical infrastructure operators worldwide. From anti-drone perimeter defense to marine and naval systems, our Defense & Security vertical delivers technology and equipment that protect assets, borders, and people.',
    solutions: [
      'Anti-drone and counter-UAS systems',
      'Perimeter security and surveillance technology',
      'Naval and marine defense systems',
      'Safety and security consulting',
      'Defense equipment procurement and supply',
      'Co-production, maintenance, and support for shipbuilding',
      'IT security and cybersecurity solutions',
      'Critical infrastructure protection',
    ],
    targetCustomers: [
      'Military and defense forces',
      'Government security agencies',
      'Border protection authorities',
      'Naval and maritime organizations',
      'Critical infrastructure operators',
      'Private security firms',
    ],
    companies: [
      {
        name: 'TIRO Systems',
        description:
          'Advanced defense and security technology provider specializing in cutting-edge protection systems and security solutions for government and military applications.',
      },
      {
        name: 'Atlas Marine & Defense LLC',
        description:
          'Provides co-production, maintenance, and support services related to shipbuilding, naval defense systems, and maritime security operations.',
      },
      {
        name: 'Apex Innovative Solutions (AIS)',
        description:
          'Designs innovative strategies and develops technology solutions across defense, security, and IT sectors, providing a broad range of services in various technologies.',
      },
      {
        name: 'TechnoIdentity America',
        description:
          'Advanced technology and identity solutions provider delivering software development, IT consulting, and digital transformation services.',
      },
    ],
    caseStudies: [
      'Deployed anti-drone perimeter defense systems for critical government facilities',
      'Supplied naval defense equipment to allied military forces',
      'Provided comprehensive security consulting for international infrastructure projects',
      'Delivered IT security solutions protecting sensitive government networks',
    ],
  },
]
