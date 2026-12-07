import { ArrowLeft, ArrowUpRight, Check, Network, ShieldCheck, Target } from 'lucide-react';

const principles = [
  {
    icon: Target,
    number: '01',
    title: 'Purpose before autonomy',
    description: 'Start with a meaningful business outcome, not a technology demo. The work defines where an agent belongs.',
  },
  {
    icon: ShieldCheck,
    number: '02',
    title: 'Guardrails before scale',
    description: 'Make decision rights, limits, escalation paths, and accountability visible before increasing independence.',
  },
  {
    icon: Network,
    number: '03',
    title: 'People stay in the loop',
    description: 'Design the handoffs that let people bring judgment to the moments that matter most.',
  },
];

const path = [
  {
    number: '01',
    title: 'Map the work',
    description: 'See how decisions and information actually move through the business today.',
  },
  {
    number: '02',
    title: 'Define the boundaries',
    description: 'Choose what an agent may do, what it must ask, and what always belongs to a person.',
  },
  {
    number: '03',
    title: 'Pilot with oversight',
    description: 'Prove value in a focused workflow while the right people can observe and intervene.',
  },
  {
    number: '04',
    title: 'Measure and expand',
    description: 'Use outcomes, not activity, to decide what earns more responsibility next.',
  },
];

const questions = [
  {
    question: 'Where should a leader begin with agentic AI?',
    answer: 'Begin with one important workflow where the outcome is clear, the work is understood, and accountability can be named. A focused starting point creates better learning than a broad technology rollout.',
  },
  {
    question: 'Is agentic AI about replacing people?',
    answer: 'The goal is better capacity for judgment, not less human responsibility. Good systems make repetitive work lighter while keeping people accountable for the decisions that require context, care, and consequence.',
  },
  {
    question: 'What does the Harvard course add to this work?',
    answer: 'My Harvard Data Science Initiative specialty course in agentic AI strengthens the strategy and governance lens I bring to how autonomous systems are designed, introduced, and responsibly put to work.',
  },
];

function AgenticAIPage() {
  return (
    <div className="site-shell agentic-page">
      <div className="top-line" />
      <header className="site-header agentic-header">
        <a className="brand" href="/" aria-label="Julio Pinet home">
          <span className="brand-mark">JP</span>
          <span className="brand-name">Julio Pinet<span>.</span></span>
        </a>
        <a className="agentic-home-link" href="/"><ArrowLeft size={15} /> Back to home</a>
      </header>

      <main>
        <section className="agentic-hero section-wrap">
          <div className="agentic-hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> Harvard Data Science Initiative · Agentic AI</p>
            <h1>Agentic AI, with a human<br /><em>at the center.</em></h1>
            <p className="agentic-hero-lede">I help leaders turn AI ambition into governed operating systems — designed to act with purpose, earn trust, and improve how work gets done.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="/#contact">Start a conversation <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#approach">See the approach <span>↓</span></a>
            </div>
            <div className="agentic-credential"><span className="credential-mark">HDSI</span><span><strong>Harvard Data Science Initiative</strong><small>Agentic AI · specialty course</small></span></div>
          </div>
          <div className="agentic-hero-visual" aria-label="Agentic AI built around purpose, trust, and outcomes">
            <div className="agentic-visual-grid" />
            <div className="agentic-visual-core"><span>AGENTIC</span><strong>AI</strong><small>purpose · trust · outcomes</small></div>
            <div className="agentic-visual-note agentic-note-top">Human judgment<br /><span>always in the system</span></div>
            <div className="agentic-visual-note agentic-note-bottom">Governance<br /><span>before autonomy</span></div>
          </div>
        </section>

        <section className="agentic-signal-band" aria-label="Agentic AI principles">
          <div className="agentic-signal-wrap"><span>The standard is not autonomy</span><b>✦</b><span>The standard is better decisions</span><b>✦</b><span>The standard is measurable progress</span></div>
        </section>

        <section id="approach" className="agentic-section section-wrap section-padding">
          <div className="section-label"><span>01</span><span>The opportunity</span></div>
          <div className="agentic-intro-grid">
            <div><p className="eyebrow">Beyond the pilot</p><h2>Make AI useful<br />in the <em>real work.</em></h2></div>
            <div className="agentic-body-copy"><p>Many teams have already put AI to work. The harder step is connecting those local gains to governed systems that hold up in daily operations and produce outcomes leaders can measure.</p><p>Agentic AI creates an opportunity to move from assistance to coordinated action. The opportunity is real — and so is the responsibility to decide where an agent can act, when it should ask, and how people remain accountable.</p></div>
          </div>
          <div className="agentic-principles">{principles.map((principle) => { const Icon = principle.icon; return <article className="agentic-principle" key={principle.number}><div className="agentic-principle-top"><span>{principle.number}</span><Icon size={22} strokeWidth={1.5} /></div><h3>{principle.title}</h3><p>{principle.description}</p></article>; })}</div>
        </section>

        <section className="agentic-trust-section section-padding">
          <div className="section-wrap">
            <div className="section-label light"><span>02</span><span>The foundation</span></div>
            <div className="agentic-trust-heading"><h2>Trust is not a feature<br />added <em>later.</em></h2><p>It is the operating condition that lets a system take on more responsibility with confidence.</p></div>
            <div className="agentic-trust-grid"><div className="agentic-quote"><span className="quote-mark">“</span><p>Which decisions in your business would you trust an agent to make tomorrow? What would you need to see before you did?</p><span className="quote-rule" /></div><div className="agentic-trust-points"><div><Check size={17} /><span><strong>Clear limits</strong> make a system easier to trust.</span></div><div><Check size={17} /><span><strong>Named accountability</strong> keeps important decisions human-led.</span></div><div><Check size={17} /><span><strong>Visible outcomes</strong> show whether the system is helping.</span></div></div></div>
          </div>
        </section>

        <section className="agentic-path-section section-wrap section-padding">
          <div className="section-label"><span>03</span><span>A practical path</span></div>
          <div className="agentic-path-heading"><h2>From ambition to<br /><em>operating reality.</em></h2><p>Start small enough to learn. Design carefully enough to trust. Build toward a system your team can actually use.</p></div>
          <div className="agentic-path-grid">{path.map((step) => <article className="agentic-path-step" key={step.number}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></article>)}</div>
        </section>

        <section className="agentic-faq-section section-wrap section-padding">
          <div className="section-label"><span>04</span><span>Questions worth asking</span></div>
          <div className="agentic-faq-heading"><h2>Responsible progress<br /><em>starts with better questions.</em></h2></div>
          <div className="agentic-faq-list">{questions.map((item) => <article key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></article>)}</div>
        </section>

        <section className="agentic-cta-section section-padding"><div className="section-wrap agentic-cta-inner"><div><p className="eyebrow">Ready to make it practical?</p><h2>Let&apos;s find the work<br /><em>worth changing.</em></h2></div><a className="button button-teal" href="/#contact">Start a conversation <ArrowUpRight size={17} /></a></div></section>
      </main>

      <footer className="site-footer section-wrap"><a className="brand" href="/"><span className="brand-mark">JP</span><span className="brand-name">Julio Pinet<span>.</span></span></a><p>AI strategy for leaders who intend to move.</p><div className="footer-right"><span>© 2026 Julio Pinet</span><a href="/">Back to home ↑</a></div></footer>
    </div>
  );
}

export default AgenticAIPage;
