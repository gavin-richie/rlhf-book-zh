import Link from "next/link";
import { LOCALE_LABELS, LOCALES } from "@/i18n/config";

/** Top-level nav for the English home (mirrors rlhfbook.com's header). */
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

/**
 * English-style home for /en. Mirrors the structure of
 * https://rlhfbook.com/ — Abstract, RLHF Book Ecosystem, Acknowledgements,
 * Changelog, Citation — but uses our locale switcher + brand chrome.
 */
export function EnglishHome() {
  return (
    <main className="english-home">
      <header className="english-home-nav-wrap">
        <nav className="english-home-nav" aria-label="Primary">
          <Link className="english-home-nav-brand" href="/en">
            <strong>RLHF Book</strong>
            <span>Reinforcement Learning from Human Feedback</span>
          </Link>
          <ul className="english-home-nav-list">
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
          <nav className="chapnav" aria-label="Language">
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
        </nav>
      </header>

      {/* Title + lead */}
      <section className="english-home-hero">
        <p className="english-home-tagline">A book by Nathan Lambert</p>
        <h1>RLHF Book: Reinforcement Learning from Human Feedback and LLM Post-Training</h1>
      </section>

      {/* Abstract */}
      <section className="english-home-section">
        <h2>Abstract</h2>
        <p>{ABSTRACT}</p>
      </section>

      {/* RLHF Book Ecosystem */}
      <section className="english-home-section">
        <h2>RLHF Book Ecosystem</h2>
        <p className="english-home-section-intro">
          The book is released with a variety of companion resources — codebase, library, course, and
          community translations — to be a one-stop shop for learning all foundational concepts for
          post-training language models.
        </p>
        <div className="english-home-ecosystem">
          {ECOSYSTEM.map((card) => (
            <a
              key={card.title}
              href={card.href}
              target="_blank"
              rel="noopener"
              className="english-home-card"
            >
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Acknowledgements */}
      <section className="english-home-section">
        <h2>Acknowledgements</h2>
        <p>{ACKNOWLEDGEMENTS}</p>
        <p className="english-home-section-aside">
          <a
            href="https://github.com/natolambert/rlhf-book/graphs/contributors"
            target="_blank"
            rel="noopener"
          >
            See all contributors on GitHub
          </a>
        </p>
      </section>

      {/* Changelog */}
      <section className="english-home-section">
        <h2>Changelog</h2>
        <p className="english-home-section-aside">
          Last built: 19 July 2026 ·{" "}
          <a
            href="https://rlhfbook.com/course"
            target="_blank"
            rel="noopener"
          >
            See full changelog on the course page
          </a>
        </p>
        <ul className="english-home-changelog">
          {CHANGELOG.map((entry) => (
            <li key={entry.date}>
              <strong>{entry.date}</strong>
              <span>{entry.note}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Citation */}
      <section className="english-home-section">
        <h2>Citation</h2>
        <p>
          If you found this useful for your research, please cite it!
        </p>
        <pre className="english-home-bibtex">{CITATION_BIBTEX}</pre>
        <p className="english-home-section-aside">
          &copy; 2024–2026 Nathan Lambert ·{" "}
          <a href="https://rlhfbook.com" target="_blank" rel="noopener">
            rlhfbook.com
          </a>
        </p>
      </section>
    </main>
  );
}

const ABSTRACT = `Reinforcement learning from human feedback (RLHF) has become a crucial tool to build the latest machine learning systems at scale. The field grew around the core methods of RLHF into today's broader suite of post-training techniques. In this book, we give a comprehensive introduction to the core methods for post-training models for people with some level of quantitative background, organized around the canonical RLHF recipe. The book starts with what RLHF does and why it was created, with seminal technical milestones in its young history and a primer on reinforcement learning context needed to understand the book. The core of the book details every optimization stage in using RLHF, from starting with instruction tuning to training a reward model and finally all of rejection sampling, reinforcement learning, on-policy distillation, and direct alignment algorithms. The book also discusses broader topics, such as the origins of RLHF — both in recent literature and in a convergence of disparate fields of science in economics, philosophy, and optimal control. The book concludes with advanced topics — understudied or emerging research questions in synthetic data, tool-use, character training, and evaluation — and open questions for the field.`;

const ECOSYSTEM = [
  {
    title: "Welcome to the Course",
    desc: "Book overview & course introduction. Lecture videos accompany each chapter.",
    href: "https://www.youtube.com/watch?v=jQPiH-KB4B0&list=PLL1tdVxB1CpVpEtMHxwuR4uI4Lxjw00_y",
  },
  {
    title: "Run the code",
    desc: "A codebase for the algorithms in this book — instruction tuning, reward models, policy gradients, direct alignment, and more.",
    href: "https://github.com/natolambert/rlhf-book/tree/main/code",
  },
  {
    title: "Example RLHF'd model completions",
    desc: "Compare model completions at each post-training stage — base, SFT, RM, RLHF, DPO, etc.",
    href: "https://rlhfbook.com/library",
  },
  {
    title: "Join the Community",
    desc: "Discuss the book on Discord with the broader post-training community.",
    href: "https://discord.gg/yz5AwK4gBR",
  },
  {
    title: "Community Translations",
    desc: "Unofficial translations maintained by readers, independent of the official print editions. This site is the Traditional Chinese translation by Twinkle AI Community.",
    href: "https://github.com/jweihe/RLHF-book-Chinese",
  },
];

const ACKNOWLEDGEMENTS = `I would like to thank the following people who helped me directly with this project: Costa Huang, Ross Taylor, Hamish Ivison, John Schulman, Valentina Pyatkin, Daniel Han, Shane Gu, Joanne Jang, LJ Miranda, Sharan Maiya, Andrew Carr, Cameron R. Wolfe, and others in my RL sphere (and of course Claude, which helped edit and write a lot of this book).`;

const CHANGELOG = [
  { date: "April 2026", note: "Final editorial polish for print — ported Manning edition improvements, clarity pass on equations and terminology, typo/grammar fixes across all chapters, product chapter expansions. The book is heading to print, so expect fewer content changes going forward." },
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

const CITATION_BIBTEX = `@book{rlhf2026lambert,
  author = {Nathan Lambert},
  title  = {Reinforcement Learning from Human Feedback},
  year   = {2026},
  publisher = {Online},
  url    = {https://rlhfbook.com}
}`;