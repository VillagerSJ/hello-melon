import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import pipImg from "@/assets/pip.svg";
import logoImg from "@/assets/hello-melon-logo.svg";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "Hello Melon — Healthcare that feels a little more human" },
      {
        name: "description",
        content:
          "Meet Pip, your emotionally intelligent healthcare companion. Hello Melon connects you with the right doctor through a calm, conversational experience.",
      },
      { property: "og:title", content: "Hello Melon — Healthcare that feels human" },
      {
        property: "og:description",
        content: "A calm, conversational way to find the right care.",
      },
    ],
  }),
});

/* ---------- shared bits ---------- */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

function Blob({ className, color }: { className?: string; color: string }) {
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute rounded-full blur-3xl ${className ?? ""}`}
      style={{ background: color, opacity: 0.55 }}
      animate={{ y: [0, -20, 0], x: [0, 12, 0] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function Pip({ size = 72, float = true }: { size?: number; float?: boolean }) {
  const img = (
    <img
      src={pipImg}
      alt="Pip, the Hello Melon companion"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="drop-shadow-[0_10px_30px_rgba(249,175,174,0.35)]"
    />
  );
  if (!float) return img;
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      {img}
    </motion.div>
  );
}

/* ---------- NAV ---------- */

function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <a href="#" className="flex items-center gap-2.5">
          <img src={logoImg} alt="Hello Melon" className="h-10 w-auto md:h-11" />

        </a>
        <nav className="hidden items-center gap-9 text-sm text-muted-foreground md:flex">
          <a href="#how" className="hover:text-foreground transition">How it works</a>
          <a href="#pip" className="hover:text-foreground transition">Meet Pip</a>
          <a href="#doctors" className="hover:text-foreground transition">Doctors</a>
          <a href="#trust" className="hover:text-foreground transition">Safety</a>
        </nav>
        <a
          href="#cta"
          className="rounded-full bg-foreground/90 px-4 py-2 text-sm font-medium text-cream shadow-soft transition hover:translate-y-[-1px] hover:bg-foreground"
        >
          Talk to Pip
        </a>
      </div>
    </header>
  );
}

/* ---------- HERO ---------- */

const heroLines = [
  "Healthcare that feels a little more human.",
  "Finding care shouldn’t feel stressful.",
];

function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % heroLines.length), 5200);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero-gradient relative overflow-hidden pt-28 pb-24 md:pt-36 md:pb-32">
      <Blob className="-left-20 top-24 h-[420px] w-[420px]" color="var(--mint)" />
      <Blob className="right-[-80px] top-10 h-[460px] w-[460px]" color="var(--coral)" />
      <Blob className="left-1/3 bottom-[-160px] h-[420px] w-[420px]" color="var(--lemon)" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2 md:px-10">
        {/* Left */}
        <motion.div initial="hidden" animate="show" variants={fadeUp}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-medium text-foreground/70">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Early access — meet your companion
          </div>

          <h1 className="text-balance text-[44px] font-semibold leading-[1.05] tracking-tight text-foreground md:text-[64px]">
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {heroLines[i]}
            </motion.span>
          </h1>

          <p className="text-pretty mt-6 max-w-xl text-[17px] leading-relaxed text-muted-foreground md:text-lg">
            Meet Pip 🍉 — your emotionally intelligent healthcare companion that helps connect
            you with the right doctor through a warm conversational experience.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#cta"
              className="rounded-2xl bg-primary px-6 py-3.5 text-[15px] font-semibold text-primary-foreground shadow-soft transition will-change-transform hover:-translate-y-0.5 hover:shadow-float"
            >
              Talk to Pip
            </a>
            <a
              href="#how"
              className="rounded-2xl border border-border bg-cream/70 px-6 py-3.5 text-[15px] font-semibold text-foreground backdrop-blur transition hover:bg-white"
            >
              Explore Hello Melon
            </a>
          </div>
        </motion.div>

        {/* Right – chat */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="glass relative mx-auto w-full max-w-[440px] rounded-3xl p-5 shadow-float"
          >
            <div className="mb-4 flex items-center gap-3 border-b border-white/40 pb-4">
              <Pip size={44} float={false} />
              <div>
                <div className="text-sm font-semibold text-foreground">Pip</div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  here with you
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <ChatBubble from="pip">Hi there. How are you feeling today?</ChatBubble>
              <ChatBubble from="user" delay={0.6}>
                I’ve had a headache since yesterday.
              </ChatBubble>
              <ChatBubble from="pip" delay={1.2}>
                I’m sorry you’re not feeling well. Let’s figure this out together.
              </ChatBubble>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.9, duration: 0.5 }}
                className="flex gap-1.5 pl-1 pt-1"
              >
                <Dot /> <Dot d={0.15} /> <Dot d={0.3} />
              </motion.div>
            </div>
          </motion.div>

          {/* Floating mini cards */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass-soft absolute -left-6 bottom-6 hidden rounded-2xl p-3 text-xs shadow-soft md:block"
          >
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-[color:var(--sky)] text-base">🩺</span>
              <div>
                <div className="font-semibold text-foreground">Dr. Amara Wynter</div>
                <div className="text-muted-foreground">Family medicine · Kingston</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="glass-soft absolute -right-3 top-4 hidden rounded-2xl px-3 py-2 text-xs shadow-soft md:flex md:items-center md:gap-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span className="font-medium text-foreground">Available today</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Dot({ d = 0 }: { d?: number }) {
  return (
    <motion.span
      className="block h-1.5 w-1.5 rounded-full bg-foreground/40"
      animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 1.1, repeat: Infinity, delay: d, ease: "easeInOut" }}
    />
  );
}

function ChatBubble({
  from,
  delay = 0,
  children,
}: {
  from: "pip" | "user";
  delay?: number;
  children: React.ReactNode;
}) {
  const isPip = from === "pip";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={`flex ${isPip ? "justify-start" : "justify-end"}`}
    >
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed shadow-sm ${
          isPip
            ? "rounded-tl-md bg-white text-foreground"
            : "rounded-tr-md bg-[color:var(--mint)] text-primary-foreground"
        }`}
      >
        {children}
      </div>
    </motion.div>
  );
}

/* ---------- HOW IT WORKS ---------- */

function HowItWorks() {
  const cards = [
    {
      title: "Talk to Pip",
      icon: "💬",
      bg: "var(--coral)",
      text: "Tell Pip how you’re feeling through a calm conversational experience.",
    },
    {
      title: "Get Matched",
      icon: "🩺",
      bg: "var(--sky)",
      text: "Receive recommended doctors based on your needs and location.",
    },
    {
      title: "Request Care",
      icon: "📅",
      bg: "var(--lemon)",
      text: "Book care quickly without stressful healthcare workflows.",
    },
  ];
  return (
    <section id="how" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="How it works"
          title="Three calm steps to better care."
          subtitle="No forms, no phone trees, no pressure — just a conversation."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl bg-white/80 p-7 shadow-soft ring-1 ring-black/[0.03] backdrop-blur transition"
            >
              <div
                className="mb-6 grid h-14 w-14 place-items-center rounded-2xl text-2xl shadow-soft"
                style={{ background: c.bg }}
              >
                {c.icon}
              </div>
              <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                0{i + 1}
              </div>
              <h3 className="text-xl font-semibold text-foreground">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{c.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      {eyebrow && (
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-muted-foreground ring-1 ring-black/[0.04] backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {eyebrow}
        </div>
      )}
      <h2 className="text-balance text-[34px] font-semibold leading-[1.1] tracking-tight text-foreground md:text-[48px]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-pretty mt-5 text-lg leading-relaxed text-muted-foreground">{subtitle}</p>
      )}
    </motion.div>
  );
}

/* ---------- DIFFERENTIATOR ---------- */

function Differentiator() {
  return (
    <section className="sunset-gradient relative overflow-hidden py-28 md:py-36">
      <Blob className="-left-20 top-20 h-[360px] w-[360px]" color="var(--coral)" />
      <Blob className="right-[-60px] bottom-20 h-[360px] w-[360px]" color="var(--lemon)" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-2 md:px-10">
        <SectionHeading
          center={false}
          eyebrow="Why Hello Melon"
          title="Healthcare apps forgot how people actually feel."
          subtitle="Most healthcare platforms feel cold, overwhelming, and clinical. Hello Melon was designed to feel calm, supportive, and emotionally safe — from the very first interaction."
        />

        {/* Floating UI previews collage */}
        <div className="relative h-[480px]">
          <FloatPreview
            className="left-2 top-4 w-[230px]"
            delay={0}
            title="Onboarding"
            body="Tell us a little about you. No rush."
            tone="coral"
          />
          <FloatPreview
            className="right-4 top-24 w-[240px]"
            delay={0.2}
            title="Pip"
            body="Take a breath. I’m here whenever you’re ready."
            tone="mint"
          />
          <FloatPreview
            className="left-10 bottom-6 w-[260px]"
            delay={0.4}
            title="Recommended"
            body="Dr. Amara Wynter · Family medicine"
            tone="sky"
          />
        </div>
      </div>
    </section>
  );
}

function FloatPreview({
  className,
  delay,
  title,
  body,
  tone,
}: {
  className?: string;
  delay: number;
  title: string;
  body: string;
  tone: "coral" | "mint" | "sky";
}) {
  const toneBg =
    tone === "coral" ? "var(--coral)" : tone === "mint" ? "var(--mint)" : "var(--sky)";
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`glass absolute rounded-2xl p-4 shadow-float ${className ?? ""}`}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6 + delay * 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="mb-2 flex items-center gap-2">
          <span
            className="h-6 w-6 rounded-lg"
            style={{ background: toneBg, opacity: 0.85 }}
          />
          <span className="text-xs font-semibold text-foreground">{title}</span>
        </div>
        <p className="text-[13px] leading-relaxed text-muted-foreground">{body}</p>
      </motion.div>
    </motion.div>
  );
}

/* ---------- PIP SHOWCASE ---------- */

function PipShowcase() {
  const pills = [
    "Emotional Check-ins",
    "Smart Doctor Matching",
    "Simple Appointment Requests",
    "Guided Intake",
    "Returning User Continuity",
  ];
  return (
    <section id="pip" className="relative py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2 md:px-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center"
        >
          <div className="absolute inset-0 -z-10 rounded-full bg-[color:var(--coral)] opacity-30 blur-3xl" />
          <Pip size={360} />
        </motion.div>

        <div>
          <SectionHeading
            center={false}
            eyebrow="Meet Pip 🍉"
            title="A companion, not a chatbot."
            subtitle="Pip helps guide your healthcare journey through warm conversational support, simple intake, and personalized doctor recommendations."
          />

          <div className="mt-8 flex flex-wrap gap-2.5">
            {pills.map((p, i) => (
              <motion.span
                key={p}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-foreground shadow-soft ring-1 ring-black/[0.04]"
              >
                {p}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- DOCTORS ---------- */

const doctors = [
  { name: "Dr. Amara Wynter", spec: "Family Medicine", parish: "Kingston", avail: "Available today", tone: "var(--mint)", initials: "AW" },
  { name: "Dr. Marcus Bell",  spec: "Pediatrics",      parish: "St. Andrew", avail: "Tomorrow",       tone: "var(--coral)", initials: "MB" },
  { name: "Dr. Naomi Clarke", spec: "Dermatology",     parish: "Montego Bay", avail: "This week",     tone: "var(--sky)", initials: "NC" },
  { name: "Dr. Ethan Reid",   spec: "Internal Medicine", parish: "Mandeville", avail: "Available today", tone: "var(--lemon)", initials: "ER" },
  { name: "Dr. Lily Chen",    spec: "Mental Health",    parish: "Kingston",   avail: "This week",     tone: "var(--mint)", initials: "LC" },
  { name: "Dr. Omar Sterling",spec: "Cardiology",       parish: "Spanish Town", avail: "Tomorrow",     tone: "var(--coral)", initials: "OS" },
];

function Doctors() {
  return (
    <section id="doctors" className="relative overflow-hidden py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Doctors"
          title="Real humans, ready when you are."
          subtitle="Hand-vetted providers across every parish, matched to your moment."
        />
      </div>

      <div className="mt-14 overflow-x-auto pb-6">
        <div className="mx-auto flex w-max gap-5 px-6 md:px-10">
          {doctors.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="w-[280px] shrink-0 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-black/[0.04]"
            >
              <div
                className="mb-4 flex h-40 items-center justify-center rounded-2xl text-4xl font-semibold text-foreground/80"
                style={{
                  background: `linear-gradient(135deg, ${d.tone}, color-mix(in oklab, ${d.tone} 40%, white))`,
                }}
              >
                {d.initials}
              </div>
              <div className="text-[15px] font-semibold text-foreground">{d.name}</div>
              <div className="mt-0.5 text-sm text-muted-foreground">{d.spec}</div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <Tag>{d.parish}</Tag>
                <Tag accent>{d.avail}</Tag>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tag({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
        accent
          ? "bg-[color:var(--mint)] text-primary-foreground"
          : "bg-[color:var(--cream)] text-muted-foreground ring-1 ring-black/[0.04]"
      }`}
    >
      {children}
    </span>
  );
}

/* ---------- MOBILE ---------- */

function MobileSection() {
  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2 md:px-10">
        <div className="relative flex justify-center">
          <div className="absolute inset-0 -z-10 rounded-[4rem] bg-[color:var(--mint)] opacity-25 blur-3xl" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            animate={{ y: [0, -10, 0] }}
            // motion will merge whileInView+animate; small float
            style={{ animationDuration: "6s" }}
            className="relative h-[600px] w-[300px] rounded-[3rem] bg-foreground p-3 shadow-float"
          >
            <div className="hero-gradient relative h-full w-full overflow-hidden rounded-[2.4rem] p-5">
              <div className="absolute left-1/2 top-3 h-5 w-24 -translate-x-1/2 rounded-full bg-foreground" />
              <div className="mt-8 flex items-center gap-2.5">
                <Pip size={36} float={false} />
                <div>
                  <div className="text-sm font-semibold text-foreground">Pip</div>
                  <div className="text-[11px] text-muted-foreground">here with you</div>
                </div>
              </div>
              <div className="mt-6 space-y-2.5">
                <MiniBubble>How are you feeling today?</MiniBubble>
                <MiniBubble me>Tired and a bit anxious.</MiniBubble>
                <MiniBubble>Thanks for sharing. Let’s take this slowly.</MiniBubble>
              </div>
              <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/80 p-3 text-[11px] text-muted-foreground backdrop-blur">
                Type a message…
              </div>
            </div>
          </motion.div>
        </div>

        <div>
          <SectionHeading
            center={false}
            eyebrow="Mobile"
            title="Built for real life."
            subtitle="Whether you’re at home, at work, or helping family — Hello Melon is designed to feel effortless on mobile."
          />
        </div>
      </div>
    </section>
  );
}

function MiniBubble({ children, me = false }: { children: React.ReactNode; me?: boolean }) {
  return (
    <div className={`flex ${me ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-3 py-2 text-[12px] leading-snug ${
          me
            ? "rounded-tr-md bg-[color:var(--mint)] text-primary-foreground"
            : "rounded-tl-md bg-white text-foreground shadow-sm"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

/* ---------- TRUST ---------- */

function Trust() {
  const items = [
    { t: "Secure Messaging",     d: "End-to-end encrypted conversations.", i: "🔒" },
    { t: "Privacy Focused",      d: "Your data is yours. Always.",          i: "🛡️" },
    { t: "Verified Providers",   d: "Hand-vetted, licensed doctors.",       i: "✓" },
    { t: "Human-Centered Design", d: "Built with empathy at every step.",   i: "💚" },
  ];
  return (
    <section id="trust" className="sky-gradient relative overflow-hidden py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Trust & safety"
          title="Healthcare should feel safe."
          subtitle="Built with the highest standards of privacy, security, and care."
        />
        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <motion.div
              key={it.t}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="rounded-3xl bg-white/80 p-6 shadow-soft ring-1 ring-black/[0.03] backdrop-blur"
            >
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-[color:var(--cream)] text-lg">
                {it.i}
              </div>
              <div className="font-semibold text-foreground">{it.t}</div>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{it.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA ---------- */

function FinalCTA() {
  return (
    <section id="cta" className="sunset-gradient relative overflow-hidden py-32 md:py-44">
      <Blob className="left-1/2 top-10 h-[420px] w-[420px] -translate-x-1/2" color="var(--coral)" />
      <Blob className="right-10 bottom-0 h-[340px] w-[340px]" color="var(--lemon)" />

      <div className="relative mx-auto max-w-3xl px-6 text-center md:px-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-8 inline-block"
        >
          <Pip size={120} />
        </motion.div>

        <h2 className="text-balance text-[40px] font-semibold leading-[1.05] tracking-tight text-foreground md:text-[60px]">
          Let’s make healthcare feel better.
        </h2>
        <p className="text-pretty mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          Join the early-access community shaping a calmer, kinder way to find care.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#"
            className="rounded-2xl bg-primary px-7 py-3.5 text-[15px] font-semibold text-primary-foreground shadow-soft transition hover:-translate-y-0.5 hover:shadow-float"
          >
            Talk to Pip
          </a>
          <a
            href="#"
            className="rounded-2xl border border-border bg-white/80 px-7 py-3.5 text-[15px] font-semibold text-foreground backdrop-blur transition hover:bg-white"
          >
            Join Early Access
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */

function Footer() {
  return (
    <footer className="border-t border-border/60 bg-cream py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-10">
        <div className="flex items-center gap-2">
          <img src={logoImg} alt="Hello Melon" className="h-9 w-auto" />
        </div>
        <nav className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground">About</a>
          <a href="#doctors" className="hover:text-foreground">Doctors</a>
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Terms</a>
          <a href="#" className="hover:text-foreground">Contact</a>
        </nav>
        <div className="flex items-center gap-3 text-muted-foreground">
          <a href="#" aria-label="Twitter" className="hover:text-foreground">𝕏</a>
          <a href="#" aria-label="Instagram" className="hover:text-foreground">◎</a>
          <a href="#" aria-label="LinkedIn" className="hover:text-foreground">in</a>
        </div>
      </div>
      <div className="mt-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Hello Melon. Made with care.
      </div>
    </footer>
  );
}

/* ---------- PAGE ---------- */

function Landing() {
  return (
    <main className="relative bg-background text-foreground">
      <Nav />
      <Hero />
      <HowItWorks />
      <Differentiator />
      <PipShowcase />
      <Doctors />
      <MobileSection />
      <Trust />
      <FinalCTA />
      <Footer />
    </main>
  );
}
