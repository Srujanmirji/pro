import useReducedMotion from '../useReducedMotion'
import { motion } from 'framer-motion'
import { SocialIcon, type SocialId } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub — Srujanmirji',
    href: 'https://github.com/Srujanmirji',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn — Srujan Mirji',
    href: 'https://www.linkedin.com/in/srujanmirji',
  },
  {
    id: 'x',
    label: 'X — @srujanmirji10',
    href: 'https://x.com/srujanmirji10',
  },
  {
    id: 'instagram',
    label: 'Instagram — @srujan_mirji',
    href: 'https://instagram.com/srujan_mirji',
  },
  {
    id: 'globe',
    label: 'Tanvo Tech — tanvo.in',
    href: 'https://www.tanvo.in/',
  },
  {
    id: 'email',
    label: 'Email — srujanmirji10@gmail.com',
    href: 'mailto:srujanmirji10@gmail.com',
  },
] as const

interface SkillGroup {
  category: string
  items: string[]
}

interface ResumeEntry {
  period: string
  place: string
  badge: { code: string; tone?: 'brass' | 'sage' }
  role?: string
  link?: string
  points?: string[]
  skills?: SkillGroup[]
  links?: readonly { id: SocialId; label: string; href: string }[]
}

const RESUME_ENTRIES: ResumeEntry[] = [
  {
    period: 'SEP 2024 – SEP 2028 (EXPECTED)',
    place: 'Jain College of Engineering & Technology',
    badge: { code: 'JC', tone: 'sage' },
    role: 'B.E. in Computer Science and Engineering · Hubballi, India',
    points: [
      'Building production AI products, full-stack platforms, and native mobile/macOS software alongside coursework.',
      'Core focus: Agentic AI systems, Product Management, System Design, and Full-Stack Engineering.',
    ],
  },
  {
    period: 'JAN 2026 – JUN 2026',
    place: 'GeeksforGeeks',
    badge: { code: 'GFG', tone: 'sage' },
    role: 'Campus Ambassador · Hubballi, India',
    points: [
      'Organized 3 hackathons and technical workshops across colleges, owning planning, college coordination, outreach, and on-day execution.',
      'Represented GeeksforGeeks as official campus ambassador, driving student participation across the campus community.',
    ],
  },
  {
    period: 'MAY 2026 – AUG 2026',
    place: 'AXILEX Group of Companies',
    badge: { code: 'AX', tone: 'brass' },
    role: "Developer's Team Intern · India",
    points: [
      'Supported the development team on product initiatives, converting requirements into deliverable tasks and tracking them through to release.',
      'Coordinated with team members to clarify scope, unblock issues, and keep project documentation current.',
    ],
  },
  {
    period: 'AUG 2026 – PRESENT',
    place: 'Tanvo Tech',
    badge: { code: 'TV', tone: 'brass' },
    role: 'Founder & Product Lead · Web Development Agency · Hubballi',
    link: 'https://www.tanvo.in/',
    points: [
      'Run a web development agency delivering websites and digital products, owning the full lifecycle from first conversation to launch and post-launch support.',
      'Own client discovery, requirements, scope, pricing, and delivery timelines across 4 client projects.',
      'Convert client requirements into written scopes, build plans, and release milestones, making scope-versus-timeline trade-off calls as projects move.',
      'Coordinate a team of 6 across design, build, and deployment as the single point of contact for clients.',
    ],
  },
  {
    period: 'TOOLKIT & OPEN CHANNELS',
    place: 'Capabilities & Links',
    badge: { code: 'SM', tone: 'sage' },
    role: 'Seeking AI Product Management & Technical PM Internships',
    skills: [
      {
        category: 'Product Management',
        items: [
          'Product Discovery',
          'PRDs & User Stories',
          'Roadmapping',
          'Sprint Planning',
          'KPI Definition',
          'Risk Tracking',
        ],
      },
      {
        category: 'AI & Agents',
        items: ['LangGraph', 'Multi-Agent Systems', 'LLM Apps', 'YOLOv8', 'TensorFlow Lite'],
      },
      {
        category: 'Engineering',
        items: [
          'TypeScript',
          'React / Next.js',
          'Python / FastAPI',
          'Java / Spring Boot',
          'Node.js',
          'Three.js',
          'PostgreSQL',
          'MongoDB',
        ],
      },
      {
        category: 'Tools & Methods',
        items: ['Agile / Scrum', 'Jira', 'Confluence', 'Linear / Notion', 'Figma', 'Docker'],
      },
    ],
    links: SOCIAL_LINKS,
  },
]

const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1] as const
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.72, ease: EASE } },
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  const reducedMotion = useReducedMotion()
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial={reducedMotion ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          <span
            className={entry.badge.tone === 'sage' ? 'tl-badge-chip is-sage' : 'tl-badge-chip'}
            aria-hidden="true"
          >
            {entry.badge.code}
          </span>
          <h3 className="tl-place">
            {entry.link ? (
              <a className="about-link" href={entry.link} target="_blank" rel="noopener noreferrer">
                {entry.place}
              </a>
            ) : (
              entry.place
            )}
          </h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.skills && (
          <motion.div className="tl-skills" variants={itemV}>
            {entry.skills.map((group) => (
              <div key={group.category} className="tl-skill-row">
                <span className="tl-skill-cat">{group.category}</span>
                <div className="tl-skill-tags">
                  {group.items.map((item) => (
                    <span key={item} className="tl-skill-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}
        {entry.links && (
          <motion.div className="tl-logos" variants={itemV}>
            {entry.links.map((l) => (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={l.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={l.label}
                title={l.label}
              >
                <SocialIcon id={l.id} />
              </a>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default function Resume() {
  const reducedMotion = useReducedMotion()
  return (
    <section className="resume" lang="en">
      <motion.div
        className="resume-header"
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <span className="resume-kicker">01 // Trajectory &amp; Execution</span>
        <h2 className="resume-title">Experience &amp; Stack</h2>
      </motion.div>
      <div className="timeline">
        {RESUME_ENTRIES.map((e, i) => (
          <Entry key={e.place} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
