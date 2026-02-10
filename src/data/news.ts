export interface NewsItem {
  id: string
  date: string
  title: string
  excerpt: string
  category: string
  imageUrl?: string
  externalUrl?: string
}

export const newsItems: NewsItem[] = [
  {
    id: 'guyana-hilton-partnership',
    date: '2025-12-15',
    title: 'Apex Group Advances Hilton Hotel & Resort Development in Georgetown, Guyana',
    excerpt:
      'The Apex Group continues to make significant progress on the landmark Hilton Hotel & Resort project in Georgetown, Guyana, partnering with leading international engineering and construction firms to deliver world-class hospitality infrastructure.',
    category: 'Infrastructure',
  },
  {
    id: 'guyana-energy-infrastructure',
    date: '2025-11-20',
    title: 'Apex Pursues Natural Gas Storage & Offloading Infrastructure in Guyana',
    excerpt:
      'As Guyana\'s energy sector experiences unprecedented growth, Apex Group is actively pursuing opportunities in NGL storage and offloading infrastructure, positioning the company at the center of the country\'s energy buildout.',
    category: 'Energy',
  },
  {
    id: 'deeptek-ai-partnership',
    date: '2025-10-08',
    title: 'Apex Healthcare Vertical Expands with AI Radiology Partnership',
    excerpt:
      'Apex Group\'s Healthcare Technology vertical is expanding its capabilities through a strategic partnership with DeepTek AI, bringing artificial intelligence-powered radiology diagnostics to markets across the Americas and beyond.',
    category: 'Healthcare',
  },
  {
    id: 'guyana-workforce-housing',
    date: '2025-09-15',
    title: 'Workforce Housing Development Planned for Guyana\'s Growing Economy',
    excerpt:
      'With Guyana\'s GDP growth outpacing global averages, Apex Group is developing residential and workforce housing solutions to meet the rapidly increasing demand driven by the country\'s energy and infrastructure boom.',
    category: 'Infrastructure',
  },
  {
    id: 'apex-petroleum-energy',
    date: '2024-01-12',
    title: 'Apex Petroleum & Energy Express Expands Operations',
    excerpt:
      'Apex Petroleum was established to deliver comprehensive products and services to the energy sector, expanding its footprint in petroleum distribution and energy logistics solutions.',
    category: 'Energy',
    externalUrl: 'https://www.apexgroupofcompanies.com/apex-petroleum-energy-express/',
  },
  {
    id: 'lutfi-hassan-guyana-cricket',
    date: '2024-06-29',
    title: 'Chairman Lutfi Hassan Meets with President Irfaan Ali at Providence Stadium',
    excerpt:
      'A productive day with President Irfaan Ali at the President\'s Suite during the India vs England cricket match at Providence Stadium, Georgetown, strengthening diplomatic and business ties between Apex Group and Guyana.',
    category: 'Government Relations',
    externalUrl:
      'https://www.apexgroupofcompanies.com/fabulous-day-with-president-irfaan-ali-at-the-presidents-suite-watching-the-india-vs-england-cricket-match-at-providence-stadium-georgetown/',
  },
  {
    id: 'lutfi-hassan-state-dinner',
    date: '2024-06-25',
    title: 'Official State Dinner: President Ali Hosts Global Leaders',
    excerpt:
      'H.E. President Mohammed Irfaan Ali hosted an official state dinner attended by Chairman Lutfi Hassan and global business leaders, reinforcing Guyana\'s position as a premier destination for international investment.',
    category: 'Government Relations',
    externalUrl:
      'https://www.apexgroupofcompanies.com/he-president-mohammed-irfaan-ali-hosts-an-official-state-dinner-for-hh-kamlesh-d-patel-daaji-on-tuesday-june-11th-at-the-state-house/',
  },
  {
    id: 'lutfi-hassan-housing-projects',
    date: '2024-06-22',
    title: 'Field Visit: Guyana Housing Projects with Government Officials',
    excerpt:
      'Chairman Lutfi Hassan conducted daylight field trips to evaluate housing projects in Guyana, accompanied by Minister Oneidge Walrond and government officials, reviewing infrastructure development progress.',
    category: 'Infrastructure',
    externalUrl:
      'https://www.apexgroupofcompanies.com/daylight-field-trip-with-cm-jackson-to-look-at-housing-projects-accompanied-by-min-oneidge-walrond-and-afternoon-meeting-the-president-british-high-commissioner-joined-the-co/',
  },
  {
    id: 'lutfi-hassan-global-indian',
    date: '2024-05-21',
    title: 'Lutfi Hassan: The Indian-American Mogul Turned Diplomat',
    excerpt:
      'Global Indian profiles Chairman Lutfi Hassan as a key supporter of democratic values and international diplomacy, highlighting his role as Honorary Consul General of Guyana to the Southwest United States.',
    category: 'Leadership',
    externalUrl:
      'https://www.apexgroupofcompanies.com/lutfi-hassan-the-indian-american-mogul-turned-diplomat-who-is-a-key-supporter-of-the-democratic-party/',
  },
  {
    id: 'lutfi-hassan-investment-prospects',
    date: '2024-05-21',
    title: 'Lutfi Hassan Extols Investment Prospects in Guyana',
    excerpt:
      'Chairman Lutfi Hassan speaks on the extraordinary investment opportunities emerging in Guyana, South America\'s newest oil-rich nation, positioning Apex Group as a bridge for international capital.',
    category: 'Energy',
    externalUrl:
      'https://www.apexgroupofcompanies.com/lutfi-hassan-extols-investment-prospects-in-new-oil-rich-s-americas-guyana/',
  },
  {
    id: 'gandhi-mandela-foundation',
    date: '2024-05-21',
    title: 'Entrepreneur Lutfi Hassan to Lead American Arm of Gandhi Mandela Foundation',
    excerpt:
      'The Gandhi Mandela Foundation announced Chairman Lutfi Hassan will lead its American operations, furthering the foundation\'s mission of promoting peace, education, and humanitarian values.',
    category: 'Leadership',
    externalUrl:
      'https://www.apexgroupofcompanies.com/entrepreneur-lutfi-hassan-to-lead-american-arm-of-gandhi-mandela-foundation/',
  },
]
