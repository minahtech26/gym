import { useEffect, useMemo, useRef, useState, type Dispatch, type FormEvent, type ReactNode, type SetStateAction } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Check,
  Camera,
  ChevronDown,
  Clock3,
  Dumbbell,
  Mail,
  MapPin,
  Menu,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import BackgroundCubesGridPerspectiveDemo from "@/components/background-cubes-grid-perspective-demo";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { gym } from "@/config/gym";
import {
  demoNote,
  gallery,
  personalTrainingRates,
  plans,
  programs,
  timetable,
  trainers,
  type Plan,
  type Program,
  type Trainer,
} from "@/data/fitness";

const navigation = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Programs", id: "programs" },
  { label: "Trainers", id: "trainers" },
  { label: "Membership", id: "membership" },
  { label: "Gallery", id: "gallery" },
  { label: "Timetable", id: "timetable" },
  { label: "Contact", id: "contact" },
];

type BookingSelection = {
  program: string;
  plan: string;
  trainer: string;
};

type ModalContent = {
  title: string;
  eyebrow: string;
  body: string;
  image?: string;
  bullets?: string[];
  actionLabel?: string;
  onAction?: () => void;
};

const emptySelection: BookingSelection = { program: "", plan: "", trainer: "" };
const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(amount);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<GymHome />} />
      </Routes>
    </BrowserRouter>
  );
}

function GymHome() {
  const [selection, setSelection] = useState<BookingSelection>(emptySelection);
  const [modal, setModal] = useState<ModalContent | null>(null);

  const goToBooking = (nextSelection?: Partial<BookingSelection>) => {
    if (nextSelection) setSelection((current) => ({ ...current, ...nextSelection }));
    setModal(null);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const openProgram = (program: Program) => {
    setModal({
      title: program.name,
      eyebrow: program.category,
      image: program.image,
      body: program.description,
      bullets: [...program.benefits, `${program.duration} · ${program.level}`],
      actionLabel: "ADD TO MY ENQUIRY",
      onAction: () => goToBooking({ program: program.name }),
    });
  };

  const openPlan = (plan: Plan) => {
    setModal({
      title: plan.name,
      eyebrow: `${plan.duration} package`,
      body: plan.description,
      bullets: [`Package price: ₹${formatPrice(plan.price)}`, `Package: ${plan.duration}`],
      actionLabel: "ENQUIRE WITH SCOOT FITNESS",
      onAction: () => goToBooking({ plan: plan.name }),
    });
  };

  const openTrainer = (trainer: Trainer) => {
    setModal({
      title: trainer.name,
      eyebrow: trainer.role,
      image: trainer.image,
      body: trainer.bio,
      bullets: [trainer.experience, trainer.certifications],
      actionLabel: "BOOK A SESSION",
      onAction: () => goToBooking({ trainer: trainer.name }),
    });
  };

  const openStory = (story: (typeof gallery)[number]) => {
    setModal({
      title: story.title,
      eyebrow: story.tag,
      image: story.image,
      body: story.description,
      bullets: ["A sample member feature", "Real progress is personal", "Your story starts with showing up"],
      actionLabel: "START YOUR JOURNEY",
      onAction: () => goToBooking(),
    });
  };

  return (
    <>
      <ScrollProgress />
      <SiteNavigation />
      <main>
        <BackgroundCubesGridPerspectiveDemo />
        <AboutSection />
        <StatisticsSection />
        <ProgramsSection onOpen={openProgram} />
        <MembershipSection onOpen={openPlan} onCompare={() => document.getElementById("personal-training-rates")?.scrollIntoView({ behavior: "smooth" })} />
        <TrainersSection onOpen={openTrainer} />
        <FitnessToolsSection />
        <GallerySection onOpen={openStory} />
        <TimetableSection onBook={(className) => goToBooking({ program: className })} />
        <ContactSection selection={selection} setSelection={setSelection} />
      </main>
      <SiteFooter />
      <Dialog
        open={modal !== null}
        title={modal?.title ?? ""}
        eyebrow={modal?.eyebrow}
        onClose={() => setModal(null)}
      >
        {modal && (
          <div className="detail-dialog">
            {modal.image && <img className="detail-dialog__image" src={modal.image} alt="" />}
            <p className="detail-dialog__body">{modal.body}</p>
            {modal.bullets && (
              <ul className="detail-dialog__list">
                {modal.bullets.map((item) => (
                  <li key={item}><Check size={16} />{item}</li>
                ))}
              </ul>
            )}
            {modal.onAction && (
              <Button className="detail-dialog__action" onClick={modal.onAction}>
                {modal.actionLabel} <ArrowUpRight size={17} />
              </Button>
            )}
          </div>
        )}
      </Dialog>
    </>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className="scroll-progress"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

function SiteNavigation() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });

    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.1, 0.3, 0.6] },
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("scroll", updateScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const desktopViewport = window.matchMedia("(min-width: 921px)");
    const closeOnDesktop = () => {
      if (desktopViewport.matches) setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    drawerRef.current?.querySelector<HTMLElement>("button, a[href]")?.focus();

    const keepFocusInDrawer = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) return;

      const focusable = [...drawerRef.current.querySelectorAll<HTMLElement>("button, a[href]")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    window.addEventListener("keydown", keepFocusInDrawer);
    desktopViewport.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", keepFocusInDrawer);
      desktopViewport.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}>
      <div className="site-nav__inner">
        <a className="brand" href="#home" onClick={closeMenu} aria-label={`${gym.name} home`}>
          <span className="brand__mark"><Dumbbell size={19} strokeWidth={2.2} /></span>
          <span className="brand__wordmark">
            <strong>{gym.name}</strong>
            <small>{gym.descriptor}</small>
          </span>
        </a>
        <nav className="site-nav__links" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              aria-current={active === item.id ? "page" : undefined}
              className={active === item.id ? "is-active" : ""}
              href={`#${item.id}`}
              key={item.id}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className="site-nav__join" href="#contact">
          JOIN NOW <ArrowUpRight size={15} />
        </a>
        <button
          className="site-nav__menu"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-nav-scrim"
            role="presentation"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeMenu();
            }}
          >
            <motion.aside
              ref={drawerRef}
              id="mobile-navigation"
              className="mobile-nav"
              aria-label="Mobile navigation"
              aria-modal="true"
              role="dialog"
              initial={reduceMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={reduceMotion ? { duration: 0.01 } : { type: "spring", damping: 30, stiffness: 300 }}
            >
              <div className="mobile-nav__head">
                <a className="brand" href="#home" onClick={closeMenu} aria-label={`${gym.name} home`}>
                  <span className="brand__mark"><Dumbbell size={19} /></span>
                  <span className="brand__wordmark"><strong>{gym.name}</strong><small>{gym.descriptor}</small></span>
                </a>
                <button className="mobile-nav__close" onClick={closeMenu} type="button" aria-label="Close navigation">
                  <X size={20} />
                </button>
              </div>
              <span className="mobile-nav__label">EXPLORE THE CLUB</span>
              <nav aria-label="Mobile navigation links">
                {navigation.map((item, index) => (
                  <a
                    aria-current={active === item.id ? "page" : undefined}
                    className={active === item.id ? "is-active" : ""}
                    href={`#${item.id}`}
                    key={item.id}
                    onClick={closeMenu}
                  >
                    <span>0{index + 1}</span>{item.label}<ArrowUpRight size={14} />
                  </a>
                ))}
              </nav>
              <a className="mobile-nav__join" href="#contact" onClick={closeMenu}>JOIN THE CLUB <ArrowUpRight size={16} /></a>
              <div className="mobile-nav__foot"><span className="eyebrow__dot" />{gym.openHours}</div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function SectionTitle({
  kicker,
  title,
  copy,
  side,
  light = false,
}: {
  kicker: string;
  title: ReactNode;
  copy?: string;
  side?: ReactNode;
  light?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`section-title ${light ? "section-title--light" : ""}`}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08, margin: "0px 0px -5% 0px" }}
      transition={{ duration: 0.55, ease: [0.2, 0.7, 0.25, 1] }}
    >
      <div>
        <span className="section-kicker"><span />{kicker}</span>
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
      {side}
    </motion.div>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08, margin: "0px 0px -5% 0px" }}
      transition={{ duration: 0.65, delay, ease: [0.2, 0.7, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

function AboutSection() {
  const reduceMotion = useReducedMotion();
  const features = [
    { icon: <Dumbbell size={19} />, title: "Serious equipment", copy: "Thoughtfully chosen strength and conditioning kit, ready for the work you came to do." },
    { icon: <UsersRound size={19} />, title: "Coaching that cares", copy: "Expert coaches who meet you where you are and keep your next step clear." },
    { icon: <ShieldCheck size={19} />, title: "A club that feels good", copy: "Immaculate spaces, friendly faces, and room to train at your own pace." },
  ];

  return (
    <section className="section about-section" id="about">
      <div className="container">
        <SectionTitle
          kicker="MORE THAN A GYM"
          title={<>A better kind of <span className="text-lime">strong.</span></>}
          copy="Make time for yourself. Find your people. Build a practice that feels as good as it looks."
          side={<a className="text-link" href="#contact">MEET YOUR NEXT CHAPTER <ArrowUpRight size={16} /></a>}
        />
        <div className="about-grid">
          <Reveal className="about-photo about-photo--large">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85"
              alt="Strength training floor with free weights and training equipment"
              loading="lazy"
            />
            <div className="about-photo__caption"><span>01</span><span>SPACE TO GET STRONGER</span></div>
            <div className="about-photo__stamp"><span>TRAIN<br />WITH<br /><b>INTENT</b></span><ArrowDownRight size={20} /></div>
          </Reveal>
          <Reveal className="about-story" delay={0.12}>
            <span className="about-story__number">EST. 2014 · BROOKLYN</span>
            <h3>Progress is personal.<br /><span>We make it possible.</span></h3>
            <p>
              {gym.name} is a place to begin again, push further, and feel at home in the process. Our
              coaches bring real expertise; our community brings the energy. You bring yourself.
            </p>
            <div className="about-story__quote">
              <span>“</span>
              <p>We believe the strongest version of you is built one good session at a time.</p>
            </div>
            <div className="about-values">
              {features.map((feature) => (
                <motion.div
                  className="about-value"
                  key={feature.title}
                  initial={reduceMotion ? false : { opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: reduceMotion ? 0 : features.indexOf(feature) * 0.08 }}
                >
                  <span className="about-value__icon">{feature.icon}</span>
                  <div><h4>{feature.title}</h4><p>{feature.copy}</p></div>
                </motion.div>
              ))}
            </div>
            <a className="text-link" href="#programs">FIND YOUR TRAINING STYLE <ArrowUpRight size={16} /></a>
          </Reveal>
        </div>
        <div className="mission-row">
          <Reveal className="mission-card">
            <span className="mission-card__label">OUR MISSION</span>
            <Target size={23} />
            <p>Make high-quality coaching and a welcoming training space part of everyday life.</p>
          </Reveal>
          <Reveal className="mission-card" delay={0.08}>
            <span className="mission-card__label">OUR VISION</span>
            <Sparkles size={23} />
            <p>A stronger, more confident community—one member and one session at a time.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function AnimatedStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.2 });
  const count = useMotionValue(0);
  const formatted = useTransform(count, (current) => Math.round(current).toLocaleString());
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    if (reduceMotion) {
      count.set(value);
      return;
    }
    const controls = animate(count, value, { duration: 1.65, ease: "easeOut" });
    return () => controls.stop();
  }, [count, reduceMotion, value, visible]);

  return (
    <div className="stat" ref={ref}>
      <div className="stat__value"><motion.span>{formatted}</motion.span>{suffix}</div>
      <div className="stat__label">{label}</div>
      <span className="stat__tick" />
    </div>
  );
}

function StatisticsSection() {
  return (
    <section className="stats-band">
      <div className="container stats-band__inner">
        <Reveal className="stats-band__intro">
          <span className="section-kicker section-kicker--light"><span />BUILT ON SHOWING UP</span>
          <h2>Good people.<br /><span>Real momentum.</span></h2>
          <p>Demo figures below are sample content. Make them yours in <code>src/config/gym.ts</code>.</p>
        </Reveal>
        <div className="stats-grid">
          {gym.stats.map((stat, index) => (
            <Reveal delay={index * 0.07} key={stat.label}>
              <AnimatedStat {...stat} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const programFilters = [
  "All programs",
  "Weight Training",
  "Muscle Building",
  "Weight Loss",
  "Cardio Training",
  "CrossFit",
  "Strength Training",
  "Personal Training",
  "Functional Fitness",
];

function ProgramsSection({ onOpen }: { onOpen: (program: Program) => void }) {
  const [filter, setFilter] = useState("All programs");
  const reduceMotion = useReducedMotion();
  const filtered = useMemo(
    () => filter === "All programs" ? programs : programs.filter((program) => program.category === filter),
    [filter],
  );

  return (
    <section className="section programs-section" id="programs">
      <div className="container">
        <SectionTitle
          kicker="FIND YOUR FLOW"
          title={<>Training with <span className="text-lime">purpose.</span></>}
          copy="Different goals, different starting points. Find a program that meets you where you are."
          side={<span className="section-count">08 / PROGRAMS</span>}
        />
        <div className="filter-row" role="group" aria-label="Filter programs">
          {programFilters.map((category) => (
            <button
              aria-pressed={filter === category}
              className={`filter-chip ${filter === category ? "filter-chip--active" : ""}`}
              key={category}
              onClick={() => setFilter(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
        <motion.div className="program-grid" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((program, index) => (
              <motion.article
                className="program-card"
                key={program.name}
                layout
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.25, delay: index * 0.025 }}
              >
                <button className="program-card__image" onClick={() => onOpen(program)} type="button" aria-label={`View ${program.name} program`}>
                  <img src={program.image} alt="" loading="lazy" />
                  <span className="program-card__number">{program.icon}</span>
                  <span className="program-card__open"><ArrowUpRight size={18} /></span>
                </button>
                <div className="program-card__content">
                  <div className="program-card__meta"><span>{program.category}</span><span>{program.duration}</span></div>
                  <h3>{program.name}</h3>
                  <p>{program.description}</p>
                  <button className="text-link" onClick={() => onOpen(program)} type="button">VIEW PROGRAM <ArrowUpRight size={15} /></button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
    </motion.div>
        <p className="demo-note">{demoNote}</p>
      </div>
    </section>
  );
}

function MembershipSection({
  onOpen,
  onCompare,
}: {
  onOpen: (plan: Plan) => void;
  onCompare: () => void;
}) {
  return (
    <section className="section membership-section" id="membership">
      <div className="container">
        <SectionTitle
          kicker="INVEST IN YOURSELF"
          title={<>Membership packages <span className="text-lime"> & pricing.</span></>}
          copy="Choose the membership period that works for you. Prices below are the packages provided by SCOOT FITNESS."
        />
        <div className="plan-grid">
          {plans.map((plan, index) => (
            <Reveal className="plan-card" delay={index * 0.06} key={plan.name}>
              <div className="plan-card__top">
                <span className="plan-card__duration">{plan.duration.toUpperCase()} PACKAGE</span>
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
              </div>
              <div className="plan-card__price plan-card__price--inr">
                <strong>{formatPrice(plan.price)}</strong>
                <span className="plan-card__currency">INR</span>
              </div>
              <p className="plan-card__terms">Package price · {plan.duration}</p>
              <Button variant="outline" onClick={() => onOpen(plan)}>
                ENQUIRE ABOUT THIS PACKAGE <ArrowUpRight size={16} />
              </Button>
            </Reveal>
          ))}
        </div>
        <div className="membership-foot">
          <span>Contact the club for package inclusions and membership terms.</span>
          <button className="text-link" onClick={onCompare} type="button">PERSONAL TRAINING RATES <ArrowDownRight size={15} /></button>
        </div>
        <div className="comparison" id="personal-training-rates">
          <div className="comparison__heading"><span>PERSONAL TRAINING</span><h3>One-to-one or train together.</h3></div>
          <div className="pt-rate-grid">
            {personalTrainingRates.map((rate, index) => (
              <Reveal className="pt-rate-card" delay={index * 0.08} key={rate.name}>
                <span className="pt-rate-card__group">{rate.group}</span>
                <h4>{rate.name}</h4>
                <strong>{formatPrice(rate.price)} <small>INR</small></strong>
                <Button
                  variant="quiet"
                  size="small"
                  onClick={() => onOpen({
                    name: rate.name,
                    duration: rate.group,
                    price: rate.price,
                    description: "Personal training rate provided by SCOOT FITNESS.",
                  })}
                >
                  ENQUIRE <ArrowUpRight size={15} />
                </Button>
              </Reveal>
            ))}
          </div>
          <p className="demo-note">Personal training rates are shown as provided; ask the club to confirm billing period and inclusions.</p>
        </div>
      </div>
    </section>
  );
}

function TrainersSection({ onOpen }: { onOpen: (trainer: Trainer) => void }) {
  return (
    <section className="section trainers-section" id="trainers">
      <div className="container">
        <SectionTitle
          kicker="IN YOUR CORNER"
          title={<>Coaches who <span className="text-lime">get it.</span></>}
          copy="Good coaching is equal parts expertise, listening, and knowing when to say one more rep."
          side={<span className="section-count">MEET YOUR TEAM <ArrowUpRight size={14} /></span>}
        />
        <div className="trainer-grid">
          {trainers.map((trainer, index) => (
            <Reveal className="trainer-card" delay={index * 0.08} key={trainer.name}>
              <button className="trainer-card__photo" onClick={() => onOpen(trainer)} type="button" aria-label={`View ${trainer.name}'s profile`}>
                <img src={trainer.image} alt={trainer.name} loading="lazy" />
                <span className="trainer-card__plus"><Plus size={19} /></span>
                <span className="trainer-card__index">COACH 0{index + 1}</span>
              </button>
              <div className="trainer-card__details">
                <div><h3>{trainer.name}</h3><span>{trainer.role}</span></div>
                <button className="icon-link" onClick={() => onOpen(trainer)} aria-label={`Book ${trainer.name}`} type="button"><ArrowUpRight size={19} /></button>
              </div>
              <div className="trainer-card__cred"><Award size={14} />{trainer.certifications}</div>
            </Reveal>
          ))}
        </div>
        <p className="demo-note">{demoNote} Trainer profiles and certifications are examples.</p>
      </div>
    </section>
  );
}

function FitnessToolsSection() {
  return (
    <section className="section tools-section" id="tools">
      <div className="container">
        <SectionTitle
          kicker="KNOW YOUR BASELINE"
          title={<>A little data.<br /><span className="text-lime">A lot more direction.</span></>}
          copy="Use these simple tools to get a general starting point for your next conversation with a coach."
        />
        <div className="tools-grid">
          <Reveal><BmiCalculator /></Reveal>
          <Reveal delay={0.1}><CalorieCalculator /></Reveal>
        </div>
        <p className="health-note"><ShieldCheck size={15} />General screening estimates only—not a diagnosis or personalized medical or nutrition advice.</p>
      </div>
    </section>
  );
}

type BmiCategory = {
  name: string;
  description: string;
  color: string;
};

function getBmiCategory(value: number): BmiCategory {
  if (value < 18.5) return { name: "Underweight", description: "Below the typical screening range. Consider discussing your goals with a qualified health professional.", color: "#77b8ff" };
  if (value < 25) return { name: "Normal range", description: "Within the typical screening range. This measure is only one part of overall health.", color: "#B6FF3B" };
  if (value < 30) return { name: "Overweight", description: "Above the typical screening range. BMI alone cannot tell the full story of your health.", color: "#ffbe55" };
  return { name: "Obese range", description: "BMI is a broad screening tool and does not diagnose health conditions. Talk with a professional for guidance.", color: "#ff796b" };
}

function BmiCalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const centimeters = Number(height);
  const kilograms = Number(weight);
  const invalidHeight = height !== "" && (centimeters < 90 || centimeters > 250);
  const invalidWeight = weight !== "" && (kilograms < 25 || kilograms > 350);
  const value = !invalidHeight && !invalidWeight && centimeters > 0 && kilograms > 0
    ? kilograms / (centimeters / 100) ** 2
    : 0;
  const category = value ? getBmiCategory(value) : null;
  const marker = value ? Math.min(100, Math.max(0, ((value - 15) / 25) * 100)) : 0;

  return (
    <div className="tool-card">
      <div className="tool-card__head"><span className="tool-card__icon"><BarChart3 size={19} /></span><span>01 / BODY MASS INDEX</span></div>
      <h3>Find your BMI.</h3>
      <p className="tool-card__intro">A quick estimate using your height and weight.</p>
      <div className="tool-fields">
        <label className="field"><span>HEIGHT <small>CM</small></span><input type="number" min="90" max="250" step="0.1" value={height} onChange={(event) => setHeight(event.target.value)} placeholder="e.g. 175" /></label>
        <label className="field"><span>WEIGHT <small>KG</small></span><input type="number" min="25" max="350" step="0.1" value={weight} onChange={(event) => setWeight(event.target.value)} placeholder="e.g. 72" /></label>
      </div>
      <div className="bmi-result" aria-live="polite">
        <div><span className="result-label">YOUR BMI</span><strong>{value ? value.toFixed(1) : "—"}</strong></div>
        {category && <span className="result-badge" style={{ color: category.color, borderColor: `${category.color}66` }}>{category.name}</span>}
      </div>
      <div className="bmi-scale" aria-label="BMI scale from 15 to 40">
        <div className="bmi-scale__bar">
          <span className="bmi-scale__segment bmi-scale__segment--blue" />
          <span className="bmi-scale__segment bmi-scale__segment--green" />
          <span className="bmi-scale__segment bmi-scale__segment--yellow" />
          <span className="bmi-scale__segment bmi-scale__segment--red" />
          {value > 0 && <span className="bmi-scale__marker" style={{ left: `${marker}%` }} />}
        </div>
        <div className="bmi-scale__labels"><span>15</span><span>18.5</span><span>25</span><span>30</span><span>40</span></div>
      </div>
      <p className="tool-result-copy" aria-live="polite">
        {invalidHeight ? "Enter a height between 90 and 250 cm." : invalidWeight ? "Enter a weight between 25 and 350 kg." : category?.description ?? "Enter your height and weight to see an estimate."}
      </p>
    </div>
  );
}

const activityLevels = [
  { label: "Mostly sitting", factor: 1.2 },
  { label: "Light activity · 1–3 days", factor: 1.375 },
  { label: "Moderate · 3–5 days", factor: 1.55 },
  { label: "High · 6–7 days", factor: 1.725 },
  { label: "Very high / physical job", factor: 1.9 },
];

function CalorieCalculator() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("female");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [activity, setActivity] = useState(1.2);
  const ageValue = Number(age);
  const heightValue = Number(height);
  const weightValue = Number(weight);
  const invalid = (age !== "" && (ageValue < 13 || ageValue > 100)) ||
    (height !== "" && (heightValue < 90 || heightValue > 250)) ||
    (weight !== "" && (weightValue < 25 || weightValue > 350));
  const valid = !invalid && ageValue >= 13 && ageValue <= 100 &&
    heightValue >= 90 && heightValue <= 250 && weightValue >= 25 && weightValue <= 350;
  const bmr = valid
    ? 10 * weightValue + 6.25 * heightValue - 5 * ageValue + (gender === "male" ? 5 : -161)
    : 0;
  const maintenance = Math.round(bmr * activity);

  return (
    <div className="tool-card">
      <div className="tool-card__head"><span className="tool-card__icon"><Activity size={19} /></span><span>02 / DAILY ENERGY ESTIMATE</span></div>
      <h3>Get a calorie baseline.</h3>
      <p className="tool-card__intro">An estimate using the Mifflin–St Jeor equation.</p>
      <div className="calorie-fields">
        <label className="field"><span>AGE <small>YEARS</small></span><input type="number" min="13" max="100" value={age} onChange={(event) => setAge(event.target.value)} placeholder="e.g. 30" /></label>
        <label className="field"><span>GENDER <small>FOR EQUATION</small></span><select value={gender} onChange={(event) => setGender(event.target.value)}><option value="female">Female equation</option><option value="male">Male equation</option></select></label>
        <label className="field"><span>HEIGHT <small>CM</small></span><input type="number" min="90" max="250" value={height} onChange={(event) => setHeight(event.target.value)} placeholder="175" /></label>
        <label className="field"><span>WEIGHT <small>KG</small></span><input type="number" min="25" max="350" value={weight} onChange={(event) => setWeight(event.target.value)} placeholder="72" /></label>
        <label className="field field--wide"><span>ACTIVITY LEVEL</span><select value={activity} onChange={(event) => setActivity(Number(event.target.value))}>{activityLevels.map((level) => <option key={level.factor} value={level.factor}>{level.label}</option>)}</select></label>
      </div>
      <div className="calorie-results" aria-live="polite">
        <div><span>MAINTENANCE</span><strong>{valid ? maintenance.toLocaleString() : "—"} <small>kcal/day</small></strong></div>
        <div><span>GENTLE LOSS*</span><strong>{valid ? Math.max(1200, maintenance - 350).toLocaleString() : "—"} <small>kcal/day</small></strong></div>
        <div><span>GAIN ESTIMATE*</span><strong>{valid ? (maintenance + 250).toLocaleString() : "—"} <small>kcal/day</small></strong></div>
      </div>
      <p className="tool-result-copy" aria-live="polite">
        {invalid ? "Check age (13–100), height (90–250 cm), and weight (25–350 kg)." : `BMR: ${valid ? Math.round(bmr).toLocaleString() : "—"} kcal/day · *Illustrative estimates only; individual needs vary.`}
      </p>
    </div>
  );
}

function GallerySection({ onOpen }: { onOpen: (story: (typeof gallery)[number]) => void }) {
  const [selected, setSelected] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <SectionTitle
          kicker="THE CLUB IN MOTION"
          title={<>Progress looks <span className="text-lime">different on everyone.</span></>}
          copy="A few moments from the people, training, and energy that make this place feel like ours."
          side={<span className="section-count">MEMBER STORIES · DEMO</span>}
        />
        <div className="gallery-layout">
          <Reveal className="gallery-feature">
            <button className="gallery-feature__image" onClick={() => onOpen(gallery[selected])} type="button" aria-label={`View story: ${gallery[selected].title}`}>
              <img src={gallery[selected].image} alt="" loading="lazy" />
              <span className="gallery-feature__overlay" />
              <span className="gallery-feature__badge"><Sparkles size={14} /> MEMBER MOMENT · DEMO</span>
              <span className="gallery-feature__content"><small>{gallery[selected].tag}</small><strong>{gallery[selected].title}</strong><span>{gallery[selected].description}</span></span>
              <span className="gallery-feature__arrow"><ArrowUpRight size={20} /></span>
            </button>
          </Reveal>
          <div className="gallery-side">
            {gallery.map((item, index) => (
              <motion.button
                className={`gallery-story ${selected === index ? "gallery-story--active" : ""}`}
                key={item.title}
                onClick={() => setSelected(index)}
                type="button"
                initial={reduceMotion ? false : { opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.06 }}
              >
                <span className="gallery-story__thumb"><img src={item.image} alt="" loading="lazy" /></span>
                <span className="gallery-story__text"><small>0{index + 1} / {item.tag}</small><strong>{item.title}</strong><span>{item.description}</span></span>
                <ArrowUpRight size={17} />
              </motion.button>
            ))}
            <p className="demo-note">Sample gallery content for layout preview. Replace with consented club photography and verified member stories.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimetableSection({ onBook }: { onBook: (className: string) => void }) {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const [day, setDay] = useState(days[0]);
  const classes = timetable.filter((item) => item.day === day);

  return (
    <section className="section schedule-section" id="timetable">
      <div className="container">
        <SectionTitle
          kicker="MAKE A PLAN"
          title={<>Your week, <span className="text-lime">well spent.</span></>}
          copy="Drop into a coached class or make time for a session that is just yours."
          side={<span className="schedule-hours"><Clock3 size={15} /> {gym.openHours}</span>}
        />
        <div className="schedule">
          <div className="schedule__days" role="tablist" aria-label="Choose a day">
            {days.map((item, index) => (
              <button
                aria-selected={day === item}
                className={`schedule__day ${day === item ? "schedule__day--active" : ""}`}
                key={item}
                onClick={() => setDay(item)}
                role="tab"
                type="button"
              >
                <span>0{index + 1}</span>{item.slice(0, 3).toUpperCase()}
              </button>
            ))}
            <span className="schedule__closed"><span className="eyebrow__dot" />SUNDAY · OPEN GYM</span>
          </div>
          <div className="schedule__list" role="tabpanel">
            {classes.map((session, index) => (
              <Reveal className="schedule-row" delay={index * 0.04} key={`${session.day}-${session.time}`}>
                <span className="schedule-row__time">{session.time}<small>{session.length}</small></span>
                <span className={`schedule-row__type schedule-row__type--${session.type.toLowerCase().replace(" ", "-")}`}>{session.type}</span>
                <span className="schedule-row__name"><strong>{session.title}</strong><small>Coach {session.coach}</small></span>
                <button className="schedule-row__book" onClick={() => onBook(session.title)} type="button">BOOK A SPOT <ArrowUpRight size={15} /></button>
              </Reveal>
            ))}
          </div>
        </div>
        <p className="demo-note">{demoNote} Class times are an example and may change.</p>
      </div>
    </section>
  );
}

type BookingRecord = BookingSelection & {
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  note: string;
  submittedAt: string;
};

function ContactSection({
  selection,
  setSelection,
}: {
  selection: BookingSelection;
  setSelection: Dispatch<SetStateAction<BookingSelection>>;
}) {
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const fields = new FormData(form);
    const record: BookingRecord = {
      name: String(fields.get("name") ?? "").trim(),
      email: String(fields.get("email") ?? "").trim(),
      phone: String(fields.get("phone") ?? "").trim(),
      preferredDate: String(fields.get("date") ?? ""),
      note: String(fields.get("note") ?? "").trim(),
      ...selection,
      submittedAt: new Date().toISOString(),
    };
    try {
      const saved = window.localStorage.getItem("scoot-fitness-demo-enquiries");
      const previous: BookingRecord[] = saved ? JSON.parse(saved) as BookingRecord[] : [];
      if (!Array.isArray(previous)) throw new Error("Stored enquiries are not in the expected format.");
      window.localStorage.setItem("scoot-fitness-demo-enquiries", JSON.stringify([...previous, record]));
      setStatus({ type: "success", message: "Your enquiry is saved on this device. A club team would follow up in a live deployment." });
      form.reset();
      setSelection(emptySelection);
    } catch (error) {
      console.error("Could not save the demo enquiry to local storage.", error);
      setStatus({ type: "error", message: "This browser could not save your enquiry locally. Please try again or contact the club directly." });
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-shell">
          <Reveal className="contact-copy">
            <span className="section-kicker section-kicker--light"><span />TAKE THE FIRST STEP</span>
            <h2>Show up for<br /><span>yourself.</span></h2>
            <p>Tell us what you are looking for. We will help you find the right place to start.</p>
            <div className="contact-details">
              {gym.phone && <a href={`tel:${gym.phone.replace(/[^\d+]/g, "")}`}><span><Phone size={17} /></span><div><small>GIVE US A CALL</small><strong>{gym.phone}</strong></div><ArrowUpRight size={16} /></a>}
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(gym.location)}`} target="_blank" rel="noreferrer"><span><MapPin size={17} /></span><div><small>COME SAY HELLO</small><strong>{gym.location}</strong></div><ArrowUpRight size={16} /></a>
              {gym.email && <a href={`mailto:${gym.email}`}><span><Mail size={17} /></span><div><small>EMAIL THE CLUB</small><strong>{gym.email}</strong></div><ArrowUpRight size={16} /></a>}
            </div>
            <div className="contact-social"><span>FOLLOW THE CLUB</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Camera size={17} /></a><span>@scootfitness</span></div>
          </Reveal>
          <Reveal className="booking-card" delay={0.12}>
            <div className="booking-card__head"><span>YOUR NEXT MOVE</span><span><span className="eyebrow__dot" /> NO PRESSURE</span></div>
            <h3>Let’s get you started.</h3>
            <p>Share a few details and we’ll help match you with the right next step.</p>
            <form className="booking-form" onSubmit={submitEnquiry}>
              <div className="booking-form__row">
                <label className="field"><span>YOUR NAME</span><input name="name" autoComplete="name" required placeholder="Alex Morgan" /></label>
                <label className="field"><span>EMAIL ADDRESS</span><input name="email" type="email" autoComplete="email" required placeholder="alex@email.com" /></label>
              </div>
              <div className="booking-form__row">
                <label className="field"><span>PHONE <small>OPTIONAL</small></span><input name="phone" type="tel" autoComplete="tel" placeholder="+1 (555) 000-0000" /></label>
                <label className="field"><span>PREFERRED VISIT <small>OPTIONAL</small></span><input name="date" type="date" min={new Date().toISOString().slice(0, 10)} /></label>
              </div>
              <div className="booking-form__row booking-form__row--triple">
                <label className="field"><span>PROGRAM</span><select value={selection.program} onChange={(event) => setSelection((current) => ({ ...current, program: event.target.value }))}><option value="">Not decided yet</option>{programs.map((program) => <option key={program.name} value={program.name}>{program.name}</option>)}</select></label>
                <label className="field"><span>PACKAGE / PT</span><select value={selection.plan} onChange={(event) => setSelection((current) => ({ ...current, plan: event.target.value }))}><option value="">Let’s talk options</option><optgroup label="Membership packages">{plans.map((plan) => <option key={plan.name} value={plan.name}>{plan.name} · ₹{formatPrice(plan.price)}</option>)}</optgroup><optgroup label="Personal training">{personalTrainingRates.map((rate) => <option key={rate.name} value={rate.name}>{rate.name} · ₹{formatPrice(rate.price)}</option>)}</optgroup></select></label>
                <label className="field"><span>COACH</span><select value={selection.trainer} onChange={(event) => setSelection((current) => ({ ...current, trainer: event.target.value }))}><option value="">Choose later</option>{trainers.map((trainer) => <option key={trainer.name} value={trainer.name}>{trainer.name}</option>)}</select></label>
              </div>
              <label className="field"><span>WHAT WOULD YOU LIKE TO WORK ON? <small>OPTIONAL</small></span><textarea name="note" rows={3} placeholder="Tell us what matters to you..." /></label>
              <div className="booking-form__submit">
                <Button type="submit">REQUEST A VISIT <ArrowUpRight size={16} /></Button>
                <span>No backend—this demo saves your request locally.</span>
              </div>
              {status && <p className={`form-status form-status--${status.type}`} role="status">{status.type === "success" && <Check size={16} />}{status.message}</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <a className="brand brand--footer" href="#home">
            <span className="brand__mark"><Dumbbell size={19} /></span>
            <span className="brand__wordmark"><strong>{gym.name}</strong><small>{gym.descriptor}</small></span>
          </a>
          <p>Built for every version of you.<br /><span>{gym.location} · {gym.openHours}</span></p>
          <a className="footer-top" href="#home">BACK TO TOP <ChevronDown size={15} /></a>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} {gym.name} Athletic Club. Demo website by MINAH TECH.</span>
          <span>DESIGNED TO MOVE YOU <span className="footer-spark">✳</span></span>
        </div>
      </div>
    </footer>
  );
}

export default App;
