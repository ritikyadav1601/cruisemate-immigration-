import { useState, useEffect } from "react";

/* ── Smooth-scroll helper ─────────────────────────────────────────────────── */
const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

/* ── Nav Link ─────────────────────────────────────────────────────────────── */
const NavLink = ({ label, target }) => (
  <button
    onClick={() => scrollTo(target)}
    className="text-sm font-semibold text-slate-200 hover:text-cyan-400 transition-colors duration-200 tracking-wide uppercase"
  >
    {label}
  </button>
);

/* ── Service Card ─────────────────────────────────────────────────────────── */
const ServiceCard = ({ icon, title, desc }) => (
  <div className="group bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-cyan-500 transition-all duration-300">
    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
    <p className="text-slate-300 text-sm leading-relaxed">{desc}</p>
  </div>
);

/* ── Job Card ─────────────────────────────────────────────────────────────── */
const JobCard = ({ icon, category, roles, accent }) => (
  <div className={`bg-slate-800 border-2 ${accent} rounded-2xl p-6 hover:scale-[1.02] transition-transform duration-300`}>
    <div className="text-4xl mb-3">{icon}</div>
    <h3 className="text-white font-bold text-xl mb-3">{category}</h3>
    <ul className="space-y-2 mb-5">
      {roles.map((r) => (
        <li key={r} className="text-slate-200 text-sm flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 flex-shrink-0" />
          {r}
        </li>
      ))}
    </ul>
    <button
      onClick={() => scrollTo("contact")}
      className="text-cyan-400 text-sm font-bold hover:text-cyan-300 transition-colors"
    >
      Apply for this role →
    </button>
  </div>
);

/* ── Step Card ────────────────────────────────────────────────────────────── */
const StepCard = ({ num, title, desc }) => (
  <div className="flex flex-col items-center text-center flex-1 px-2">
    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg mb-4 flex-shrink-0">
      {num}
    </div>
    <h4 className="text-white font-bold text-base mb-1">{title}</h4>
    <p className="text-slate-300 text-sm leading-relaxed max-w-[130px]">{desc}</p>
  </div>
);

/* ── Stat Box ─────────────────────────────────────────────────────────────── */
const StatBox = ({ icon, label, value }) => (
  <div className="flex items-center gap-4 p-4 bg-slate-700 rounded-2xl">
    <span className="text-3xl">{icon}</span>
    <div>
      <div className="text-slate-300 text-xs font-semibold uppercase tracking-wide">{label}</div>
      <div className="text-cyan-400 font-bold text-lg">{value}</div>
    </div>
  </div>
);

/* ── Contact Form ─────────────────────────────────────────────────────────── */
const ContactForm = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); setSubmitted(true); };

  const inputClass =
    "w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-cyan-500 transition-colors";
  const labelClass = "text-slate-300 text-xs font-semibold uppercase tracking-widest mb-1 block";

  if (submitted)
    return (
      <div className="text-center py-16">
        <div className="text-5xl mb-4">🎉</div>
        <h3 className="text-white text-2xl font-bold mb-2">Application Received!</h3>
        <p className="text-slate-300">Our team will contact you within 24 hours.</p>
      </div>
    );

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Full Name</label>
          <input required name="name" value={form.name} onChange={handle} placeholder="Your full name" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Phone</label>
          <input required name="phone" value={form.phone} onChange={handle} placeholder="+91 XXXXX XXXXX" className={inputClass} />
        </div>
      </div>
      <div>
        <label className={labelClass}>Email Address</label>
        <input required type="email" name="email" value={form.email} onChange={handle} placeholder="you@example.com" className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Message</label>
        <textarea
          required name="message" value={form.message} onChange={handle} rows={4}
          placeholder="Tell us about your experience and which roles interest you..."
          className={`${inputClass} resize-none`}
        />
      </div>
      <button
        type="submit"
        className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:opacity-90 transition-opacity shadow-lg text-sm tracking-widest uppercase"
      >
        Submit Application →
      </button>
    </form>
  );
};

/* ── Main App ─────────────────────────────────────────────────────────────── */
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home",     target: "home" },
    { label: "About",    target: "about" },
    { label: "Services", target: "services" },
    { label: "Jobs",     target: "jobs" },
    { label: "Process",  target: "process" },
    { label: "Contact",  target: "contact" },
  ];

  const services = [
    { icon: "⚓", title: "Cruise Job Placement",  desc: "Direct placement with leading cruise lines worldwide. We match your skills to the right shipboard role." },
    { icon: "🛂", title: "Visa Assistance",        desc: "Complete C1/D visa and STCW certification guidance — we handle all the paperwork so you don't have to." },
    { icon: "🎯", title: "Interview Preparation",  desc: "Mock interviews, grooming sessions, and role-specific coaching to help you stand out from the crowd." },
    { icon: "📋", title: "Documentation Support",  desc: "From CDC booklets to seafarer identity documents — our team ensures every document is in order." },
    { icon: "🎓", title: "Training Guidance",      desc: "Referrals to certified STCW training institutes and pre-joining orientation programs." },
    { icon: "🌐", title: "Onboarding Support",     desc: "We stay with you from offer letter to your first day onboard — zero uncertainty, full support." },
  ];

  const jobs = [
    { icon: "🍽️", category: "Hospitality Staff",   accent: "border-cyan-500",   roles: ["F&B Steward", "Chef de Partie", "Bartender", "Cabin Steward", "Housekeeping Staff", "Waiter / Waitress"] },
    { icon: "⚙️", category: "Technical Staff",      accent: "border-blue-500",   roles: ["Marine Engineer", "Electrician", "Plumber / Pipefitter", "HVAC Technician", "Deck Cadet", "IT Support Officer"] },
    { icon: "🎭", category: "Entertainment Crew",   accent: "border-indigo-400", roles: ["Cruise Director", "Dancer / Performer", "DJ / Sound Tech", "Fitness Instructor", "Youth Counselor", "Casino Dealer"] },
  ];

  const steps = [
    { num: "01", title: "Registration", desc: "Submit your profile and documents online" },
    { num: "02", title: "Screening",    desc: "Our team reviews your eligibility and experience" },
    { num: "03", title: "Interview",    desc: "Face cruise line recruiters with our full coaching" },
    { num: "04", title: "Visa & Docs",  desc: "We handle your C1/D visa and STCW certificates" },
    { num: "05", title: "Deployment",   desc: "Board your ship and begin your global career" },
  ];

  return (
    <div className="min-h-screen  bg-slate-900 text-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Syne:wght@700;800&display=swap');
        .font-display { font-family: 'Syne', sans-serif; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        .float { animation: float 5s ease-in-out infinite; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        .fade-up   { animation: fadeUp .7s ease both; }
        .fade-up-1 { animation: fadeUp .7s .15s ease both; opacity:0; }
        .fade-up-2 { animation: fadeUp .7s .30s ease both; opacity:0; }
      `}</style>

      {/* ══════════════════════════ NAVBAR ════════════════════════════════════ */}
      <header
        id="home"
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-slate-900 shadow-xl border-b border-slate-700" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-16">
          <button onClick={() => scrollTo("home")} className="flex items-center gap-2">
            <span className="text-2xl">⚓</span>
            <span className="font-display text-xl font-extrabold text-white">
              Cruise<span className="text-cyan-400">mate</span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((n) => <NavLink key={n.target} {...n} />)}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollTo("contact")}
              className="hidden sm:block px-5 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold rounded-full hover:opacity-90 transition-opacity shadow-lg uppercase tracking-wider"
            >
              Apply Now
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white p-1">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-slate-700 px-5 py-4 flex flex-col gap-4">
            {navLinks.map((n) => (
              <button
                key={n.target}
                onClick={() => { scrollTo(n.target); setMenuOpen(false); }}
                className="text-slate-100 hover:text-cyan-400 text-sm font-semibold uppercase tracking-wide text-left"
              >
                {n.label}
              </button>
            ))}
            <button
              onClick={() => { scrollTo("contact"); setMenuOpen(false); }}
              className="mt-1 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl text-sm text-center"
            >
              Apply Now
            </button>
          </div>
        )}
      </header>

      {/* ══════════════════════════ HERO ══════════════════════════════════════ */}
      <section className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center pt-16 overflow-hidden relative">
        <div className="absolute top-24 right-0 w-96 h-96 bg-cyan-500 opacity-10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-700 opacity-10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 md:px-8 w-full grid md:grid-cols-2 gap-12 items-center py-24">
          <div>
            <div className="inline-flex items-center gap-2 bg-cyan-900 border border-cyan-600 rounded-full px-4 py-1.5 text-cyan-300 text-xs font-bold uppercase tracking-widest mb-6 fade-up">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              Now Hiring — 2026 Season Open
            </div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-5 fade-up text-white">
              Start Your Career
              <br />
              <span className="text-cyan-400">on Cruise Ships</span>
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-lg fade-up-1">
              Cruisemate connects talented individuals with world-class cruise lines. From job placement and visa processing to onboarding — we handle it all so you can focus on your future at sea.
            </p>
            <div className="flex flex-wrap gap-4 fade-up-2">
              <button
                onClick={() => scrollTo("contact")}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:opacity-90 transition-opacity shadow-xl text-sm uppercase tracking-wider"
              >
                Apply Now →
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="px-8 py-4 border-2 border-slate-500 text-slate-200 font-semibold rounded-xl hover:border-cyan-500 hover:text-cyan-400 transition-all duration-300 text-sm uppercase tracking-wider"
              >
                Book Consultation
              </button>
            </div>

            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-slate-700">
              {[["1,200+", "Placed Candidates"], ["50+", "Cruise Line Partners"], ["98%", "Visa Success Rate"]].map(([num, label]) => (
                <div key={label}>
                  <div className="font-display text-2xl font-extrabold text-white">{num}</div>
                  <div className="text-slate-400 text-xs mt-0.5 uppercase tracking-wide">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Ship illustration */}
          <div className="hidden md:flex justify-center items-center float">
            <div className="relative w-80 h-80">
              <svg viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
                <ellipse cx="160" cy="265" rx="145" ry="20" fill="#0ea5e9" fillOpacity="0.3"/>
                <path d="M40 200 Q55 230 160 235 Q265 230 280 200 Z" fill="#1e3a8a"/>
                <rect x="60" y="145" width="200" height="60" rx="8" fill="#1e40af"/>
                <rect x="80" y="105" width="160" height="45" rx="6" fill="#2563eb"/>
                <rect x="110" y="72" width="100" height="38" rx="5" fill="#3b82f6"/>
                <rect x="145" y="45" width="30" height="32" rx="4" fill="#0ea5e9"/>
                <rect x="148" y="38" width="24" height="12" rx="3" fill="#0284c7"/>
                {[90,115,140,165,190,215].map(x => <circle key={x} cx={x} cy="168" r="6" fill="#bae6fd" fillOpacity="0.8"/>)}
                {[95,125,155,185,215].map(x => <circle key={x+"d"} cx={x} cy="128" r="5" fill="#bae6fd" fillOpacity="0.7"/>)}
                {[125,155,185].map(x => <circle key={x+"b"} cx={x} cy="91" r="5" fill="#bae6fd" fillOpacity="0.9"/>)}
                <ellipse cx="90" cy="155" rx="18" ry="8" fill="#f97316" fillOpacity="0.9"/>
                <ellipse cx="230" cy="155" rx="18" ry="8" fill="#f97316" fillOpacity="0.9"/>
                <path d="M15 255 Q50 245 85 255 Q120 265 155 255 Q190 245 225 255 Q260 265 305 255" stroke="#06b6d4" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                <path d="M25 272 Q65 260 105 272 Q145 284 185 272 Q225 260 295 272" stroke="#06b6d4" strokeWidth="2" fill="none" strokeLinecap="round" strokeOpacity="0.5"/>
                <line x1="160" y1="38" x2="160" y2="10" stroke="#94a3b8" strokeWidth="2"/>
                <line x1="150" y1="18" x2="170" y2="18" stroke="#94a3b8" strokeWidth="1.5"/>
              </svg>
              <div className="absolute -top-2 -right-4 bg-cyan-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">🌍 Worldwide</div>
              <div className="absolute bottom-4 -left-6 bg-slate-800 border border-blue-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">✅ Visa Guided</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════ ABOUT ══════════════════════════════════════ */}
      <section id="about" className="py-24 bg-slate-800">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">Who We Are</p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                Your Trusted Gateway<br />to a Life at Sea
              </h2>
              <p className="text-slate-300 leading-relaxed mb-5">
                Cruisemate Immigration Services was founded with one mission: to make cruise ship employment accessible, transparent, and reliable for every aspiring seafarer. We have built strong partnerships with major cruise lines including Royal Caribbean, MSC Cruises, Norwegian, and Carnival.
              </p>
              <p className="text-slate-300 leading-relaxed mb-8">
                We don't just find you a job — we walk beside you through every document, every interview, every visa appointment, and your first day onboard. Our 98% visa success rate and 1,200+ placed candidates speak for themselves.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: "🤝", label: "Trusted by 1,200+ candidates" },
                  { icon: "🌏", label: "Global cruise line network" },
                  { icon: "📄", label: "End-to-end visa support" },
                  { icon: "⭐", label: "4.9/5 candidate satisfaction" },
                ].map(({ icon, label }) => (
                  <div key={label} className="flex items-start gap-3 bg-slate-700 rounded-xl p-4 border border-slate-600">
                    <span className="text-xl">{icon}</span>
                    <span className="text-slate-200 text-sm font-medium">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-3xl p-6 space-y-4">
                <StatBox icon="🚢" label="Active Openings"      value="340+ Positions" />
                <StatBox icon="🌍" label="Destinations"         value="70+ Countries" />
                <StatBox icon="💰" label="Avg. Monthly Package" value="$1,500 – $4,000" />
                <StatBox icon="🎯" label="Placement Success"    value="94% Rate" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════ SERVICES ══════════════════════════════════ */}
      <section id="services" className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center mb-14">
            <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">What We Offer</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white mb-4">
              Complete Cruise Career Support
            </h2>
            <p className="text-slate-300 max-w-xl mx-auto text-base">
              Everything you need from zero to working aboard a world-class cruise ship.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => <ServiceCard key={s.title} {...s} />)}
          </div>
        </div>
      </section>

      {/* ══════════════════════════ JOBS ══════════════════════════════════════ */}
      <section id="jobs" className="py-24 bg-slate-800">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center mb-14">
            <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">Explore Opportunities</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white mb-4">
              Open Job Categories
            </h2>
            <p className="text-slate-300 max-w-xl mx-auto text-base">
              Whether you're in hospitality, engineering, or entertainment — there's a shipboard role made for you.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((j) => <JobCard key={j.category} {...j} />)}
          </div>
          <div className="text-center mt-10">
            <button
              onClick={() => scrollTo("contact")}
              className="px-8 py-3.5 border-2 border-cyan-500 text-cyan-400 font-bold rounded-xl hover:bg-cyan-500 hover:text-white transition-all duration-200 text-sm uppercase tracking-wider"
            >
              See All Openings & Apply
            </button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════ PROCESS ═══════════════════════════════════ */}
      <section id="process" className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center mb-16">
            <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">How It Works</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white mb-4">
              Your 5-Step Journey
            </h2>
            <p className="text-slate-300 max-w-lg mx-auto text-base">
              A transparent, structured process that takes you from application to your first cruise contract.
            </p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-7 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 opacity-40" />
            <div className="flex flex-col md:flex-row items-start gap-10 md:gap-0 justify-between relative z-10">
              {steps.map((s) => <StepCard key={s.num} {...s} />)}
            </div>
          </div>

          {/* CTA Banner */}
          <div className="mt-16 rounded-3xl bg-gradient-to-r from-cyan-600 to-blue-700 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-extrabold text-white mb-1">
                Ready to begin your journey?
              </h3>
              <p className="text-blue-100 text-sm">
                Join over 1,200 seafarers who launched their careers with Cruisemate.
              </p>
            </div>
            <button
              onClick={() => scrollTo("contact")}
              className="flex-shrink-0 px-8 py-4 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 transition-colors text-sm uppercase tracking-wider shadow-lg"
            >
              Start Your Application →
            </button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════ CONTACT ═══════════════════════════════════ */}
      <section id="contact" className="py-24 bg-slate-800">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">Get In Touch</p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
                Let's Get You<br />Onboard
              </h2>
              <p className="text-slate-300 leading-relaxed mb-8">
                Fill out the form and our placement advisors will reach out within 24 hours with a personalised career roadmap.
              </p>
              <div className="space-y-5">
                {[
                  { icon: "📍", label: "Office", val: "RD City Centre, Railway Road, Hisar, Haryana" },
                  { icon: "📞", label: "Phone",  val: "+91 9729960754" },
                  { icon: "📧", label: "Email",  val: "bhavyajakhar21@gmail.com" },
                  { icon: "🕐", label: "Hours",  val: "Mon–Sat, 9am – 7pm IST" },
                ].map(({ icon, label, val }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-700 border border-slate-600 flex items-center justify-center text-lg flex-shrink-0">
                      {icon}
                    </div>
                    <div>
                      <div className="text-slate-400 text-xs uppercase tracking-widest font-semibold">{label}</div>
                      <div className="text-white text-sm font-semibold mt-0.5">{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-700 rounded-3xl p-8">
              <h3 className="font-display text-xl font-bold text-white mb-6">Send Us a Message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════ FOOTER ════════════════════════════════════ */}
      <footer className="bg-slate-900 border-t border-slate-700 py-10">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">⚓</span>
            <span className="font-display text-lg font-extrabold text-white">
              Cruise<span className="text-cyan-400">mate</span>
            </span>
          </div>
          <p className="text-slate-400 text-sm text-center">
            © {new Date().getFullYear()} Cruisemate Immigration Services. All rights reserved.
          </p>
        
        </div>
      </footer>
    </div>
  );
}