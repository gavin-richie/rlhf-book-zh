import Link from "next/link";
import { LOCALE_LABELS, LOCALES } from "@/i18n/config";
import {
  ArrowRight,
  BookOpen,
  GitBranch,
  Globe,
  Library,
  Languages,
  MessagesSquare,
  PlayCircle,
} from "lucide-react";

/** Inline GitHub mark — Lucide dropped brand glyphs to avoid trademark issues. */
function GithubMark({ width = 16, height = 16 }: { width?: number; height?: number }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

/** Top-level nav mirrors rlhfbook.com's primary header. */
const HOME_NAV: { label: string; href: string; external: boolean }[] = [
  { label: "Home", href: "/en", external: false },
  { label: "Course", href: "https://www.youtube.com/playlist?list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y", external: true },
  { label: "Code", href: "https://github.com/natolambert/rlhf-book/tree/main/code", external: true },
  { label: "Library", href: "https://rlhfbook.com/library", external: true },
  { label: "RL Cheatsheet", href: "https://rlhfbook.com/rl-cheatsheet", external: true },
  { label: "Discord", href: "https://discord.gg/yz5AwK4gBR", external: true },
  { label: "GitHub", href: "https://github.com/natolambert/rlhf-book", external: true },
  { label: "PDF", href: "https://rlhfbook.com/book.pdf", external: true },
];

const ABSTRACT = `Reinforcement learning from human feedback (RLHF) has become a crucial tool to build the latest machine learning systems at scale. The field grew around the core methods of RLHF into today's broader suite of post-training techniques. In this book, we give a comprehensive introduction to the core methods for post-training models for people with some level of quantitative background, organized around the canonical RLHF recipe. The book starts with what RLHF does and why it was created, with seminal technical milestones in its young history and a primer on reinforcement learning context needed to understand the book. The core of the book details every optimization stage in using RLHF, from starting with instruction tuning to training a reward model and finally all of rejection sampling, reinforcement learning, on-policy distillation, and direct alignment algorithms. The book also discusses broader topics, such as the origins of RLHF — both in recent literature and in a convergence of disparate fields of science in economics, philosophy, and optimal control. The book concludes with advanced topics — understudied or emerging research questions in synthetic data, tool-use, character training, and evaluation — and open questions for the field.`;

type EcosystemCard = {
  icon: "youtube" | "github" | "library" | "discord" | "languages";
  title: string;
  desc: string;
  href: string;
};

const ECOSYSTEM: EcosystemCard[] = [
  {
    icon: "youtube",
    title: "Welcome to the Course",
    desc: "Book overview & course introduction. Lecture videos accompany each chapter.",
    href: "https://www.youtube.com/watch?v=jQPiH-KB4B0&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y",
  },
  {
    icon: "github",
    title: "Run the code",
    desc: "A codebase for the algorithms in this book — instruction tuning, reward models, policy gradients, direct alignment, and more.",
    href: "https://github.com/natolambert/rlhf-book/tree/main/code",
  },
  {
    icon: "library",
    title: "Example RLHF'd model completions",
    desc: "Compare model completions at each post-training stage — base, SFT, RM, RLHF, DPO, etc.",
    href: "https://rlhfbook.com/library",
  },
  {
    icon: "discord",
    title: "Join the Community",
    desc: "Discuss the book on Discord with the broader post-training community.",
    href: "https://discord.gg/yz5AwK4gBR",
  },
  {
    icon: "languages",
    title: "Community Translations",
    desc: "Unofficial translations maintained by readers, independent of the official print editions.",
    href: "/",
  },
];

function EcosystemIcon({ name }: { name: EcosystemCard["icon"] }) {
  const props = { width: 20, height: 20, "aria-hidden": true } as const;
  switch (name) {
    case "youtube":
      return <PlayCircle {...props} />;
    case "github":
      return <GitBranch {...props} />;
    case "library":
      return <Library {...props} />;
    case "discord":
      return <MessagesSquare {...props} />;
    case "languages":
      return <Languages {...props} />;
  }
}

const ERRATA: { heading: string; items: string[] }[] = [
  {
    heading: "Content additions and fixes",
    items: [
      "Added a short subsection on agentic evaluation (Chapter 16) — #492.",
      "Clarified the history of outcome reward models, fixed some loose language, and reorganized the reward modeling chapter (Chapter 5) — #516.",
      "Cleaned up RL notation, especially the trajectory sampling distribution and time indexing (Chapter 6) — #466.",
      "Expanded the on-policy distillation section, particularly more on self-distillation and OPSD (Chapter 12) — #439.",
    ],
  },
  {
    heading: "Organizational improvements",
    items: [
      "Renamed Chapter 12 to “Synthetic Data & Distillation” — #469.",
      "Reordered the regularization chapter for better flow (Chapter 15) — #486.",
    ],
  },
  {
    heading: "Typos and minor fixes",
    items: [
      "Added an extra line to the Bradley–text-bar reward model loss derivation (Chapter 5) — #465.",
      "Fixed the description of the reference model in the policy ratio (Chapter 6) — #488.",
      "Cleaned up assorted typos and minor wording issues — #495.",
    ],
  },
];

const ACKNOWLEDGEMENTS = `I would like to thank the following people who helped me directly with this project: Costa Huang, Ross Taylor, Hamish Ivison, John Schulman, Valentina Pyatkin, Daniel Han, Shane Gu, Joanne Jang, LJ Miranda, Sharan Maiya, Andrew Carr, Cameron R. Wolfe, and others in my RL sphere (and of course Claude, which helped edit and write a lot of this book).`;

const CHANGELOG: { date: string; note: string }[] = [
  { date: "August 2026", note: "Finished accompanying course; Amazon sales begin." },
  { date: "July 2026", note: "The print, ePub, and liveBook editions were published by Manning." },
  { date: "April 2026", note: "Final editorial polish for print — ported Manning edition improvements, clarity pass on equations and terminology, typo/grammar fixes across all chapters, product chapter expansions." },
  { date: "March 2026", note: "Launch course page with lecture videos; PDF syntax highlighting; product chapter expansions (Ch. 17)." },
  { date: "February 2026", note: "v2 content: direct alignment chapter, new diagrams, RL cheatsheet, appendices, search bar, Kindle support, editor fixes." },
  { date: "January 2026", note: "Major chapter reorganization to match Manning book structure; code examples library; old URLs redirect to new locations." },
  { date: "December 2025", note: "Working on v2 of the book based on editors' feedback." },
  { date: "November 2025", note: "Manning preorder available." },
  { date: "July 2025", note: "Add tool use chapter." },
  { date: "June 2025", note: "v1.1. Lots of RLVR/reasoning improvements." },
  { date: "April 2025", note: "Finish v0; overoptimization, open questions, etc.; evaluation section; RLHF × Product research, improving website, reasoning section." },
  { date: "March 2025", note: "Improving policy gradient section; finish DPO, major cleaning; start DPO chapter, improve intro." },
  { date: "February 2025", note: "Improve SEO, add IFT chapter; RM additions, preference data, policy gradient finalization; PPO and GAE; added changelog, revamped introduction." },
  { date: "January 2025", note: "Policy gradients (REINFORCE, PPO, GRPO); overoptimization content; discussion content merged from the blog; navigation and code-listing improvements." },
  { date: "December 2024", note: "Preferences chapter; continued cleaning and additions." },
  { date: "October 2024", note: "Regularization, preferences, and reward modeling chapters; figures and formatting." },
  { date: "August 2024", note: "First chapters drafted (rejection sampling, bibliography); automated site builds set up." },
  { date: "May 2024", note: "rlhfbook.com domain purchased; project started." },
];

const CITATION_WEB = `@misc{lambert2025reinforcementlearninghumanfeedback,
  title  = {Reinforcement Learning from Human Feedback},
  author = {Nathan Lambert},
  year   = {2025},
  eprint = {2504.12501},
  archivePrefix = {arXiv},
  primaryClass  = {cs.LG},
  url    = {https://arxiv.org/abs/2504.12501}
}`;

const CITATION_BOOK = `@book{lambert2026reinforcement,
  author    = {Nathan Lambert},
  title     = {Reinforcement Learning from Human Feedback: Alignment and post-training of {LLMs}},
  year      = {2026},
  publisher = {Manning Publications},
  isbn      = {9781633434301},
  url       = {https://www.manning.com/books/reinforcement-learning-from-human-feedback}
}`;

/**
 * English-style home for /en. Mirrors the structure of
 * https://rlhfbook.com/ — Abstract, Errata, RLHF Book Ecosystem,
 * Acknowledgements, Changelog, Citation. Visually independent from the
 * Chinese homepages; uses editorial typography (Cormorant Garamond /
 * Libre Baskerville) and a book-brown / amber palette scoped to
 * `[lang="en"]` so the three Chinese homepages are untouched.
 */
export function EnglishHome() {
  return (
    <main className="rlhf-home">
      {/* Primary nav — sticky, mirrors rlhfbook.com */}
      <header className="rlhf-nav">
        <div className="rlhf-nav-inner">
          <Link className="rlhf-nav-brand" href="/en">
            <strong>RLHF Book</strong>
            <span>Reinforcement Learning from Human Feedback</span>
          </Link>
          <ul className="rlhf-nav-list">
            {HOME_NAV.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <nav className="rlhf-lang" aria-label="Language">
            {LOCALES.map((l) => (
              <a
                key={l}
                href={l === "en" ? "/en" : l === "zh-TW" ? "/" : `/${l}`}
                aria-current={l === "en" ? "true" : undefined}
                className={l === "en" ? "locale-link active" : "locale-link"}
              >
                {LOCALE_LABELS[l]}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="rlhf-hero">
        <p className="rlhf-hero-eyebrow">A book by Nathan Lambert</p>
        <h1 className="rlhf-hero-title">
          Reinforcement Learning from Human Feedback
        </h1>
        <p className="rlhf-hero-subtitle">
          A short introduction to RLHF and the broader suite of
          post-training techniques for language models.
        </p>
        <div className="rlhf-hero-cta">
          <Link className="rlhf-btn rlhf-btn--primary" href="/en/chapters/ch01">
            Start reading <ArrowRight width={16} height={16} aria-hidden />
          </Link>
          <a
            className="rlhf-btn rlhf-btn--ghost"
            href="https://github.com/natolambert/rlhf-book"
            target="_blank"
            rel="noopener"
          >
            <GithubMark /> View on GitHub
          </a>
        </div>
      </section>

      {/* Abstract */}
      <section className="rlhf-section">
        <h2>Abstract</h2>
        <p className="rlhf-prose">{ABSTRACT}</p>
      </section>

      {/* Web Version vs. Physical Book (Errata) */}
      <section className="rlhf-section">
        <h2>Web Version vs. Physical Book (Errata Fixes)</h2>
        <p className="rlhf-section-intro">
          The book will be re-printed roughly 2 and 6 months after the
          initial print in July 2026. This section tracks the differences
          between the web version and the physical book, and will be
          updated to note which improvements or fixes make it into which
          print version.
        </p>
        {ERRATA.map((group) => (
          <div key={group.heading} className="rlhf-errata-group">
            <h3>{group.heading}:</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* RLHF Book Ecosystem */}
      <section className="rlhf-section">
        <h2>RLHF Book Ecosystem</h2>
        <div className="rlhf-ecosystem">
          {ECOSYSTEM.map((card) => (
            <a
              key={card.title}
              href={card.href}
              target={card.href.startsWith("http") ? "_blank" : undefined}
              rel={card.href.startsWith("http") ? "noopener" : undefined}
              className="rlhf-card"
            >
              <span className="rlhf-card-icon">
                <EcosystemIcon name={card.icon} />
              </span>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Acknowledgements */}
      <section className="rlhf-section">
        <h2>Acknowledgements</h2>
        <p className="rlhf-prose">{ACKNOWLEDGEMENTS}</p>
        <p className="rlhf-section-aside">
          Additionally, thank you to the{" "}
          <a
            href="https://github.com/natolambert/rlhf-book/graphs/contributors"
            target="_blank"
            rel="noopener"
          >
            contributors on GitHub
          </a>{" "}
          who helped improve this project.
        </p>
      </section>

      {/* Changelog */}
      <section className="rlhf-section">
        <h2>Changelog</h2>
        <p className="rlhf-section-aside">
          <em>Last built: 12 August 2026</em>
        </p>
        <ol className="rlhf-changelog">
          {CHANGELOG.map((entry) => (
            <li key={entry.date}>
              <strong className="rlhf-changelog-date">{entry.date}</strong>
              <span className="rlhf-changelog-note">{entry.note}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Citation */}
      <section className="rlhf-section">
        <h2>Citation</h2>
        <p>If you found this useful for your research, please cite it!</p>
        <h3 className="rlhf-cite-heading">For the web and arXiv version:</h3>
        <pre className="rlhf-bibtex">{CITATION_WEB}</pre>
        <h3 className="rlhf-cite-heading">For the Manning edition:</h3>
        <pre className="rlhf-bibtex">{CITATION_BOOK}</pre>
      </section>

      {/* Footer */}
      <footer className="rlhf-footer">
        <p>
          &copy; 2024–2026 Nathan Lambert ·{" "}
          <a href="https://rlhfbook.com" target="_blank" rel="noopener">
            rlhfbook.com
          </a>
        </p>
        <ul className="rlhf-footer-links">
          <li>
            <a
              href="https://github.com/natolambert/rlhf-book"
              target="_blank"
              rel="noopener"
              aria-label="GitHub repository"
            >
              <GithubMark width={18} height={18} />
            </a>
          </li>
          <li>
            <a
              href="https://arxiv.org/abs/2504.12501"
              target="_blank"
              rel="noopener"
              aria-label="arXiv paper"
            >
              <BookOpen width={18} height={18} aria-hidden />
            </a>
          </li>
          <li>
            <a
              href="https://www.manning.com/books/reinforcement-learning-from-human-feedback"
              target="_blank"
              rel="noopener"
              aria-label="Manning edition"
            >
              <Globe width={18} height={18} aria-hidden />
            </a>
          </li>
          <li>
            <a
              href="https://discord.gg/yz5AwK4gBR"
              target="_blank"
              rel="noopener"
              aria-label="Discord community"
            >
              <MessagesSquare width={18} height={18} aria-hidden />
            </a>
          </li>
        </ul>
      </footer>
    </main>
  );
}