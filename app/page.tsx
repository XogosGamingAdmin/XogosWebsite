"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { PageTracker } from "@/components/Analytics";
import { MarketingLayout } from "@/layouts/Marketing/Marketing";
import styles from "./page.module.css";

// ---------------------------------------------------------------------------
// Program data — palettes and copy are taken from each program's own site
// ---------------------------------------------------------------------------

interface Theme {
  mode: "light" | "dark";
  background: string;
  text: string;
  muted: string;
  accent: string;
  accentText: string;
  highlight: string;
  serif?: boolean;
}

interface ProgramLink {
  label: string;
  href: string;
  external?: boolean;
}

interface Program {
  id: string;
  name: string;
  domain: string;
  category: string;
  tagline: string;
  description: string;
  image?: string;
  features: string[];
  primary?: ProgramLink;
  secondary?: ProgramLink;
  comingSoon?: boolean;
  theme: Theme;
  /** The program's own site has a dark mode; visitors can switch to it here. */
  darkVariant?: { image: string; theme: Theme };
}

const programs: Program[] = [
  {
    id: "xogos-gaming",
    name: "Xogos Gaming",
    domain: "myxogos.com",
    category: "Educational Gaming",
    tagline: "Where learning feels like play.",
    description:
      "An educational gaming platform where students ages 6 to 18 learn by playing. Over 25 games, free classes in more than 12 gamified academies, and Xogos coins earned for gameplay, good grades, and volunteer service. Coins can be spent in games or turned into real scholarships for universities and trade schools, with parents approving every reward.",
    image: "/images/hub/xogos-gaming.jpg",
    features: [
      "25+ Educational Games",
      "12+ Academies",
      "Ages 6–18",
      "Coins Become Scholarships",
    ],
    primary: { label: "Explore Xogos Gaming", href: "/xogos-gaming" },
    secondary: {
      label: "Play at myXogos.com",
      href: "https://www.myxogos.com",
      external: true,
    },
    theme: {
      mode: "light",
      background: "#f7f5f0",
      text: "#15171c",
      muted: "#4a4f5a",
      accent: "#e8590c",
      accentText: "#ffffff",
      highlight: "#e8590c",
    },
    darkVariant: {
      image: "/images/hub/xogos-gaming-dark.jpg",
      theme: {
        mode: "dark",
        background:
          "radial-gradient(ellipse at 50% 0%, rgba(255, 107, 10, 0.18) 0%, transparent 60%), #050505",
        text: "#ffffff",
        muted: "rgba(255, 255, 255, 0.72)",
        accent: "#ff6b0a",
        accentText: "#ffffff",
        highlight: "#ff7a1a",
      },
    },
  },
  {
    id: "xogos-academy",
    name: "Xogos Academy",
    domain: "xogosacademy.com",
    category: "Online School",
    tagline:
      "Graduate with a diploma, a business, and a neighborhood that knows your name.",
    description:
      "An online school of specialized academies, built for doing. Students finish core classes at their own level in two to three hours, then spend the rest of the day building a business, serving their community through iServ, and learning real skills. Thirteen academies, one enrollment, and seven ways to learn every topic.",
    image: "/images/hub/xogos-academy.jpg",
    features: [
      "13 Academies",
      "2–3 Hours of Core Daily",
      "7 Ways to Learn",
      "Projects, Service & Business",
    ],
    primary: {
      label: "Visit Xogos Academy",
      href: "https://www.xogosacademy.com",
      external: true,
    },
    theme: {
      mode: "dark",
      background: "linear-gradient(160deg, #081226 0%, #0e1f42 100%)",
      text: "#ffffff",
      muted: "rgba(255, 255, 255, 0.74)",
      accent: "#f4b63f",
      accentText: "#111111",
      highlight: "#f4b63f",
    },
  },
  {
    id: "xogos-education",
    name: "Xogos Education",
    domain: "xogoseducation.com",
    category: "School Partnerships",
    tagline:
      "More classes for your students, taught many ways, aligned to your state.",
    description:
      "Xogos Education partners with public, charter, and private schools to offer individual online classes that students take while staying enrolled with you. Videos, activities, exams, games, and simulations come from 13 specialized academies, aligned to your state, with every grade and every minute in your teachers' hands.",
    image: "/images/hub/xogos-education.jpg",
    features: [
      "Public, Charter & Private",
      "Aligned in 50 States",
      "Teachers Keep the Grades",
      "Start With One Class",
    ],
    primary: {
      label: "Visit Xogos Education",
      href: "https://www.xogoseducation.com",
      external: true,
    },
    theme: {
      mode: "light",
      background: "#f8f5ee",
      text: "#0b1630",
      muted: "#3f4a63",
      accent: "#f4b63f",
      accentText: "#0b1630",
      highlight: "#c8102e",
    },
  },
  {
    id: "xogos-audio",
    name: "Xogos Audio",
    domain: "xogosaudio.com",
    category: "Podcasts & Lesson Casts",
    tagline: "Your podcast, start to finish, in a few buttons.",
    description:
      "Record podcasts and lesson casts right in the browser, solo or with guests. One take becomes a captioned video podcast and an audio podcast, published to Apple Podcasts, Spotify, YouTube, and your own website. Built for creators, teachers, students, and youth programs, and 10% of every plan funds scholarships.",
    image: "/images/hub/xogos-audio.jpg",
    features: [
      "Record Solo or With Guests",
      "Captioned Video + Audio",
      "Publish Everywhere",
      "10% Funds Scholarships",
    ],
    primary: {
      label: "Visit Xogos Audio",
      href: "https://www.xogosaudio.com",
      external: true,
    },
    theme: {
      mode: "dark",
      background:
        "radial-gradient(ellipse at 25% 0%, rgba(240, 120, 30, 0.2) 0%, transparent 60%), #0e0f13",
      text: "#ffffff",
      muted: "rgba(255, 255, 255, 0.72)",
      accent: "#f0a830",
      accentText: "#111111",
      highlight: "#f28c28",
    },
  },
  {
    id: "xogos-ai",
    name: "Xogos AI",
    domain: "xogosai.com",
    category: "AI Image & Video",
    tagline: "Your story. Now showing.",
    description:
      "Write it, cast it, voice it, animate it. Xogos AI turns one idea into a finished, talking video in minutes, with no camera, no actors, and no editing software. Image, avatar, audio, and animation tools work side by side with an AI agent, so anyone can bring a story from a single idea to the screen.",
    image: "/images/hub/xogos-ai.jpg",
    features: ["Images & Avatars", "Voice & Audio", "Animation", "AI Agent"],
    primary: {
      label: "Visit Xogos AI",
      href: "https://www.xogosai.com",
      external: true,
    },
    theme: {
      mode: "dark",
      background: "linear-gradient(160deg, #120c08 0%, #22170e 100%)",
      text: "#f7efe4",
      muted: "rgba(247, 239, 228, 0.72)",
      accent: "#e9c27a",
      accentText: "#1a120a",
      highlight: "#e9c27a",
      serif: true,
    },
  },
  {
    id: "mylearningsource",
    name: "My Learning Source",
    domain: "mylearningsource.com",
    category: "Homeschool Marketplace",
    tagline: "Every homeschool resource your family needs, in your state.",
    description:
      "A year-round homeschool marketplace built state by state, now open in all 50 states. Families find verified education vendors, plain-English guides to their state's education-choice programs, live and written workshops, parent reviews, and family discounts, all in one place. Vendors, podcasters, and bloggers reach the families who need them.",
    image: "/images/hub/mylearningsource.jpg",
    features: [
      "Open in 50 States",
      "Verified Vendors",
      "School Choice Guides",
      "Workshops & Discounts",
    ],
    primary: {
      label: "Visit My Learning Source",
      href: "https://www.mylearningsource.com",
      external: true,
    },
    theme: {
      mode: "light",
      background: "#ffffff",
      text: "#0b2a5b",
      muted: "#45577a",
      accent: "#0b2a5b",
      accentText: "#ffffff",
      highlight: "#c98400",
    },
  },
  {
    id: "iserv",
    name: "iServ Volunteer",
    domain: "iservapp.org",
    category: "Student Volunteering",
    tagline: "Find service projects near you.",
    description:
      "Real service projects from local nonprofits, close to home or from home. Students search by ZIP code, serve, and have every hour verified by the nonprofit. Verified hours earn Xogos coins and build toward a service certificate, giving families and educators a simple way to turn community service into lasting rewards.",
    image: "/images/hub/iserv.jpg",
    features: [
      "Local Nonprofit Projects",
      "Every Hour Verified",
      "Earn Xogos Coins",
      "Service Certificate",
    ],
    primary: {
      label: "Visit iServ",
      href: "https://www.iservapp.org",
      external: true,
    },
    theme: {
      mode: "dark",
      background: "linear-gradient(160deg, #03111a 0%, #04261f 100%)",
      text: "#ffffff",
      muted: "rgba(255, 255, 255, 0.72)",
      accent: "#19d3a8",
      accentText: "#03201a",
      highlight: "#19d3a8",
    },
  },
  {
    id: "historical-conquest",
    name: "Historical Conquest",
    domain: "historicalconquest.com",
    category: "History Card Game & Digital",
    tagline: "The most interactive way to learn history.",
    description:
      "Pirates, presidents, inventors, and pharaohs come to the table in a strategy card game, and now online with free digital play. Families and classrooms use Historical Conquest's curriculum, homeschool resources, and tournaments to turn the people of the past into a game everyone wants to play again and again.",
    image: "/images/hub/historical-conquest.jpg",
    features: [
      "Strategy Card Game",
      "Play Free Online",
      "Curriculum",
      "Tournaments",
    ],
    primary: {
      label: "Visit Historical Conquest",
      href: "https://www.historicalconquest.com",
      external: true,
    },
    theme: {
      mode: "dark",
      background: "linear-gradient(160deg, #0d1f3c 0%, #17325c 100%)",
      text: "#ffffff",
      muted: "rgba(255, 255, 255, 0.74)",
      accent: "#b83a2e",
      accentText: "#ffffff",
      highlight: "#f2c230",
      serif: true,
    },
  },
];

const partnerPrograms: Program[] = [
  {
    id: "roadscout",
    name: "RoadScout",
    domain: "roadscout",
    category: "Trip Planning App",
    tagline: "Trip planning, built by Xogos.",
    description:
      "RoadScout is a trip planning app that Xogos is building for a partner company. It is designed to help travelers plan their routes, choose the stops worth making along the way, and keep every detail of a road trip organized in one place, from the first idea to the drive home. Launch details are coming soon.",
    features: [
      "Route Planning",
      "Stops Along the Way",
      "Trip Organization",
      "Built by Xogos",
    ],
    comingSoon: true,
    theme: {
      mode: "dark",
      background: "linear-gradient(160deg, #061c26 0%, #0a2f3e 100%)",
      text: "#ffffff",
      muted: "rgba(255, 255, 255, 0.72)",
      accent: "#38bdf8",
      accentText: "#04202c",
      highlight: "#38bdf8",
    },
  },
  {
    id: "carecert",
    name: "CareCert",
    domain: "carecert",
    category: "Medical Education & Compliance",
    tagline: "Know your facility is ready for the state.",
    description:
      "CareCert tracks the training Oregon requires for every person on a care facility's staff, and walks facilities back to compliance after a fall, a citation, or a fine. Tell it what happened and when, and it builds the checklist for that type of facility, works out the deadlines, and cites the rule behind each step.",
    image: "/images/hub/carecert.jpg",
    features: [
      "Staff Training Tracking",
      "Incident Checklists",
      "Deadline Calculation",
      "Rule Citations",
    ],
    comingSoon: true,
    theme: {
      mode: "light",
      background: "#f4f7fb",
      text: "#0f2a4a",
      muted: "#475a74",
      accent: "#0f2a4a",
      accentText: "#ffffff",
      highlight: "#1f5fa8",
    },
  },
];

// ---------------------------------------------------------------------------
// Components
// ---------------------------------------------------------------------------

function ProgramLinkButton({
  link,
  variant,
}: {
  link: ProgramLink;
  variant: "primary" | "secondary";
}) {
  const className =
    variant === "primary" ? styles.programCta : styles.programCtaSecondary;
  const content = (
    <>
      {link.label}
      <span className={styles.ctaArrow} aria-hidden="true">
        →
      </span>
    </>
  );

  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {content}
    </Link>
  );
}

function ProgramSection({
  program,
  index,
}: {
  program: Program;
  index: number;
}) {
  const [darkMode, setDarkMode] = React.useState(false);
  const theme =
    darkMode && program.darkVariant ? program.darkVariant.theme : program.theme;
  const imageFirst = index % 2 === 0;
  const isLight = theme.mode === "light";

  return (
    <section
      id={program.id}
      className={`${styles.programSection} ${isLight ? styles.light : styles.dark} ${theme.serif ? styles.serif : ""}`}
      style={
        {
          "--bg": theme.background,
          "--text": theme.text,
          "--muted": theme.muted,
          "--accent": theme.accent,
          "--accent-text": theme.accentText,
          "--highlight": theme.highlight,
        } as React.CSSProperties
      }
      aria-labelledby={`${program.id}-name`}
    >
      <div
        className={`${styles.programCard} ${imageFirst ? styles.imageLeft : styles.imageRight}`}
      >
        <div className={styles.programImageWrap}>
          <div className={styles.browserFrame}>
            <div className={styles.browserBar}>
              <span className={styles.browserDots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className={styles.browserAddress}>
                {program.comingSoon
                  ? `${program.name} · coming soon`
                  : program.domain}
              </span>
              {program.darkVariant && (
                <div
                  className={styles.modeToggle}
                  role="group"
                  aria-label={`${program.name} site color mode`}
                >
                  <button
                    type="button"
                    className={`${styles.modeButton} ${!darkMode ? styles.modeButtonActive : ""}`}
                    aria-pressed={!darkMode}
                    onClick={() => setDarkMode(false)}
                  >
                    <span aria-hidden="true">☀</span> Light
                  </button>
                  <button
                    type="button"
                    className={`${styles.modeButton} ${darkMode ? styles.modeButtonActive : ""}`}
                    aria-pressed={darkMode}
                    onClick={() => setDarkMode(true)}
                  >
                    <span aria-hidden="true">☾</span> Dark
                  </button>
                </div>
              )}
            </div>
            <div className={styles.browserViewport}>
              {program.comingSoon && (
                <span className={styles.comingSoonBadge}>Coming Soon</span>
              )}
              {program.image && program.darkVariant ? (
                <>
                  <Image
                    src={program.image}
                    alt={`${program.name} website homepage, light mode`}
                    width={1440}
                    height={900}
                    sizes="(max-width: 992px) 100vw, 580px"
                    className={`${styles.programImage} ${styles.imageLayer} ${darkMode ? styles.imageHidden : ""}`}
                    aria-hidden={darkMode}
                  />
                  <Image
                    src={program.darkVariant.image}
                    alt={`${program.name} website homepage, dark mode`}
                    width={1440}
                    height={900}
                    sizes="(max-width: 992px) 100vw, 580px"
                    className={`${styles.programImage} ${styles.imageLayer} ${darkMode ? "" : styles.imageHidden}`}
                    aria-hidden={!darkMode}
                  />
                </>
              ) : program.image ? (
                <Image
                  src={program.image}
                  alt={`${program.name} website homepage`}
                  width={1440}
                  height={900}
                  sizes="(max-width: 992px) 100vw, 580px"
                  className={styles.programImage}
                />
              ) : (
                <div className={styles.programImagePlaceholder}>
                  <span className={styles.placeholderMark}>
                    {program.name.charAt(0)}
                  </span>
                  <span className={styles.placeholderText}>{program.name}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={styles.programContent}>
          <p className={styles.programEyebrow}>
            <span className={styles.programNumber}>
              {String(index + 1).padStart(2, "0")}
            </span>
            {program.category}
          </p>
          <h2 id={`${program.id}-name`} className={styles.programName}>
            {program.name}
          </h2>
          <p className={styles.programTagline}>{program.tagline}</p>
          <p className={styles.programDescription}>{program.description}</p>

          <ul className={styles.programFeatures}>
            {program.features.map((feature) => (
              <li key={feature} className={styles.featureTag}>
                {feature}
              </li>
            ))}
          </ul>

          <div className={styles.programCtas}>
            {program.comingSoon ? (
              <span className={styles.programCtaDisabled}>Coming Soon</span>
            ) : (
              <>
                {program.primary && (
                  <ProgramLinkButton link={program.primary} variant="primary" />
                )}
                {program.secondary && (
                  <ProgramLinkButton
                    link={program.secondary}
                    variant="secondary"
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Homepage — hub for every Xogos program
// ---------------------------------------------------------------------------

export default function HomePage() {
  const allPrograms = [...programs, ...partnerPrograms];

  return (
    <MarketingLayout>
      <PageTracker pagePath="/" pageName="Homepage" />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.heroGradient}></div>
          <div className={styles.heroPattern}></div>
        </div>

        <div className={styles.heroContent}>
          <div className={styles.heroLogoWrap}>
            <Image
              src="/images/XogosLogo.png"
              alt="Xogos Gaming Inc"
              width={180}
              height={108}
              className={styles.heroLogo}
              priority
            />
          </div>

          <h1 className={styles.heroTitle}>
            <span className={styles.heroTitleMain}>Xogos Gaming, Inc.</span>
            <span className={styles.heroTitleSub}>
              Transforming Education Through Innovation
            </span>
          </h1>

          <p className={styles.heroDescription}>
            We build educational technology that makes learning engaging,
            rewarding, and accessible. From games and online schools to
            podcasting, AI, and volunteer service, our family of programs helps
            students, families, and schools reach their full potential.
          </p>

          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNumber}>10</span>
              <span className={styles.heroStatLabel}>Programs</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNumber}>25+</span>
              <span className={styles.heroStatLabel}>Educational Games</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNumber}>13</span>
              <span className={styles.heroStatLabel}>Academies</span>
            </div>
          </div>

          <div className={styles.heroCtas}>
            <a href="#programs" className={styles.heroPrimaryCta}>
              Explore Our Programs
            </a>
            <Link href="/about" className={styles.heroSecondaryCta}>
              About the Company
            </Link>
          </div>
        </div>
      </section>

      {/* Program directory */}
      <nav className={styles.directory} aria-label="Xogos programs">
        <ul className={styles.directoryList}>
          {allPrograms.map((program) => (
            <li key={program.id}>
              <a
                href={`#${program.id}`}
                className={styles.directoryLink}
                style={
                  { "--dot": program.theme.highlight } as React.CSSProperties
                }
              >
                {program.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mission */}
      <section className={styles.mission}>
        <div className={styles.missionContent}>
          <h2 className={styles.missionTitle}>Our Mission</h2>
          <p className={styles.missionText}>
            At Xogos Gaming, Inc., we believe that education should be an
            adventure. Our mission is to create innovative educational
            experiences that inspire lifelong learning, build practical skills,
            and reward academic achievement with real opportunities. Through
            gamification, AI, and community engagement, we&apos;re building the
            future of education.
          </p>
          <div className={styles.missionPillars}>
            <div className={styles.missionPillar}>
              <span className={styles.pillarIcon}>🎮</span>
              <span className={styles.pillarLabel}>Play</span>
              <span className={styles.pillarDesc}>
                Engaging games that teach
              </span>
            </div>
            <div className={styles.missionPillar}>
              <span className={styles.pillarIcon}>📚</span>
              <span className={styles.pillarLabel}>Learn</span>
              <span className={styles.pillarDesc}>
                Curriculum-aligned content
              </span>
            </div>
            <div className={styles.missionPillar}>
              <span className={styles.pillarIcon}>🎓</span>
              <span className={styles.pillarLabel}>Earn</span>
              <span className={styles.pillarDesc}>
                Real scholarship rewards
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <div id="programs" className={styles.programsContainer}>
        <div className={styles.programsHeader}>
          <h2 className={styles.programsSectionTitle}>Our Programs</h2>
          <p className={styles.programsSectionSubtitle}>
            Eight programs, one mission: learning that rewards effort.
          </p>
        </div>

        {programs.map((program, index) => (
          <ProgramSection key={program.id} program={program} index={index} />
        ))}

        <div className={styles.programsHeader}>
          <h2 className={styles.programsSectionTitle}>Built for Partners</h2>
          <p className={styles.programsSectionSubtitle}>
            The same team and technology, building software for other companies.
          </p>
        </div>

        {partnerPrograms.map((program, index) => (
          <ProgramSection
            key={program.id}
            program={program}
            index={programs.length + index}
          />
        ))}
      </div>

      {/* Corporate */}
      <section className={styles.corporate}>
        <div className={styles.corporateContent}>
          <h2 className={styles.corporateTitle}>
            A Professional Educational Company
          </h2>
          <p className={styles.corporateDescription}>
            Xogos Gaming, Inc. (DBA Xogos Education) is a registered corporation
            committed to transparency, accountability, and educational
            excellence. Our Board of Directors provides strategic oversight to
            ensure we deliver on our mission to transform education.
          </p>

          <div className={styles.corporateLinks}>
            <Link href="/about" className={styles.corporateLink}>
              <span className={styles.corporateLinkIcon}>🏢</span>
              <span className={styles.corporateLinkText}>About Us</span>
            </Link>
            <Link href="/boardroom" className={styles.corporateLink}>
              <span className={styles.corporateLinkIcon}>👥</span>
              <span className={styles.corporateLinkText}>
                Board of Directors
              </span>
            </Link>
            <Link href="/audits" className={styles.corporateLink}>
              <span className={styles.corporateLinkIcon}>📊</span>
              <span className={styles.corporateLinkText}>Audit Results</span>
            </Link>
            <Link href="/contact" className={styles.corporateLink}>
              <span className={styles.corporateLinkIcon}>📧</span>
              <span className={styles.corporateLinkText}>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Transform Learning?</h2>
          <p className={styles.ctaDescription}>
            Whether you&apos;re a parent seeking engaging education for your
            children, an educator looking for classroom solutions, or a school
            administrator exploring partnerships, we&apos;re here to help.
          </p>
          <div className={styles.ctaButtons}>
            <a
              href="https://www.myxogos.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaPrimaryButton}
            >
              Start Playing Today
            </a>
            <Link href="/contact" className={styles.ctaSecondaryButton}>
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
