import useReducedMotion from './useReducedMotion'
import { lazy, Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import * as THREE from 'three'
import NoiseOverlay from './ui/NoiseOverlay'
import Resume from './ui/Resume'
import Works from './ui/Works'
import LoadingScreen from './ui/LoadingScreen'
import { GitHubIcon, GlobeIcon, LinkedInIcon, MailIcon } from './ui/SocialIcons'
import { useStore } from './store'

const Scene = lazy(() => import('./scene/Scene'))

function Backdrop() {
  const setActive = useStore((s) => s.setActive)
  return (
    <mesh position={[0, 0, -40]} onClick={() => setActive(null)}>
      <planeGeometry args={[600, 300]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  )
}

const HERO_COPY = {
  eyebrow: 'AI Product Manager Intern · Technical PM',
  title: 'Srujan Mirji',
  summary:
    'Computer Science undergraduate & product builder taking AI products from idea to shipped. Runs Tanvo Tech (team of 6, 4 client launches end-to-end) while engineering multi-agent AI, mission-control consoles, marketplaces, and native apps.',
}

function Hero({ cueOpacity }: { cueOpacity: MotionValue<number> }) {
  return (
    <section className="hero">
      <div className="about">
        <div className="about-intro">
          <div className="about-eyebrow">
            <span className="about-eyebrow-dot" aria-hidden="true" />
            <span>{HERO_COPY.eyebrow}</span>
          </div>
          <h1 className="about-title">
            {HERO_COPY.title}
          </h1>
          <p className="about-body">
            {HERO_COPY.summary}
          </p>
          <div className="about-actions">
            <a
              className="about-pill is-primary"
              href="https://github.com/Srujanmirji"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>
            <a
              className="about-pill"
              href="https://www.linkedin.com/in/srujanmirji"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
            <a
              className="about-pill"
              href="https://www.tanvo.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GlobeIcon />
              <span>Tanvo Tech</span>
            </a>
            <a className="about-pill" href="mailto:srujanmirji10@gmail.com">
              <MailIcon />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>

      <motion.div className="scroll-cue" style={{ opacity: cueOpacity }} aria-hidden="true">
        <span className="scroll-cue-label">Scroll to explore</span>
        <span className="scroll-cue-track">
          <span className="scroll-cue-dot" />
        </span>
      </motion.div>
    </section>
  )
}

export default function App() {
  const reducedMotion = useReducedMotion() === true
  const { scrollY } = useScroll()
  const worksRef = useRef(null)
  const { scrollYProgress: worksProgress } = useScroll({
    target: worksRef,
    offset: ['start end', 'start center'],
  })
  const fogBg = useTransform(
    worksProgress,
    [0, 1],
    ['rgba(16, 32, 28, 0)', 'rgba(16, 32, 28, 0.56)']
  )
  const scrimOpacity = useTransform(scrollY, [0, 520], [0, 0.55])
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0])
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const railOpacity = useTransform(scrollY, [vh * 0.5, vh * 1.1], [0, 1])
  const heroChromeOpacity = useTransform(scrollY, [0, 280], [1, 0])

  return (
    <>
      <LoadingScreen />

      <div className="scene-bg">
        <Canvas
          shadows={{ type: THREE.PCFShadowMap }}
          dpr={[1, 1.5]}
          camera={{ position: [0, 5, 19], fov: 39, near: 0.1, far: 500 }}
          gl={{
            antialias: false,
            stencil: false,
            depth: true,
            toneMapping: THREE.ACESFilmicToneMapping,
          }}
        >
          <color attach="background" args={['#0a1512']} />
          <Suspense fallback={null}>
            <Backdrop />
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      <motion.div className="scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />
      <motion.div className="stage-fog" style={{ background: fogBg }} aria-hidden="true" />
      <motion.div className="glass-rail" style={{ opacity: railOpacity }} aria-hidden="true" />

      <motion.div className="hero-chrome" style={{ opacity: heroChromeOpacity }} aria-hidden="true">
        <div className="hero-frame" />
        <span className="hero-mark tl">+</span>
        <span className="hero-mark tr">+</span>
        <span className="hero-mark bl">+</span>
        <span className="hero-mark br">+</span>
        <div className="hero-meta hm-tl">
          <span className="hm-name">Srujan Mirji</span>
          <span className="hm-sub">AI PM · Product Builder</span>
        </div>
        <div className="hero-meta hm-tr">Portfolio — 2026</div>
        <div className="hero-meta hm-bl">Code × Product × Intelligence</div>
        <div className="hero-meta hm-right">Hubballi, India</div>
      </motion.div>

      {!reducedMotion && <NoiseOverlay />}

      <main className="content">
        <Hero cueOpacity={cueOpacity} />
        <Resume />
        <Works innerRef={worksRef} />
      </main>
    </>
  )
}
