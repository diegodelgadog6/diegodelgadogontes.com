import './App.css'
import { motion, useReducedMotion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import { useState, useRef, useCallback, useEffect } from 'react'
import { LuUniversity } from 'react-icons/lu'
import { FaComputer, FaLocationDot, FaLink, FaGithub, FaLinkedin, FaXTwitter, FaInstagram, FaYoutube, FaSteam, FaRegFileLines, FaCodeFork } from 'react-icons/fa6'
import { RiGitRepositoryFill } from 'react-icons/ri'
import { TiSocialAtCircular } from 'react-icons/ti'
import { IoIosMail } from 'react-icons/io'
import { LANGS, ui, getInitialLang, saveLang } from './i18n'

/* ───────── animation variants ───────── */
const revealVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.97, filter: 'blur(14px)' },
  visible: {
    opacity: 1, y: 0, scale: 1, filter: 'blur(0px)',
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
  },
}

const staggerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
}

const MotionSection = motion.section
const MotionDiv = motion.div

/* ───────── Floating Particles ───────── */
function Particles() {
  const particles = useRef(
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.4 + 0.1,
    }))
  ).current

  return (
    <div className="particles-container" aria-hidden="true">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

/* ───────── Aurora Background ───────── */
function AuroraBackground() {
  return (
    <div className="aurora-container" aria-hidden="true">
      <div className="aurora aurora-1" />
      <div className="aurora aurora-2" />
      <div className="aurora aurora-3" />
    </div>
  )
}

/* ───────── Scroll Progress Bar ───────── */
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })
  return <motion.div className="scroll-progress" style={{ scaleX }} />
}

/* ───────── Magnetic Button ───────── */
function MagneticButton({ children, onClick, className, type }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 150, damping: 15 })
  const springY = useSpring(y, { stiffness: 150, damping: 15 })

  const handleMouse = useCallback((e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.3)
  }, [x, y])

  const reset = useCallback(() => { x.set(0); y.set(0) }, [x, y])

  return (
    <motion.button
      ref={ref}
      className={className}
      onClick={onClick}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.95 }}
      type={type || 'button'}
    >
      {children}
    </motion.button>
  )
}

/* ───────── 3D Tilt Card ───────── */
function TiltCard({ children, className }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 })

  const handleMouse = useCallback((e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }, [x, y])

  const reset = useCallback(() => { x.set(0); y.set(0) }, [x, y])

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
    >
      {children}
    </motion.div>
  )
}

/* ───────── Language switcher ───────── */
function LanguageSwitcher({ lang, onChange, label }) {
  return (
    <div className="lang-switch" role="group" aria-label={label}>
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          className={`lang-btn${l.code === lang ? ' is-active' : ''}`}
          aria-pressed={l.code === lang}
          title={l.name}
          lang={l.code}
          onClick={() => onChange(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}

// Picks the current language from a string or an { en, es, fr } object.
const localize = (value, lang) => (typeof value === 'string' ? value : value[lang] ?? value.en)

/* ───────── ASCII art (GitHub README) ───────── */
const asciiArt = [
  '                                 .-##*=:..',
  '                                 :*@%@@#*##+:..',
  '                                .=%+::.:*%@@%**#*-..',
  '                                .*#-@@@@@*-..=#@@@#+*%*:.',
  '                               .=%+=@@@@@@@@@@%=:.:*%@@@#+##=:',
  '                               .+*-@@@@@@@@@@@@@@@@%+:.:=#@@@%*+#*-.',
  '                              .=%==@@@@@@@@@@@@@@@@@@@@%#*-::-*%@%%#++*=:.',
  '                              .+#-%@@@@@@@@@@@@@@@@@@@@@@@@@@#*=::-+%@@%#**:',
  '                             .+%+=@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%*=::%+%*+',
  '                             .+%:%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@==#*#%:',
  '                            .+%+-@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@*:#+%#+.',
  '                            .+%:%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@-=#*#%:',
  '                            =%+-@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@*:#+%#+.',
  '                           .+%:%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@=+#*#%:',
  '                           +@*-@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@*-#+%%=.',
  '                          .+@.*%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@=+*##%:',
  '                        ..@%%@%-..=@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@*-#*#%=.',
  '                    .#%::#*=%-#-@@@+..=@@@@@@@@@@@@@@@@@@@@@@@@@@=+*###:',
  '               .+#-:++%*=@@@@=%+%*=*#@%*:.:#@@@@@@@@@@@@@@@@@@@@*-#*#%=.',
  '          .=#=:===#@+%%+@%-%=@%=%*+##%*+*@%#:.:=@@@@@@@@@@@@@@@%-+*##*:',
  '      -*+:===%%%**%@%%=%%%@=@%@@#*@%%++#*#+**%%#=.:-%@@@@@@@@@@*-##*%=.',
  ' :*+=%##@@@@@%#*%@*#**@%=%=@@+%*@@%#*#@**###+#**+@@#+.:-+@@@@@%-=*#%*:',
  '#=*@@@@@@@@@@@@@@#%#*%##%*%%#%**%#%%#%#%#+#%%#=*#**+*#@#+-.-+%*-*##%-',
  '%*@###%@@@@@@@@@%%#%%%+##@%#%+@@#*#%@##*#@#**#@@**+##+#+##@#+-.+*#%+:',
  '.+**%%%#%%@@%*#@@@@@@@@@##+%#@%*#%%##%@@%*##@#**#%@**%**##++*%@%%##=',
  '   .-**#%%%#%*==*%@@@@@@@@@@#*+%%@##%%#*%%%###%#%*##@#%*#***+=:--**:',
  '       :+**%%@###+==#%@@@@@@@@%#+*%*%@***#@%###@@@%##@%+#=-.:=%%#+:',
  '          .-**#%@%*%#=-+#@%%*%@@@@@@**#@@#+#%@%@+#@#*==::=#@@%#+:',
  '              :+*+%@@##%#%@@@@@@@@@@@@@%*#@@#**@@#+-:-#@@%##*-.',
  '                 .=#**@@%+%@@@@@@@@@@@@@@@@%+%++::*@@@%*#=.',
  '                     :*%+%@@#+@@@@@@@@@@@@@@*-*@@@@*%*:',
  '                        .-%#+@@%**@@@@@@@**%@@@###-.',
  '                           .:+%**@@#*#@@@@@##%+:.',
  '                              ..-*#*%@@%#%*-.',
  '                                  .:+##=:.',
].join('\n')

/* ───────── data: README "neofetch" lines ───────── */
// Mirrors diego-terminal.svg in github.com/diegodelgadog6/diegodelgadog6.
// `tag` is the highlighted hashtag shown after the value.
const readmeLines = [
  { key: 'OS', value: 'Bazzite, Windows 11' },
  { key: 'Uptime', value: '20 years old' },
  { key: 'Host', value: 'Tecnológico de Monterrey', tag: '#GDL' },
  { key: 'Kernel', value: 'CS & Technology Student', tag: '#ITC' },
  { key: 'IDE', value: 'Cursor, VSCode' },
  { spacer: true },
  { key: 'Languages.Code', value: 'Python, C++, C#, JS' },
  { key: 'Frontend', value: 'React, Tailwind CSS, Vite' },
  { key: 'Backend', value: 'Node.js, Express, Flask, FastAPI' },
  { key: 'Data', value: 'PostgreSQL, MySQL, MQTT, Socket.IO' },
  { key: 'Tools', value: 'Git, Unity, Vercel, Railway' },
  { key: 'Languages.Human', value: 'Spanish, English' },
]

/* ───────── data: pinned repos (exactly as on GitHub) ───────── */
const langColors = {
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  'C#': '#178600',
  Dart: '#00B4AB',
}

// Same projects and order as the pins on github.com/diegodelgadog6.
// `repos` lists every GitHub repo of the project (UI and backend when they live apart).
// `title` and `description` are either a plain string (same in every language) or { en, es, fr }.
const pinnedRepos = [
  {
    title: 'Jalisco Cómo Vamos',
    lang: 'Dart',
    stars: 1,
    description: {
      en: 'Flutter mobile app for exploring the 2026 Guadalajara Metro Area Youth Well-being Survey: comparisons by dimension, a survey for the Tec community, AI and voice queries, and Stripe donations. Supabase backend.',
      es: 'App móvil en Flutter para explorar la Encuesta de Bienestar de Jóvenes del AMG 2026: comparativas por dimensión, encuesta para la comunidad Tec, consultas con IA y voz, y donativos con Stripe. Backend en Supabase.',
      fr: "Application mobile Flutter pour explorer l'Enquête sur le bien-être des jeunes de la zone métropolitaine de Guadalajara 2026 : comparaisons par dimension, enquête pour la communauté du Tec, requêtes par IA et à la voix, et dons via Stripe. Backend Supabase.",
    },
    repos: [
      { label: 'GitHub', name: 'CamilaDiazG/Jalisco_Como_Vamos', url: 'https://github.com/CamilaDiazG/Jalisco_Como_Vamos' },
    ],
  },
  {
    title: {
      en: 'INE Multi-Agent Simulation',
      es: 'Simulación Multiagente INE',
      fr: 'Simulation multi-agents INE',
    },
    lang: 'Python',
    stars: 2,
    forks: 1,
    description: {
      en: 'Discrete-event simulation of a Mexican polling station with Python/Mesa, Flask and Unity.',
      es: 'Simulación de eventos discretos de una casilla electoral mexicana con Python/Mesa, Flask y Unity.',
      fr: "Simulation à événements discrets d'un bureau de vote mexicain avec Python/Mesa, Flask et Unity.",
    },
    repos: [
      { label: 'GitHub', name: 'Karlocc86/challenge-multiagent-modelation', url: 'https://github.com/Karlocc86/challenge-multiagent-modelation' },
    ],
  },
  {
    title: 'PaniniXchange',
    lang: 'JavaScript',
    description: {
      en: "The 2026 World Cup collector's social network — connects nearby collectors to trade Panini stickers. Built with React 19, Vite and Tailwind CSS.",
      es: 'La red social del coleccionista del Mundial 2026 — conecta coleccionistas cercanos para intercambiar cromos Panini. Interfaz en React 19, Vite y Tailwind CSS.',
      fr: 'Le réseau social des collectionneurs de la Coupe du monde 2026 — met en relation des collectionneurs proches pour échanger des vignettes Panini. Interface en React 19, Vite et Tailwind CSS.',
    },
    repos: [
      { label: 'GitHub', name: 'paninixchange', url: 'https://github.com/diegodelgadog6/paninixchange' },
    ],
    demoUrl: 'https://paninixchange.diegodelgadogontes.com',
  },
  {
    title: 'Kueski Smart Widget',
    lang: 'JavaScript',
    description: {
      en: 'Browser extension (Manifest V3) that works as a financial assistant — coupons, balance and more while you browse.',
      es: 'Extensión de navegador (Manifest V3) que actúa como asistente financiero — cupones, saldo y más mientras navegas.',
      fr: "Extension de navigateur (Manifest V3) qui sert d'assistant financier — coupons, solde et plus pendant la navigation.",
    },
    repos: [
      { label: 'GitHub', name: 'kueski-extension', url: 'https://github.com/diegodelgadog6/kueski-extension' },
    ],
  },
  {
    title: 'Ampel Intelligence',
    lang: 'Python',
    description: {
      en: 'Real-time IoT monitor for urban traffic and air quality. ESP32 + Raspberry Pi + MQTT + Flask + MySQL, with a live web viewer.',
      es: 'Monitor IoT de tráfico urbano y calidad del aire en tiempo real. ESP32 + Raspberry Pi + MQTT + Flask + MySQL, con visor web en vivo.',
      fr: "Moniteur IoT du trafic urbain et de la qualité de l'air en temps réel. ESP32 + Raspberry Pi + MQTT + Flask + MySQL, avec une visualisation web en direct.",
    },
    repos: [
      { label: 'GitHub', name: 'AmpelIntelligence', url: 'https://github.com/diegodelgadog6/AmpelIntelligence' },
    ],
  },
  {
    title: 'Chatify',
    lang: 'JavaScript',
    description: {
      en: 'Real-time messaging app: React frontend and a backend with Express, Socket.IO and PostgreSQL.',
      es: 'App de mensajería en tiempo real: interfaz en React y backend con Express, Socket.IO y PostgreSQL.',
      fr: 'Application de messagerie en temps réel : interface en React et backend avec Express, Socket.IO et PostgreSQL.',
    },
    repos: [
      { label: 'UI', name: 'chatify-app', url: 'https://github.com/diegodelgadog6/chatify-app' },
      { label: 'Backend', name: 'Server-chatify', url: 'https://github.com/diegodelgadog6/Server-chatify' },
    ],
    demoUrl: 'https://chatify.diegodelgadogontes.com',
  },
]

/* ───────── data: social links ───────── */
const socialLinks = [
  { href: 'https://drive.google.com/file/d/1oGO1i1RS6KcUBaLXBLDX3s0JRxcOZVnQ/view?usp=sharing', Icon: FaRegFileLines, labelKey: 'resume' },
  { href: 'https://github.com/diegodelgadog6', Icon: FaGithub, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/diegodelgadog6', Icon: FaLinkedin, label: 'LinkedIn' },
  { href: 'mailto:diegodelgadog1@gmail.com', Icon: IoIosMail, labelKey: 'email' },
  { href: 'https://x.com/diegodelgadog6', Icon: FaXTwitter, label: 'X' },
  { href: 'https://instagram.com/diegodelgadog6', Icon: FaInstagram, label: 'Instagram' },
  { href: 'https://youtube.com/@diegodelgadog6', Icon: FaYoutube, label: 'YouTube' },
  { href: 'https://steamcommunity.com/id/diegodelgadog6', Icon: FaSteam, label: 'Steam' },
]

/* ═══════════════════════ MAIN APP ═══════════════════════ */
function App() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  // status: null | 'sent' | 'error'
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)
  const [lang, setLang] = useState(getInitialLang)
  const shouldReduceMotion = useReducedMotion()
  const t = ui[lang]

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const changeLang = (code) => {
    setLang(code)
    saveLang(code)
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSendEmail = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus(null)
    try {
      const response = await fetch('/api/server', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (response.ok) {
        setStatus('sent')
        setFormData({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setStatus(null), 3000)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <Particles />
      <AuroraBackground />
      <ScrollProgress />
      <LanguageSwitcher lang={lang} onChange={changeLang} label={t.language} />

      <main>
        {/* ═══════════ PROFILE + README ═══════════ */}
        <MotionSection
          id="top"
          className="profile"
          initial={shouldReduceMotion ? false : 'hidden'}
          animate="visible"
          variants={staggerVariants}
        >
          {/* Left: identity card (GitHub sidebar) */}
          <MotionDiv className="id-card" variants={revealVariants}>
            <div className="id-avatar">
              <img src="/assets/avatar.png" alt="Diego Delgado" />
            </div>
            <h1 className="id-name">Diego Alejandro Delgado Gontes</h1>
            <p className="id-handle">diegodelgadog6 · {t.pronouns}</p>
            <p className="id-bio">
              <FaComputer className="id-bio-icon" /> {t.bio}
            </p>
            <ul className="id-meta">
              <li><LuUniversity className="id-meta-icon" /> Tecnológico de Monterrey · Campus Guadalajara</li>
              <li><FaLocationDot className="id-meta-icon" /> {t.location}</li>
              <li>
                <FaLink className="id-meta-icon" />
                <a href="https://diegodelgadogontes.com" target="_blank" rel="noreferrer">diegodelgadogontes.com</a>
              </li>
            </ul>
          </MotionDiv>

          {/* Right: README terminal card (neofetch style) */}
          <MotionDiv className="readme-wrap" variants={revealVariants}>
            <TiltCard className="readme-card">
              <div className="readme-bar">
                <span className="readme-dot readme-dot-r" />
                <span className="readme-dot readme-dot-y" />
                <span className="readme-dot readme-dot-g" />
                <span className="readme-bar-title">diegodelgadog6 / README.md</span>
              </div>
              <div className="readme-body">
                <pre className="readme-ascii" aria-hidden="true">{asciiArt}</pre>
                <div className="readme-info">
                <div className="readme-user">diegodelgadog6</div>
                <div className="readme-rule" />
                {readmeLines.map((line, i) =>
                  line.spacer ? (
                    <div key={i} className="readme-spacer" />
                  ) : (
                    <div key={i} className="readme-line">
                      <span className="readme-key">{line.key}</span>
                      <span className="readme-sep">: </span>
                      <span className="readme-val">{line.value}</span>
                      {line.tag && <span className="readme-tag"> {line.tag}</span>}
                    </div>
                  )
                )}
                <div className="readme-spacer" />
                <div className="readme-line">
                  <span className="readme-key">Portfolio</span>
                  <span className="readme-sep">: </span>
                  <a className="readme-val readme-link" href="https://diegodelgadogontes.com" target="_blank" rel="noreferrer">
                    diegodelgadogontes.com
                  </a>
                </div>
                </div>
              </div>
            </TiltCard>
          </MotionDiv>
        </MotionSection>

        {/* ═══════════ PINNED REPOS ═══════════ */}
        <MotionSection
          id="pinned"
          className="section-pinned"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerVariants}
        >
          <div className="section-container screen-frame">
            <MotionDiv variants={revealVariants}>
              <h2 className="section-title"><RiGitRepositoryFill className="section-pin" /> {t.projects}</h2>
            </MotionDiv>
            <div className="repos-grid">
              {pinnedRepos.map((repo, ri) => (
                <TiltCard className="repo-card" key={repo.repos[0].url}>
                  <MotionDiv
                    className="repo-inner"
                    variants={{
                      hidden: { opacity: 0, y: 40, scale: 0.96 },
                      visible: {
                        opacity: 1, y: 0, scale: 1,
                        transition: { duration: 0.7, delay: ri * 0.07, ease: [0.16, 1, 0.3, 1] },
                      },
                    }}
                  >
                    <div className="repo-top">
                      <h3 className="repo-name">{localize(repo.title, lang)}</h3>
                      <span className="repo-badge">{t.public}</span>
                    </div>
                    <p className="repo-desc">{localize(repo.description, lang)}</p>
                    <div className="repo-meta">
                      <span className="repo-lang">
                        <span className="lang-dot" style={{ background: langColors[repo.lang] }} />
                        {repo.lang}
                      </span>
                      {repo.stars > 0 && <span className="repo-stars">★ {repo.stars}</span>}
                      {repo.forks > 0 && <span className="repo-forks"><FaCodeFork /> {repo.forks}</span>}
                    </div>
                    <div className="repo-links">
                      {repo.repos.map((r) => (
                        <a className="repo-link" key={r.url} href={r.url} target="_blank" rel="noreferrer" title={r.name}>
                          <FaGithub /> {r.label}
                        </a>
                      ))}
                      {repo.demoUrl && (
                        <a className="repo-demo" href={repo.demoUrl} target="_blank" rel="noreferrer">
                          ↗ {t.liveDemo}
                        </a>
                      )}
                    </div>
                    <div className="repo-glow" />
                  </MotionDiv>
                </TiltCard>
              ))}
            </div>
            <p className="repos-footer">
              <a href="https://github.com/diegodelgadog6?tab=repositories" target="_blank" rel="noreferrer">
                {t.allRepos}
              </a>
            </p>
          </div>
        </MotionSection>

        {/* ═══════════ CONNECT / SOCIAL ═══════════ */}
        <MotionSection
          id="connect"
          className="section-connect"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerVariants}
        >
          <div className="section-container screen-frame">
            <MotionDiv variants={revealVariants}>
              <h2 className="section-title"><TiSocialAtCircular className="section-pin" /> {t.findMe}</h2>
            </MotionDiv>

            <div className="socials-grid">
              {socialLinks.map((link, i) => {
                const { Icon } = link
                return (
                  <motion.a
                    key={i}
                    href={link.href}
                    target={link.href.startsWith('mailto') ? undefined : '_blank'}
                    rel={link.href.startsWith('mailto') ? undefined : 'noreferrer'}
                    className="social-link"
                    initial={{ opacity: 0, y: 16, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ scale: 1.06, y: -4 }}
                  >
                    <Icon className="social-icon" />
                    <span>{link.labelKey ? t[link.labelKey] : link.label}</span>
                  </motion.a>
                )
              })}
            </div>

            <MotionDiv className="contact-panel" variants={revealVariants}>
              <h3 className="contact-panel-title"><IoIosMail className="contact-panel-icon" /> {t.contactTitle}</h3>
              <form onSubmit={handleSendEmail} className="contact-form">
                {[
                  { type: 'text', name: 'name', placeholder: t.namePh },
                  { type: 'email', name: 'email', placeholder: t.emailPh },
                  { type: 'text', name: 'subject', placeholder: t.subjectPh },
                ].map((field) => (
                  <div key={field.name} className="form-group">
                    <input
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      value={formData[field.name]}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                ))}
                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder={t.messagePh}
                    rows="5"
                    value={formData.message}
                    onChange={handleFormChange}
                    required
                  />
                </div>
                <MagneticButton className="btn btn-primary" type="submit">
                  <span className="btn-shine" />
                  {loading ? t.sending : t.send}
                </MagneticButton>
                <AnimatePresence>
                  {status && (
                    <motion.p
                      className={status === 'sent' ? 'form-success' : 'form-error'}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      {status === 'sent' ? `✓ ${t.sent}` : `✗ ${t.sendError}`}
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </MotionDiv>
          </div>
        </MotionSection>
      </main>
    </div>
  )
}

export default App
