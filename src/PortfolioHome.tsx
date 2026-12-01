import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react';
import { motion, type MotionProps, type MotionValue, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Bot, ChartNoAxesCombined, Check, Layers3, MessageCircle, MousePointer2, Phone } from 'lucide-react';
import { Doodle } from './Doodle';
import { InkHeading } from './InkHeading';
import { copyText } from './copy-text';
import { imageFor, projects, type Project } from './data';
import { sitePath } from './site-path';
import './portfolio-home.css';

const Particles = lazy(() => import('./Particles'));
const warpParticleColors = ['#ffffff', '#bcd4ff', '#ffffff'];

const categories = ['全部', '产品体验', '数字可视化', 'AI Agent'];
const capabilities = [
  [MousePointer2, '产品体验设计', '梳理产品架构、核心流程与界面交互。'],
  [Layers3, '设计系统与视觉', '通过一致的设计语言组织复杂系统。'],
  [ChartNoAxesCombined, '数字可视化', '连接空间、设备与数据，梳理信息层级。'],
  [Bot, 'AI 应用探索', '连接 Agent、业务工具与真实工作流程。'],
] as const;

function projectHref(project: Project) {
  return sitePath(`projects/${project.slug}/`);
}

const revealEase = [.22, 1, .36, 1] as const;

function enterOnLoad(reduced: boolean | null, delay: number, rise = 18): MotionProps {
  if (reduced) return {};
  return {
    initial: { opacity: 0, y: rise },
    animate: { opacity: 1, y: 0 },
    transition: { duration: .85, delay, ease: revealEase },
  };
}

function enterOnScroll(reduced: boolean | null, delay = 0, rise = 24): MotionProps {
  if (reduced) return {};
  return {
    initial: { opacity: 0, y: rise },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: .2 },
    transition: { duration: .9, delay, ease: revealEase },
  };
}

function Opening({ track, progress, reduced }: {
  track: React.RefObject<HTMLElement>;
  progress: MotionValue<number>;
  reduced: boolean | null;
}) {
  const portrait = useRef<HTMLDivElement>(null);
  const portraitInView = useInView(portrait);
  const copyOpacity = useTransform(progress, [.04, .21], [1, 0]);
  const portraitOpacity = useTransform(progress, [.08, .31], [1, 0]);
  const linkVisibility = useTransform(progress, value => value < .19 ? 'visible' : 'hidden');
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 155, damping: 23 });
  const y = useSpring(pointerY, { stiffness: 155, damping: 23 });

  function resetPortraitPosition() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section ref={track} className="folio-opening" aria-label="陈小黑的设计作品集">
      <div
        className="folio-opening-screen"
        onPointerMove={event => {
          if (reduced || event.pointerType !== 'mouse') return;
          const bounds = event.currentTarget.getBoundingClientRect();
          pointerX.set(((event.clientX - bounds.left) / bounds.width - .5) * 14);
          pointerY.set(((event.clientY - bounds.top) / bounds.height - .5) * 10);
        }}
        onPointerLeave={resetPortraitPosition}
      >
        <motion.div className="folio-opening-copy" style={reduced ? undefined : { opacity: copyOpacity }}>
          <motion.div className="folio-name" {...enterOnLoad(reduced, .08)}>
            <Doodle name="hey" className="folio-hey" />
            <InkHeading as="h1" lines={["I'm Chen", ' Xiao Hei.']} />
          </motion.div>
          <div className="folio-intro">
            <motion.div className="folio-intro-portrait" ref={portrait} data-moving={portraitInView} {...enterOnLoad(reduced, .59)}><Doodle name="portrait" /></motion.div>
            <motion.p {...enterOnLoad(reduced, .76)}>我是陈小黑，<br />专注于<strong>产品体验、视觉设计<br className="folio-intro-break" />与 AI 应用实践</strong>。</motion.p>
          </div>
        </motion.div>
        <motion.div className="folio-window" style={reduced ? undefined : { opacity: portraitOpacity }}>
          <motion.div className="folio-window-portrait" {...enterOnLoad(reduced, .27, 0)}>
            <div className="folio-window-frame" aria-hidden="true" />
            <motion.div className="folio-window-character" style={reduced ? undefined : { x, y }}>
              <img
                src={sitePath('assets/chen-hero-breakout.webp')}
                alt="陈小黑的三维人物形象从窗口探出"
                width="470"
                height="1000"
                fetchPriority="high"
              />
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.a
          className="folio-scroll"
          href="#about"
          {...enterOnLoad(reduced, 1, 8)}
          style={reduced ? undefined : { visibility: linkVisibility }}
        >
          <ArrowDown size={16} aria-hidden="true" /> 了解我
        </motion.a>
      </div>
    </section>
  );
}

const career = [
  { start: '2022-05', end: '2026-09', company: '易迅通科技有限公司', role: '高级 UX 设计师' },
  { start: '2021-06', end: '2022-04', company: '西安正奥能源有限公司', role: 'UX 设计师' },
  { start: '2020-10', end: '2021-04', company: '西安畅展信息科技有限公司', role: 'UI 设计师' },
] as const;

function BedroomScene({ progress }: { progress: MotionValue<number> }) {
  const mask = useTransform(progress, [.07, .13, .33, .53], [1, .96, .42, 0]);
  const clipPath = useMotionTemplate`inset(
    calc((var(--opening-window-center) - var(--opening-window-height) / 2) * ${mask})
    calc((50% - var(--opening-window-width) / 2) * ${mask})
    calc((100% - var(--opening-window-center) - var(--opening-window-height) / 2) * ${mask})
    calc((50% - var(--opening-window-width) / 2) * ${mask})
    round calc(var(--opening-window-radius) * ${mask})
  )`;
  const opacity = useTransform(progress, [.07, .24], [0, 1]);
  const scale = useTransform(progress, [.10, .55], [1.24, 1.04]);
  const filter = useTransform(progress, [.52, .64, .90], ['blur(0px)', 'blur(3px)', 'blur(8px)']);
  const shade = useTransform(progress, [.52, .65, .90], [0, .50, 1]);

  return (
    <div className="folio-journey-background" aria-hidden="true">
      <div className="folio-journey-viewport">
        <motion.div className="folio-journey-scene" style={{ clipPath, opacity }}>
          <motion.img src={sitePath('assets/bedroom-workspace.webp')} alt="" width="1672" height="941" style={{ scale, filter }} />
          <motion.div className="folio-journey-shade" style={{ opacity: shade }} />
        </motion.div>
      </div>
    </div>
  );
}

function Introduction({ reduced }: { reduced: boolean | null }) {
  const track = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end start'] });
  // Use the measured scroll position for both the clip and the fades. Native
  // view timelines resolve the range differently for a target taller than the viewport.
  const progress = useTransform(scrollYProgress, value => value);

  return (
    <div className="folio-journey">
      {!reduced && <BedroomScene progress={progress} />}
      <Opening track={track} progress={progress} reduced={reduced} />
      <About reduced={reduced} />
    </div>
  );
}

function About({ reduced }: { reduced: boolean | null }) {
  return (
    <section id="about" className="folio-career" aria-labelledby="folio-career-title">
      {reduced && (
        <div className="folio-career-backdrop" aria-hidden="true">
          <img src={sitePath('assets/bedroom-workspace.webp')} alt="" width="1672" height="941" />
        </div>
      )}

      <div className="folio-career-content folio-wrap">
        <div className="folio-career-intro">
          <div>
            <p className="folio-career-discipline">UX / PRODUCT DESIGNER</p>
            <InkHeading as="h2" id="folio-career-title" lines={['你好，我是陈小黑。', 'UX 体验设计师']} />
          </div>
          <div className="folio-career-bio">
            <p>曾任易迅通高级 UX 设计师，负责产品体验设计与设计体系建设。项目涵盖新能源充电小程序、客服运维系统、办公用房管理平台和数字孪生。</p>
            <p>从业务目标和用户的实际任务出发，梳理信息架构、核心流程和关键交互。通过原型验证方案，沉淀可复用的组件规范，并与产品和研发一起推动设计落地。</p>
            <p>我用 AI 辅助调研与原型验证，也在人力资源、客服和软件测试场景中实践 Agent，将它接入业务工具和协作流程，辅助完成具体任务。</p>
          </div>
        </div>

        <div className="folio-career-history">
          <h3>工作经历</h3>
          <ol className="folio-career-list">
            {career.map(({ start, end, company, role }) => (
              <li key={company}>
                <span className="folio-career-dates">
                  <time dateTime={start}>{start.replace('-', '.')}</time>
                  <span> — </span>
                  <time dateTime={end}>{end.replace('-', '.')}</time>
                </span>
                <strong>{company}</strong>
                <span className="folio-career-role">{role}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Works({ reduced }: { reduced: boolean | null }) {
  const [category, setCategory] = useState(categories[0]);
  const [selected, setSelected] = useState(projects[0]);
  const cover = imageFor(selected.pages[0]);
  const portraitCover = selected.category !== '产品体验';
  const visible = projects.filter(project => category === categories[0] || project.category === category);

  function changeCategory(next: string) {
    setCategory(next);
    if (next !== categories[0] && selected.category !== next) {
      setSelected(projects.find(project => project.category === next)!);
    }
  }

  return (
    <section id="work" className="folio-work" aria-labelledby="folio-work-title">
      <div className="folio-wrap">
        <div className="folio-work-bar">
          <InkHeading as="h2" id="folio-work-title" lines={[<>精选作品<span className="folio-work-count">（06）</span></>]} />
          <motion.div className="folio-filters" role="group" aria-label="作品分类" {...enterOnScroll(reduced, .16, 10)}>
            {categories.map(item => (
              <button key={item} type="button" aria-pressed={category === item} onClick={() => changeCategory(item)}>
                {item}
              </button>
            ))}
          </motion.div>
        </div>
        <motion.div className="folio-stage" {...enterOnScroll(reduced, .08)}>
          <a className="folio-preview" href={projectHref(selected)} aria-label={`查看项目：${selected.name}`}>
            <div className={portraitCover ? "folio-preview-media is-portrait" : "folio-preview-media"} style={{ backgroundImage: `url(${cover})` }}>
              <img key={selected.slug} src={cover} alt={selected.name} loading="lazy" />
            </div>
            <span className="folio-view-case">查看项目 <ArrowUpRight size={16} aria-hidden="true" /></span>
          </a>
          <motion.div className="folio-projects" role="group" aria-label="切换作品预览" {...enterOnScroll(reduced, .22, 14)}>
            {visible.map(project => (
              <button key={project.slug} type="button" aria-pressed={project === selected}
                onClick={() => setSelected(project)}
                onPointerEnter={event => { if (event.pointerType === 'mouse') setSelected(project); }}>
                <span>{project.name}</span><ArrowUpRight size={17} aria-hidden="true" />
              </button>
            ))}
          </motion.div>
          <motion.div className="folio-project-summary" aria-live="polite" {...enterOnScroll(reduced, .24, 10)}>
            <span>{selected.category}</span>
            <p>{selected.intro}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact({ reduced }: { reduced: boolean | null }) {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: .15 });
  const hasEntered = useInView(section, { once: true, amount: .05 });
  const [notice, setNotice] = useState<{ text: string; copied: boolean } | null>(null);

  async function copyWeChat() {
    try {
      await copyText('potatoandle');
      setNotice({ text: '微信号已复制：potatoandle', copied: true });
    } catch {
      setNotice({ text: '请手动复制微信号：potatoandle', copied: false });
    }
  }

  return (
    <section id="contact" ref={section} className="folio-contact" aria-labelledby="folio-contact-title">
      {hasEntered && (
        <div className="folio-contact-particles" aria-hidden="true">
          <Suspense fallback={null}>
            <Particles
              particleCount={1600}
              particleColors={warpParticleColors}
              particleBaseSize={45}
              glow={0.6}
              twinkle={0}
              drift="forward"
              driftSpeed={1.2}
              moveParticlesOnHover
              clickBurst
              paused={Boolean(reduced)}
              pixelRatio={1}
            />
          </Suspense>
        </div>
      )}
      <motion.div className="folio-contact-doodles" data-moving={inView} aria-hidden="true" {...enterOnScroll(reduced, .28, 0)}>
        <Doodle name="portrait" className="folio-sketch-portrait" />
        <Doodle name="pencil" className="folio-sketch-pencil" />
        <Doodle name="chat" className="folio-sketch-chat" />
        <Doodle name="spark" className="folio-sketch-spark" />
      </motion.div>
      <InkHeading as="h2" id="folio-contact-title" lines={['让好的想法，', '成为好的体验。']} />
      <motion.div className="folio-contact-actions" {...enterOnScroll(reduced, .2, 14)}>
        <button type="button" onClick={copyWeChat}><MessageCircle size={21} aria-hidden="true" /> 获取微信联系方式</button>
        <a href="tel:13524542838"><Phone size={21} aria-hidden="true" /> 135 2454 2838</a>
      </motion.div>
      <p className="folio-contact-status" role="status">{notice?.copied && <Check size={16} aria-hidden="true" />}{notice?.text}</p>
      <footer className="folio-footer"><span>© {new Date().getFullYear()} CHEN XIAO HEI</span><a href="#top">回到顶部 ↑</a></footer>
    </section>
  );
}

export function PortfolioHome() {
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (root.hasAttribute('data-home-reload')) {
      // Position the opening before showing the mounted React tree.
      window.scrollTo({ top: 0, behavior: 'instant' });
      root.removeAttribute('data-home-reload');
      return;
    }

    const anchor = window.location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <div id="top" className="folio">
      <a className="skip" href="#main">跳转到内容</a>
      <header className="folio-nav">
        <nav aria-label="主导航">
          <a href="#work">作品</a>
          <a href="#top"><Doodle name="portrait" /> 陈小黑</a>
          <a href="#contact">联系</a>
        </nav>
      </header>
      <main id="main">
        <Introduction reduced={reduced} />
        <Works reduced={reduced} />
        <section id="expertise" className="folio-expertise folio-wrap">
          <InkHeading as="h2" lines={['让体验、视觉与 AI', <>落在真实业务里<span className="folio-heading-accent">。</span></>]} />
          <div className="folio-capabilities">
            {capabilities.map(([Icon, title, text], index) => (
              <motion.div key={title} {...enterOnScroll(reduced, .09 * index, 16)}>
                <span className="folio-capability-icon" aria-hidden="true">
                  <Icon className="folio-capability-understroke" strokeWidth={1.2} />
                  <Icon strokeWidth={1.8} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.div>
            ))}
          </div>
        </section>
        <Contact reduced={reduced} />
      </main>
    </div>
  );
}
