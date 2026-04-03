import { useEffect, useState, type CSSProperties } from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import {
  ArrowRight,
  Code2,
  Mail,
  Moon,
  Palette,
  Sparkles,
  SunMedium,
  Zap,
} from 'lucide-react';

type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'premium-one-page-theme';

const services = [
  {
    icon: Code2,
    title: 'Développement',
    description:
      'Des sites vitrines et expériences web modernes, fluides et solides, pensées pour durer.',
    gradient: 'from-violet-600/20 to-violet-600/5',
  },
  {
    icon: Palette,
    title: 'Systèmes de design',
    description:
      'Une base visuelle cohérente pour garder une image premium sur toutes vos pages et futures évolutions.',
    gradient: 'from-cyan-600/20 to-cyan-600/5',
  },
  {
    icon: Zap,
    title: 'Performance',
    description:
      'Une attention particulière portée à la vitesse, à la lisibilité et à la sensation de qualité.',
    gradient: 'from-pink-600/20 to-pink-600/5',
  },
];

const projectFormats = [
  {
    title: 'Site vitrine premium',
    category: 'Présence & crédibilité',
    image:
      'https://images.unsplash.com/photo-1543829285-a3b7157052a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    description:
      'Une page forte pour présenter votre activité, clarifier votre valeur et faire bonne impression dès la première visite.',
    action: 'Imaginer cette direction',
  },
  {
    title: 'Landing page de lancement',
    category: 'Offre & conversion',
    image:
      'https://images.unsplash.com/photo-1744443232079-3300f0d9a4bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    description:
      'Une page concentrée sur votre offre, votre message et un parcours pensé pour donner envie de passer à l’action.',
    action: 'Construire cette base',
  },
  {
    title: 'Univers de marque digital',
    category: 'Storytelling & image',
    image:
      'https://images.unsplash.com/photo-1770816306614-cf39f742c412?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    description:
      'Une expérience immersive qui met en scène votre identité, votre ton et l’atmosphère de votre projet.',
    action: 'Donner vie à cette ambiance',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Découverte',
    description: 'On clarifie ensemble votre vision, vos objectifs et le ressenti que votre site doit transmettre.',
  },
  {
    number: '02',
    title: 'Direction',
    description: 'On pose une structure claire, un axe visuel fort et les priorités qui guideront toute la page.',
  },
  {
    number: '03',
    title: 'Production',
    description: 'Le design et l’intégration avancent avec soin pour garder une exécution propre et cohérente.',
  },
  {
    number: '04',
    title: 'Mise en ligne',
    description: 'Le site est finalisé, ajusté puis préparé pour une mise en ligne fluide et rassurante.',
  },
];

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') {
      return 'dark';
    }

    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (storedTheme === 'light' || storedTheme === 'dark') {
      return storedTheme;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.lang = 'fr';
    root.style.colorScheme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const isDark = theme === 'dark';

  const pageStyle = {
    fontFamily: 'Space Grotesk, sans-serif',
    '--page-bg': isDark ? '#050505' : '#f4efe7',
    '--page-text': isDark ? '#ffffff' : '#111111',
    '--glow-violet': isDark ? 'rgba(124, 58, 237, 0.24)' : 'rgba(124, 58, 237, 0.16)',
    '--glow-cyan': isDark ? 'rgba(8, 145, 178, 0.22)' : 'rgba(13, 148, 136, 0.16)',
    '--glow-pink': isDark ? 'rgba(236, 72, 153, 0.18)' : 'rgba(190, 24, 93, 0.12)',
  } as CSSProperties;

  const sectionBorderClass = isDark ? 'border-white/10' : 'border-black/10';
  const textMutedClass = isDark ? 'text-white/60' : 'text-black/60';
  const chipClass = isDark
    ? 'bg-white/5 border-white/10 text-white/80'
    : 'bg-white/70 border-black/10 text-black/75 shadow-[0_12px_40px_rgba(15,23,42,0.06)]';
  const cardClass = isDark
    ? 'bg-white/5 border-white/10 hover:border-white/20'
    : 'bg-white/72 border-black/10 hover:border-black/20 shadow-[0_24px_80px_rgba(15,23,42,0.08)]';
  const surfaceTextClass = isDark ? 'text-white/80' : 'text-black/70';
  const primaryButtonClass = isDark
    ? 'bg-white text-black shadow-[0_22px_60px_rgba(255,255,255,0.08)]'
    : 'bg-black text-white shadow-[0_22px_60px_rgba(15,23,42,0.18)]';
  const secondaryButtonClass = isDark
    ? 'border-white/20 hover:bg-white/5'
    : 'border-black/15 bg-white/45 hover:bg-white/75';
  const accentGradientClass = isDark
    ? 'from-violet-400 via-cyan-400 to-violet-400'
    : 'from-violet-700 via-cyan-700 to-violet-600';
  const processNumberClass = isDark
    ? 'from-white/10 to-white/5 group-hover:from-violet-400/40 group-hover:to-cyan-400/40'
    : 'from-black/12 to-black/4 group-hover:from-violet-700/35 group-hover:to-cyan-700/35';
  const footerLinkClass = isDark ? 'text-white/60 hover:text-white' : 'text-black/60 hover:text-black';
  const mouseBorderClass = isDark ? 'border-white/20' : 'border-black/20';
  const mouseDotClass = isDark ? 'bg-white/45' : 'bg-black/35';

  return (
    <div
      className="min-h-screen overflow-x-hidden bg-[color:var(--page-bg)] text-[color:var(--page-text)] transition-colors duration-500"
      style={pageStyle}
    >
      <button
        type="button"
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
        aria-pressed={isDark}
        aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
        className={`fixed right-5 top-5 z-30 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium backdrop-blur-sm transition-all duration-300 md:right-6 md:top-6 ${chipClass}`}
      >
        {isDark ? <SunMedium className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        <span>{isDark ? 'Mode clair' : 'Mode sombre'}</span>
      </button>

      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-24 pt-[10px] md:pb-26 md:pt-[10px]">
        <div className="absolute inset-0 opacity-100">
          <div
            className="absolute left-10 top-20 h-96 w-96 rounded-full blur-[120px]"
            style={{
              backgroundColor: 'var(--glow-violet)',
              transform: `translate3d(0, ${scrollY * 0.12}px, 0)`,
            }}
          />
          <div
            className="absolute bottom-20 right-10 h-96 w-96 rounded-full blur-[120px]"
            style={{
              backgroundColor: 'var(--glow-cyan)',
              transform: `translate3d(0, ${scrollY * -0.08}px, 0)`,
            }}
          />
          <div
            className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full blur-[140px]"
            style={{ backgroundColor: 'var(--glow-pink)' }}
          />
        </div>

        <motion.div
          className="relative z-10 mx-auto max-w-6xl py-4 text-center md:py-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.div
            className={`mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 ${chipClass}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Sparkles className="h-4 w-4 text-violet-400" />
            <span className="text-sm tracking-wide">Disponible pour quelques projets</span>
          </motion.div>

          <h1 className="mb-6 text-6xl font-bold tracking-tighter leading-[0.9] sm:text-7xl md:text-9xl">
            <span className="block">Design.</span>
            <span className={`block bg-gradient-to-r ${accentGradientClass} bg-clip-text text-transparent`}>
              Develop.
            </span>
            <span className="block">Deploy.</span>
          </h1>

          <p className={`mx-auto mb-12 max-w-3xl text-lg leading-relaxed sm:text-xl md:text-2xl ${textMutedClass}`}>
            Je crée des expériences web premium pour les indépendants, les marques et les projets ambitieux qui
            veulent marquer les esprits.
          </p>

          <motion.div
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <a
              href="#contact"
              className={`group relative overflow-hidden rounded-none px-8 py-4 transition-all hover:scale-105 ${primaryButtonClass}`}
            >
              <span className="relative z-10 flex items-center gap-2 font-semibold">
                Lancer un projet
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </a>

            <a
              href="#formats"
              className={`group rounded-none border px-8 py-4 transition-all ${secondaryButtonClass}`}
            >
              <span className="flex items-center gap-2 font-semibold">Voir les formats</span>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 md:bottom-10"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className={`flex h-10 w-6 justify-center rounded-full border-2 pt-2 ${mouseBorderClass}`}>
            <div className={`h-3 w-1 rounded-full ${mouseDotClass}`} />
          </div>
        </motion.div>
      </section>

      <section className={`border-t py-32 px-6 ${sectionBorderClass}`}>
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-5xl font-bold sm:text-6xl md:text-7xl">Ce que je construis</h2>
            <p className={`max-w-2xl text-lg sm:text-xl ${textMutedClass}`}>
              De l’idée à la mise en ligne, avec un niveau de finition propre, lisible et premium.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service, idx) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  className={`group relative border p-8 transition-all duration-500 ${cardClass}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  whileHover={{ y: -8 }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

                  <div className="relative z-10">
                    <div className={`mb-6 transition-colors ${surfaceTextClass}`}>
                      <Icon className="h-8 w-8" />
                    </div>

                    <h3 className="mb-4 text-2xl font-bold">{service.title}</h3>
                    <p className={`leading-relaxed ${textMutedClass}`}>{service.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="formats" className={`border-t py-32 px-6 ${sectionBorderClass}`}>
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-5xl font-bold sm:text-6xl md:text-7xl">Formats de projets</h2>
            <p className={`max-w-3xl text-lg sm:text-xl ${textMutedClass}`}>
              Je n’ai pas encore de réalisations publiées, donc je préfère montrer les univers et directions que je
              peux créer avec le même niveau d’exigence.
            </p>
          </motion.div>

          <div className="space-y-24">
            {projectFormats.map((project, idx) => (
              <motion.a
                key={project.title}
                href="#contact"
                className="group relative block"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.8 }}
              >
                <div className={`relative overflow-hidden border ${cardClass}`}>
                  <div className="aspect-[16/9] overflow-hidden">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-85" />

                  <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12">
                    <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm text-white">
                      {project.category}
                    </span>

                    <h3 className="mb-3 text-4xl font-bold text-white sm:text-5xl">{project.title}</h3>
                    <p className="mb-6 max-w-2xl text-lg text-white/80 sm:text-xl">{project.description}</p>

                    <div className="flex items-center gap-2 text-white/70 transition-colors group-hover:text-white">
                      <span className="font-medium">{project.action}</span>
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section className={`border-t py-32 px-6 ${sectionBorderClass}`}>
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-5xl font-bold sm:text-6xl md:text-7xl">La methode</h2>
            <p className={`max-w-2xl text-lg sm:text-xl ${textMutedClass}`}>
              Une approche simple, sérieuse et progressive pour garder le projet clair du début à la fin.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.number}
                className="relative group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
              >
                <div className="mb-6">
                  <span className={`bg-gradient-to-br bg-clip-text text-7xl font-bold text-transparent transition-all duration-500 ${processNumberClass}`}>
                    {step.number}
                  </span>
                </div>

                <h3 className="mb-4 text-2xl font-bold">{step.title}</h3>
                <p className={`leading-relaxed ${textMutedClass}`}>{step.description}</p>

                <div className={`absolute right-0 top-0 hidden h-full w-px lg:block ${sectionBorderClass}`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className={`border-t py-32 px-6 ${sectionBorderClass}`}>
        <div className="mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className={`mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 ${chipClass}`}>
              <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm tracking-wide">Ouvert aux nouvelles opportunités</span>
            </div>

            <h2 className="mb-8 text-5xl font-bold leading-tight sm:text-6xl md:text-8xl">
              Construisons
              <br />
              quelque chose
              <br />
              <span className={`bg-gradient-to-r ${accentGradientClass} bg-clip-text text-transparent`}>
                d’extraordinaire
              </span>
            </h2>

            <p className={`mx-auto mb-12 max-w-3xl text-lg leading-relaxed sm:text-xl md:text-2xl ${textMutedClass}`}>
              Si vous avez une idée, une marque ou un projet à lancer, on peut transformer cela en une présence web
              claire, élégante et mémorable.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="mailto:contact@votredomaine.fr"
                className={`group relative overflow-hidden rounded-none px-10 py-5 transition-all hover:scale-105 ${primaryButtonClass}`}
              >
                <span className="relative z-10 flex items-center gap-3 text-lg font-semibold">
                  <Mail className="h-5 w-5" />
                  Parlons de votre projet
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className={`border-t py-12 px-6 ${sectionBorderClass}`}>
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className={`text-sm ${textMutedClass}`}>Copyright 2026 Nicolas CROUTE. Tous droits réservés.</div>

            <div className="flex gap-8 text-sm">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={`transition-colors ${footerLinkClass}`}>
                GitHub
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={`transition-colors ${footerLinkClass}`}>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
