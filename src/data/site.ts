// Everything about you lives here. The pages read from this file.

export const site = {
  name: 'Alirrdys',
  role: 'Student of Computer Networking, Editor, Creative Developer',
  email: 'alirsyadrafa01@gmail.com',
  available: true,
  intro: 'I study computer networking, edit video, and build things for the web. Networks by day, timelines at night, always curious about how the pieces fit together.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/alirrdys' },
    { label: 'WhatsApp', href: 'https://wa.me/6289519653946' },
    { label: 'Instagram', href: 'https://instagram.com/alirrdys' },
  ],
  marquee: ['Computer networking', 'Video editing', 'Graphic design', 'Web development', 'Podcast production'],
}

export interface Project {
  slug: string
  title: string
  client: string
  category: string
  year: string
  cover: string
  tint: string
  summary: string
  role: string[]
  deliverables: string[]
  link?: string
  body: string[]
  size: 'large' | 'small'
}

export const projects: Project[] = [
  {
    slug: 'personal-portfolio',
    title: 'Personal Portfolio',
    client: 'Self-initiated',
    category: 'Website',
    year: '2026',
    cover: '/images/personal-portfolio.png',
    tint: '#e7dfca',
    summary: 'This site: one place for networking work, video edits and design pieces, without turning into three separate websites.',
    role: ['Design', 'Development'],
    deliverables: ['Responsive website', 'Layout and motion system', 'Deployed on a Worker'],
    body: [
      'I built this site for myself. The brief was simple: show networking work, video edits and design pieces in one place without looking like a CV, and keep it fast enough to open on a phone in class.',
      'The layout borrows from editorial print: one typeface, a cream page, forest ink and coral used sparingly. Every section is built from the same few pieces, which is why the whole site ships as a small static bundle.',
      'The hard part was not the code. It was deciding what to leave out.',
    ],
    size: 'large',
  },
  {
    slug: 'video-editing',
    title: 'Video Editor',
    client: 'Various clients',
    category: 'Editing',
    year: '2026',
    cover: '/images/video-editing.jpg',
    tint: '#dfe7dc',
    summary: 'Cutting school events, podcast episodes and short documentaries into something people actually finish watching.',
    role: ['Video editing', 'Colour', 'Sound'],
    deliverables: ['Event films', 'Podcast episodes', 'Short-form clips'],
    body: [
      'Most of my edits start as hours of footage from a phone on a tripod. The job is to find the twenty minutes with a story in them and cut everything else.',
      'I work in Premiere Pro with a simple structure: assembly, rough cut, then a pass where I only listen to the audio. Titles stay minimal so the footage carries the piece.',
      'Deliverables are a master file, a vertical cut for socials, and the project file, so the footage can be reused later.',
    ],
    size: 'small',
  },
  {
    slug: 'podcast-production',
    title: 'Podcast & Cameraman',
    client: 'Ruang Sinyal Podcast',
    category: 'Production',
    year: '2025',
    cover: '/images/podcast.jpg',
    tint: '#efe5d1',
    summary: 'Recording a two-camera podcast setup: framing, audio levels and the boring parts that make an episode usable in the edit.',
    role: ['Camera', 'Audio', 'Production'],
    deliverables: ['Two-camera recording', 'Audio capture', 'Synced footage'],
    body: [
      'I run camera and audio for a small podcast. Two cameras for wide and close, a condenser mic per host, and a checklist taped to the table so nobody records forty minutes without sound.',
      'Everything is recorded flat and synced later, which keeps the edit fast and leaves the colour work for whoever wants it.',
      'The part I like most is the setup: cables labelled, levels checked, nothing left to fix in post.',
    ],
    size: 'small',
  },
  {
    slug: 'poster-design',
    title: 'Poster Design',
    client: 'School events and local businesses',
    category: 'Poster',
    year: '2025',
    cover: '/images/poster.jpg',
    tint: '#e8dfca',
    summary: 'A set of printed posters for school events and small local businesses, built from a small grid and a lot of restraint.',
    role: ['Graphic design', 'Layout'],
    deliverables: ['Poster series', 'Print-ready files', 'Social crops'],
    body: [
      'These started as class event posters. One grid, one or two type sizes, and a palette that still works when it is printed on cheap paper.',
      'The rule for every poster: readable from three metres. If the headline does not read at that distance, the rest does not matter.',
      'Files go out ready to print with bleed, plus square and story crops for the group chats.',
    ],
    size: 'large',
  },
  {
    slug: 'network-configuration',
    title: 'Network Configuration',
    client: 'School lab and small offices',
    category: 'Configuration',
    year: '2026',
    cover: '/images/mikrotik.jpg',
    tint: '#d9e0d7',
    summary: 'Configuring MikroTik routers for labs and small offices: address plans, DHCP, firewalls and a network that survives a power cut.',
    role: ['Routing', 'MikroTik', 'Troubleshooting'],
    deliverables: ['Router configuration', 'Address plan', 'Documentation'],
    body: [
      'Most of the work is the same job repeated: one router, a few switches, a lab full of machines and someone who needs the internet back before the next class.',
      'I build the address plan first, then DHCP, NAT and a firewall that blocks what it should without blocking the printer. Queues and bandwidth limits keep one big download from eating the whole connection.',
      'Every setup ends with an exported configuration and a short document, so the next person does not have to guess.',
    ],
    size: 'small',
  },
  {
    slug: 'debian-server',
    title: 'Debian Server',
    client: 'Self-hosted lab',
    category: 'Configuration',
    year: '2025',
    cover: '/images/debian.jpg',
    tint: '#f4dbd0',
    summary: 'A small Debian server for file sharing, a web page and remote access, built from a bare install and kept boring on purpose.',
    role: ['Linux', 'Networking', 'Services'],
    deliverables: ['Debian install', 'Samba and SSH', 'Backup routine'],
    body: [
      'A spare machine, a Debian netinst image and one evening. The goal was a server I could reach from the lab and use to hand files to classmates without a USB stick.',
      'Static addressing, SSH keys instead of passwords, Samba for shared folders, and a cron job that copies everything worth keeping to a second disk.',
      'It is not clever. It is documented, it survives reboots, and I can rebuild it in an hour if I break it.',
    ],
    size: 'small',
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const services = [
  {
    title: 'Websites',
    body: 'Small sites, landing pages and portfolios, designed and built. Fast, responsive, and easy to keep updated without me.',
  },
  {
    title: 'Video editing',
    body: 'Event films, podcast episodes and short-form clips. Assembly, rough cut, colour, sound, and a vertical version for socials.',
  },
  {
    title: 'Graphic design',
    body: 'Posters, social templates and simple identity work. One grid, readable type, and files that are ready to print.',
  },
]

export const experience = [
  { period: '2025', title: 'Editor and cameraman', detail: 'Rodja TV, Indonesian dakwah television channel' },
]

export const realWork = [
  {
    title: 'Ramadhan series, edited',
    detail: 'Cut, subtitled and mixed by me in Premiere Pro. This is the edit I am most proud of so far.',
    image: '/images/real-work-editing.jpg',
    href: 'https://www.youtube.com/live/dCvxHAP6JVs?si=iIMtP7sdgw5xBKxw',
    alt: 'Editing timeline for the Ramadhan episode, opened in Premiere Pro',
  },
  {
    title: 'Podcast & cameraman',
    detail: 'From my podcast project: two cameras, lighting and audio on set, then handed over as ready-to-cut footage.',
    image: '/images/real-work-podcast.jpg',
    href: 'https://www.youtube.com/live/Q45bjM5a7ik?si=dqW_XySv0XNRhw4F',
    alt: 'Podcast studio set up with softbox lights and two cameras',
  },
]
