
import {
  ShieldCheck, MessageSquare, Globe, FileUp,
  AudioLines, ArrowRight, LockKeyhole,
  AlertTriangle, Search, CheckCircle2
} from "lucide-react";

function Home() {
  const pillars = [
    {
      icon: MessageSquare,
      title: "Message Shield",
      description: "Analyse suspicious SMS, WhatsApp messages and emails."
    },
    {
      icon: Globe,
      title: "URL & Website Shield",
      description: "Check suspicious links and identify potentially unsafe websites."
    },
    {
      icon: FileUp,
      title: "File & Image Shield",
      description: "Upload screenshots and documents for AI-powered analysis."
    },
    {
      icon: AudioLines,
      title: "Voice Shield",
      description: "Analyse suspicious call recordings and identify manipulation."
    }
  ];

  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">
            <ShieldCheck size={16} /> YOUR DIGITAL SAFETY COMPANION
          </span>

          <h1>
            Don't Trust Every Message.
            <span> Verify Before You Act.</span>
          </h1>

          <p>
            AI-powered protection against digital scams,
            suspicious communication and online fraud.
          </p>

          <div className="hero-actions">
            <a href="#detect" className="primary-btn">
              Scan Something Suspicious <ArrowRight size={18} />
            </a>
            <a href="#how-it-works" className="secondary-btn">
              How It Works
            </a>
          </div>

          <div className="hero-trust">
            <LockKeyhole size={16} />
            Your safety starts with one simple check.
          </div>
        </div>

        <div className="hero-visual">
          <div className="shield-circle">
            <ShieldCheck size={120} strokeWidth={1.2} />
          </div>
          <div className="floating-card">
            <CheckCircle2 color="#D6AA49" />
            <span>Stay alert. Stay protected.</span>
          </div>
        </div>
      </section>

      <section className="quick-scan" id="detect">
        <div className="section-heading">
          <span className="eyebrow">QUICK SCAN</span>
          <h2>What would you like to check?</h2>
          <p>Select the type of suspicious content you received.</p>
        </div>

        <div className="pillar-grid">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <div className="pillar-card" key={pillar.title}>
                <div className="pillar-icon">
                  <Icon size={28} />
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
                <a href="#detect">
                  Explore <ArrowRight size={16} />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <span className="eyebrow">SIMPLE. SMART. SECURE.</span>
          <h2>How TrustGuard Works</h2>
          <p>Three simple steps towards safer digital interactions.</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <FileUp size={34} />
            <span>01</span>
            <h3>Submit</h3>
            <p>Upload or paste suspicious content.</p>
          </div>

          <div className="step-card">
            <Search size={34} />
            <span>02</span>
            <h3>Analyse</h3>
            <p>AI examines content and identifies warning signs.</p>
          </div>

          <div className="step-card">
            <ShieldCheck size={34} />
            <span>03</span>
            <h3>Protect</h3>
            <p>Understand risks and take appropriate action.</p>
          </div>
        </div>
      </section>

      <section className="verify-section" id="verify">
        <div>
          <span className="eyebrow">VERIFY BEFORE YOU TRUST</span>
          <h2>Not sure who you're dealing with?</h2>
          <p>Learn how to independently verify suspicious identities, organisations and claims.</p>
          <a href="#about" className="primary-btn">
            Learn More <ArrowRight size={18} />
          </a>
        </div>
        <ShieldCheck size={100} />
      </section>

      <section className="emergency-section" id="protect">
        <AlertTriangle size={38} />
        <div>
          <h2>Already been scammed?</h2>
          <p>Don't panic. Get guidance on protecting your accounts and reporting cybercrime.</p>
        </div>
        <a href="#emergency" className="emergency-btn">Get Help</a>
      </section>

      <section className="learn-section" id="learn">
        <div className="section-heading">
          <span className="eyebrow">STAY INFORMED</span>
          <h2>Know the Scams. Avoid the Traps.</h2>
          <p>Learn about common digital fraud techniques.</p>
        </div>

        <div className="learn-grid">
          {["Digital Arrest Scams", "Fake KYC Updates", "Voice Cloning Scams"].map((item) => (
            <div className="learn-card" key={item}>
              <ShieldCheck size={28} />
              <h3>{item}</h3>
              <p>Understand the warning signs and protect yourself.</p>
              <a href="#about">Learn More <ArrowRight size={15} /></a>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <h2>Technology with a Purpose.</h2>
        <p>
          TrustGuard aims to make digital safety accessible,
          understandable and actionable for everyone.
        </p>
      </section>
    </main>
  );
}

export default Home;
