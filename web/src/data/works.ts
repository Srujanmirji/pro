export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  repo?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksCopy {
  title: string
  closeLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  repoLabel: string
  detailPlaceholder: string
  phImageLabel: string
  sections: WorkSection[]
}

export const WORKS: WorksCopy = {
  title: 'Selected Works',
  closeLabel: 'Close',
  hint: 'Keep scrolling',
  awardsLabel: 'Highlight',
  visitLabel: 'Live Demo',
  repoLabel: 'GitHub Repo',
  detailPlaceholder: 'Detailed product & engineering breakdown coming soon.',
  phImageLabel: 'Architecture Preview',
  sections: [
    {
      id: 'ai',
      no: '01',
      title: 'Agentic AI & Intelligence',
      tagline: 'Multi-Agent Systems · LangGraph · Human-in-the-Loop',
      items: [
        {
          name: 'AegisAI — Multi-Agent AI Copilot',
          meta: 'LangGraph · WebGL',
          tags: ['6 Agents', 'FastAPI'],
          link: 'https://aegis-ai-bay.vercel.app',
          repo: 'https://github.com/Srujanmirji/aegisAI',
          slug: 'aegis-ai',
        },
        {
          name: 'AuditLoop (MineArena) — SEC 10-K Auditor',
          meta: '96.6% Accuracy',
          tags: ['0 Wrong Auto-Approvals', '24/24 E2E'],
          repo: 'https://github.com/Srujanmirji/MINEARENA',
          slug: 'audit-loop',
        },
        {
          name: 'VAJRA (वज्र) — Convective Nowcasting',
          meta: 'SIH 2026 · NCMRWF',
          tags: ['0–6h Forecast', 'MoES'],
          link: 'https://vajra-ivory.vercel.app/console',
          repo: 'https://github.com/Srujanmirji/VAJRA',
          slug: 'vajra',
        },
        {
          name: 'MEGHA-DRISHTI — Extreme Weather AI',
          meta: '5km Downscaling',
          tags: ['IMD / NCMRWF', 'Next.js'],
          link: 'https://sih-phi-ashy.vercel.app',
          repo: 'https://github.com/Srujanmirji/MEGHA-DRISHTI',
          slug: 'megha-drishti',
        },
      ],
      footer: 'Product Discovery · Agent Orchestration · Human-in-the-Loop · Mission-Control Consoles',
    },
    {
      id: 'platforms',
      no: '02',
      title: 'Product Platforms',
      tagline: '0→1 Scoping · Marketplaces · Analytics',
      items: [
        {
          name: 'SkillSwap — P2P Skill Marketplace',
          meta: 'Time-Credit Economy',
          tags: ['Next.js 15', 'MongoDB'],
          link: 'https://codewick-mauve.vercel.app',
          repo: 'https://github.com/Srujanmirji/Codewick',
          slug: 'skill-swap',
        },
        {
          name: 'SubTracker — Subscription Management',
          meta: 'Budget & Settlement',
          tags: ['React', 'Node.js', 'MySQL'],
          slug: 'sub-tracker',
        },
        {
          name: 'EVONE — EV Comparison Ecosystem',
          meta: 'Savings Engine',
          tags: ['TypeScript', 'Web Platform'],
          repo: 'https://github.com/Srujanmirji/EV_ONE',
          slug: 'ev-one',
        },
        {
          name: 'CampusHR JCET — Faculty & HR Ops',
          meta: 'HOD Approval Flow',
          tags: ['TypeScript', 'Institutional'],
          repo: 'https://github.com/Srujanmirji/CampusHR_JCET',
          slug: 'campus-hr',
        },
      ],
      footer: 'PRDs · Cold-Start Trust Design · KPI Framing · End-to-End Delivery',
    },
    {
      id: 'native',
      no: '03',
      title: 'Native, Mobile & 3D Web',
      tagline: 'On-Device CV · Swift 6 · Spatial Reconstruction',
      items: [
        {
          name: 'Smart Vision Assist — Offline Accessibility',
          meta: 'YOLOv8 + TFLite',
          tags: ['Kotlin', '30 FPS', 'Zero Cloud'],
          repo: 'https://github.com/Srujanmirji/SmartVisionAssist',
          slug: 'smart-vision-assist',
        },
        {
          name: 'LiveWall — Native macOS Wallpaper Engine',
          meta: 'Apple Silicon',
          tags: ['Swift 6', 'SwiftUI', 'AVFoundation'],
          link: 'https://live-wall-mauve.vercel.app',
          repo: 'https://github.com/Srujanmirji/LiveWall',
          slug: 'live-wall',
        },
        {
          name: 'Vision3D — Photo-to-GLB/USDZ Pipeline',
          meta: 'TripoSR + AR',
          tags: ['Three.js', 'FastAPI'],
          link: 'https://vision3d-sigma.vercel.app',
          repo: 'https://github.com/Srujanmirji/Vision3D',
          slug: 'vision-3d',
        },
      ],
      footer: 'Kotlin · CameraX · TensorFlow Lite · Swift 6 · AppKit · TripoSR · Three.js',
    },
    {
      id: 'agency',
      no: '04',
      title: 'Agency & Leadership',
      tagline: 'Tanvo Tech · Team of 6 · 4 Client Launches',
      items: [
        {
          name: 'Tanvo Tech — Web Development Agency',
          meta: 'Founder & Product Lead',
          tags: ['4 Client Projects', 'Team of 6'],
          link: 'https://www.tanvo.in/',
          repo: 'https://github.com/Srujanmirji/tanvo',
          slug: 'tanvo-tech',
        },
        {
          name: 'AXILEX Group — Product Delivery Intern',
          meta: 'May – Aug 2026',
          tags: ['Scoping', 'Release Tracking'],
          slug: 'axilex-intern',
        },
        {
          name: 'GeeksforGeeks — Campus Ambassador',
          meta: '3 Hackathons',
          tags: ['Workshops', 'Community Ops'],
          slug: 'gfg-ambassador',
        },
      ],
      awards: ['4 Shipped Client Products', 'Team of 6', '3 College Hackathons'],
      footer: 'Agile · Scrum · Jira · Confluence · Notion · Figma · Stakeholder Management',
    },
  ],
}

export const SECTION_COVERS: Record<string, string> = {
  ai: `${import.meta.env.BASE_URL}works/covers/ai.svg`,
  platforms: `${import.meta.env.BASE_URL}works/covers/platforms.svg`,
  native: `${import.meta.env.BASE_URL}works/covers/native.svg`,
  agency: `${import.meta.env.BASE_URL}works/covers/agency.svg`,
}
