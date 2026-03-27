import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Instagram, Linkedin, Mail } from 'lucide-react';

/* =========================================================================
   1. ORNAMENTAL SVG COMPONENTS
========================================================================= */

const CrownAccent = ({ className = "" }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M2.5 17L4.5 9L9.5 13L12 4L14.5 13L19.5 9L21.5 17H2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    <circle cx="12" cy="2" r="1.5" fill="currentColor"/>
    <circle cx="2.5" cy="7" r="1" fill="currentColor"/>
    <circle cx="21.5" cy="7" r="1" fill="currentColor"/>
  </svg>
);

const ImperialDivider = ({ width = "100%", opacity = 1, className = "" }) => (
  <motion.div 
    initial={{ scaleX: 0, opacity: 0 }}
    whileInView={{ scaleX: 1, opacity }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
    style={{ width, display: 'flex', alignItems: 'center', margin: '0 auto', transformOrigin: 'center' }} 
    className={className}
  >
    <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--burnished-gold)' }}></div>
    <div style={{ margin: '0 16px', color: 'var(--burnished-gold)' }}>
      {/* Abstract Laurel Center */}
      <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
        <path d="M12 0C7 0 2 6 2 6C2 6 7 12 12 12C17 12 22 6 22 6C22 6 17 0 12 0Z" stroke="currentColor" strokeWidth="1"/>
        <path d="M12 2C8.5 2 5 6 5 6C5 6 8.5 10 12 10C15.5 10 19 6 19 6C19 6 15.5 2 12 2Z" fill="currentColor" fillOpacity="0.5"/>
      </svg>
    </div>
    <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--burnished-gold)' }}></div>
  </motion.div>
);

const FiligreeCorner = ({ position = "top-left" }) => {
  const styles = { position: 'absolute', width: '80px', height: '80px', zIndex: 0, opacity: 0.3, color: 'var(--burnished-gold)' };
  if (position === "top-left") { styles.top = 0; styles.left = 0; }
  else if (position === "bottom-right") { styles.bottom = 0; styles.right = 0; styles.transform = 'rotate(180deg)'; }
  else if (position === "top-right") { styles.top = 0; styles.right = 0; styles.transform = 'rotate(90deg)'; }
  
  return (
    <svg style={styles} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 0 L40 0 C70 0 100 30 100 60 L100 100" stroke="currentColor" strokeWidth="1"/>
      <path d="M0 20 L20 20 C45 20 60 35 60 60 L60 100" stroke="currentColor" strokeWidth="0.5"/>
      <path d="M0 40 C20 40 30 50 30 80 L30 100" stroke="currentColor" strokeWidth="0.3"/>
    </svg>
  );
};

/* Pure SVG Wireframe Globe (Rotating via CSS Keyframes inside style block) */
const GlobeWireframe = () => (
  <>
    <style>{`
      @keyframes spinGlobe {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .globe-container {
        animation: spinGlobe 120s linear infinite;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    `}</style>
    <div className="globe-container">
      <svg viewBox="0 0 200 200" width="800" height="800" style={{ opacity: 0.05, stroke: 'var(--white)', fill: 'none', strokeWidth: '0.2' }}>
        <circle cx="100" cy="100" r="90" />
        <ellipse cx="100" cy="100" rx="90" ry="40" />
        <ellipse cx="100" cy="100" rx="40" ry="90" />
        <line x1="10" y1="100" x2="190" y2="100" />
        <line x1="100" y1="10" x2="100" y2="190" />
      </svg>
    </div>
  </>
);

/* =========================================================================
   2. UTILITY COMPONENTS
========================================================================= */

const CountdownClock = ({ targetDateString }) => {
  const [timeLeft, setTimeLeft] = useState({ d: '00', h: '00', m: '00', s: '00' });

  useEffect(() => {
    const target = new Date(targetDateString).getTime();
    
    const tick = () => {
      const now = new Date().getTime();
      const diff = target - now;
      if (diff <= 0) return;
      
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({
        d: d.toString().padStart(2, '0'),
        h: h.toString().padStart(2, '0'),
        m: m.toString().padStart(2, '0'),
        s: s.toString().padStart(2, '0')
      });
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [targetDateString]);

  const Item = ({ val, label }) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div className="text-display text-gold" style={{ fontSize: '3rem', lineHeight: 1 }}>{val}</div>
      <div className="text-label" style={{ opacity: 0.7, marginTop: '8px' }}>{label}</div>
    </div>
  );

  return (
    <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginTop: '3rem' }}>
      <Item val={timeLeft.d} label="Days" />
      <div className="text-display text-gold" style={{ fontSize: '3rem', opacity: 0.5 }}>:</div>
      <Item val={timeLeft.h} label="Hours" />
      <div className="text-display text-gold" style={{ fontSize: '3rem', opacity: 0.5 }}>:</div>
      <Item val={timeLeft.m} label="Mins" />
    </div>
  );
};

/* Floating Particles for Hero */
const HeroParticles = () => {
  const particles = Array.from({ length: 25 }).map((_, i) => ({
    id: i,
    size: Math.random() * 2 + 2,
    left: Math.random() * 100,
    delay: Math.random() * 12,
    duration: Math.random() * 10 + 15
  }));

  return (
    <>
      <style>{`
        @keyframes driftUp {
          from { transform: translateY(110vh) translateX(0px); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          to { transform: translateY(-10vh) translateX(${Math.random() > 0.5 ? '20px' : '-20px'}); opacity: 0; }
        }
      `}</style>
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
        {particles.map(p => (
          <div key={p.id} style={{
            position: 'absolute',
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: 'var(--burnished-gold)',
            borderRadius: '50%',
            opacity: 0,
            animation: `driftUp ${p.duration}s linear ${p.delay}s infinite`
          }} />
        ))}
      </div>
    </>
  );
};


/* =========================================================================
   3. MAIN ARCHITECTURE
========================================================================= */

function App() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 200]);

  // Shared Animation Configs
  const cubicEase = [0.25, 0.46, 0.45, 0.94];
  const sectionProps = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-20%" },
    transition: { duration: 0.7, ease: cubicEase }
  };
  const staggerProps = {
    initial: "hidden",
    whileInView: "show",
    viewport: { once: true, margin: "-20%" },
    variants: {
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: { staggerChildren: 0.12, delayChildren: 0.2 }
      }
    }
  };
  const childItem = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: cubicEase } }
  };

  return (
    <>
      {/* =========================================
          NAVIGATION
      ========================================= */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: '72px',
        background: 'rgba(8, 8, 58, 0.92)', backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(201, 168, 76, 0.2)',
        zIndex: 9000, display: 'flex', alignItems: 'center', padding: '0 24px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
          <img src="/tidc-logo.jpeg" alt="TIDC Logo" style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid var(--burnished-gold)' }} />
          <span className="text-display" style={{ fontSize: '1rem', letterSpacing: '0.15em' }}>TIDC MUN 2026</span>
        </div>
        
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          {['About', 'Committees', 'Secretariat'].map(link => (
             <a key={link} href={`#${link.toLowerCase()}`} className="text-label" style={{ color: 'var(--white)', textDecoration: 'none', transition: 'color 0.2s', position: 'relative' }}>
               {link}
             </a>
          ))}
          <a href="#register" className="btn-outline-gold" style={{ padding: '0.4rem 1.2rem', fontSize: '0.7rem' }}>Register Now</a>
        </div>
      </nav>

      <main>
        {/* =========================================
            S1: HERO ("Enter the Chamber")
        ========================================= */}
        <section style={{ height: '100vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }} className="bg-imperial">
          
          {/* Background Elements */}
          <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
             <GlobeWireframe />
          </div>
          <div style={{
            position: 'absolute', inset: 0, zIndex: 1,
            background: 'radial-gradient(circle at center, transparent 0%, var(--imperial-navy) 80%)'
          }}></div>
          <HeroParticles />

          <motion.div style={{ y: heroY, zIndex: 10, textAlign: 'center', padding: '0 24px', width: '100%', maxWidth: '1000px' }}>
            
            <motion.div 
              initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}
              style={{ display: 'inline-block', marginBottom: '24px' }}
            >
              <img src="/tidc-logo.jpeg" alt="TIDC Circular Seal" style={{ width: '120px', height: '120px', borderRadius: '50%', border: '2px solid var(--burnished-gold)' }} />
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>
              <h2 className="text-section text-gold" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', marginBottom: '16px' }}>
                To Govern with Wisdom, To Negotiate with Honor
              </h2>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}>
              <h1 className="text-display" style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)', lineHeight: 1.1, marginBottom: '24px' }}>
                THE IMPERIAL DIPLOMATIC COUNCIL
              </h1>
              <div className="text-label text-gold" style={{ fontSize: '1.2rem', marginBottom: '48px' }}>MUN 2026</div>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.5 }} style={{ display: 'flex', gap: '24px', justifyContent: 'center', alignItems: 'center' }}>
               <button className="btn-solid-gold pulse-idle">Apply as Delegate</button>
               <a href="#about" className="text-label" style={{ color: 'var(--white)', borderBottom: '1px solid var(--burnished-gold)', paddingBottom: '4px', textDecoration: 'none' }}>Learn More</a>
            </motion.div>

          </motion.div>

          {/* Scroll Indicator */}
          <div style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ height: '40px', width: '1px', background: 'var(--burnished-gold)', opacity: 0.6 }}></div>
            <div style={{ width: '6px', height: '6px', background: 'var(--burnished-gold)', transform: 'rotate(45deg)', marginTop: '4px' }}></div>
          </div>
        </section>

        {/* =========================================
            S2: ABOUT ("The Council Speaks")
        ========================================= */}
        <section id="about" className="bg-royal section-padding" style={{ position: 'relative' }}>
          <FiligreeCorner position="top-left" />
          <FiligreeCorner position="bottom-right" />
          
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '64px', alignItems: 'center' }}>
             
             {/* Left Column (SVG Frame Drawing) */}
             <motion.div {...sectionProps} style={{ position: 'relative', padding: '40px', border: '1px solid rgba(201, 168, 76, 0.3)', display: 'flex', justifyContent: 'center' }}>
                {/* Simulated drawing frame effect */}
                <motion.div 
                  initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }}
                  style={{ position: 'absolute', inset: -8, border: '2px dashed var(--burnished-gold)', opacity: 0.3 }}
                />
                <img src="/tidc-logo.jpeg" alt="TIDC Seal" style={{ width: '100%', maxWidth: '300px', borderRadius: '50%' }} />
             </motion.div>

             {/* Right Column (Text) */}
             <motion.div {...staggerProps}>
                <motion.div variants={childItem} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <CrownAccent className="text-gold" />
                  <span className="text-label text-gold">About TIDC</span>
                </motion.div>
                
                <motion.h2 variants={childItem} className="text-section" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '24px' }}>
                  Where Dialogue Shapes Destiny
                </motion.h2>
                
                <motion.p variants={childItem} className="text-body" style={{ fontSize: '1.1rem', marginBottom: '40px' }}>
                  The Imperial Diplomatic Council discards bloated, generic simulations. 
                  We enforce a standard of absolute precision, providing a meticulously structured platform 
                  for the sharpest minds to engage in geopolitical strategy. Every detail is calculated. Every word carries weight.
                </motion.p>
                
                <motion.div variants={childItem} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                   <div style={{ borderTop: '1px solid var(--burnished-gold)', paddingTop: '16px' }}>
                     <div className="text-display text-white" style={{ fontSize: '2rem' }}>200+</div>
                     <div className="text-label" style={{ opacity: 0.7 }}>Delegates</div>
                   </div>
                   <div style={{ borderTop: '1px solid var(--burnished-gold)', paddingTop: '16px' }}>
                     <div className="text-display text-white" style={{ fontSize: '2rem' }}>6</div>
                     <div className="text-label" style={{ opacity: 0.7 }}>Committees</div>
                   </div>
                </motion.div>
             </motion.div>

          </div>
        </section>

        {/* =========================================
            S3: COMMITTEES ("Choose Your Chamber")
        ========================================= */}
        <section id="committees" className="bg-imperial section-padding">
           <div className="container">
              <motion.div {...sectionProps} style={{ textAlign: 'center', marginBottom: '64px' }}>
                 <CrownAccent className="text-gold" style={{ margin: '0 auto 16px' }} />
                 <div className="text-label text-gold" style={{ marginBottom: '8px' }}>Committees 2026</div>
                 <h2 className="text-section" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', marginBottom: '32px' }}>The Chambers Await</h2>
                 <ImperialDivider width="60%" opacity={0.5} />
              </motion.div>

              <motion.div {...staggerProps} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
                
                {[
                  { title: 'UNHRC', desc: 'Investigating ethnic cleansing & forging humanitarian ceasefires.' },
                  { title: 'UNCSW', desc: 'Eradicating systemic injustice & protecting rights in conflict zones.' },
                  { title: 'AIPPM', desc: 'Deliberating on electoral integrity & the foundational sanctity of the ballot.' }
                ].map((com, i) => (
                  <motion.div key={i} variants={childItem} className="card-hover-shimmer bg-royal" style={{ padding: '40px', border: '1px solid rgba(201, 168, 76, 0.4)', borderRadius: '4px', display: 'flex', flexDirection: 'column', height: '100%' }}>
                     <div className="text-display text-gold" style={{ fontSize: '2.5rem', marginBottom: '8px' }}>{com.title}</div>
                     <div className="text-label text-white" style={{ marginBottom: '24px' }}>Review Mandate</div>
                     <p className="text-body" style={{ flex: 1, marginBottom: '32px' }}>{com.desc}</p>
                     
                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--burnished-gold)', cursor: 'pointer', marginTop: 'auto' }}>
                       <span className="text-label">View Details</span>
                       <ArrowRight size={16} />
                     </div>
                  </motion.div>
                ))}

              </motion.div>
           </div>
        </section>

        {/* =========================================
            S4: SECRETARIAT ("The Council's Architects")
        ========================================= */}
        <section id="secretariat" className="bg-midnight section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
           {/* Faint Seal Watermark */}
           <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.03, pointerEvents: 'none' }}>
             <img src="/tidc-logo.jpeg" alt="Watermark" style={{ width: '800px', height: '800px', filter: 'grayscale(100%)' }} />
           </div>

           <div className="container">
              <motion.div {...sectionProps} style={{ textAlign: 'center', marginBottom: '64px' }}>
                 <h2 className="text-section" style={{ fontSize: '3rem' }}>The Architects</h2>
                 <ImperialDivider width="40%" opacity={0.3} className="mt-4" />
              </motion.div>

              {/* CSS Grid Masonry */}
              <motion.div {...staggerProps} style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                gap: '40px', 
                alignItems: 'center' 
              }}>
                
                {[
                  { role: "Director-General", name: "Aryan" },
                  { role: "Secretary-General", name: "Janvi Sharma", spanRow: true },
                  { role: "Deputy Sec-Gen", name: "Rohan" }
                ].map((p, i) => (
                  <motion.div key={i} variants={childItem} style={{ 
                    textAlign: 'center', 
                    gridRow: p.spanRow ? 'span 2' : 'auto',
                    transform: p.spanRow ? 'scale(1.1)' : 'scale(1)',
                    position: 'relative'
                  }}>
                     {/* Gold Circular Portrait */}
                     <div style={{ 
                        width: '200px', height: '200px', margin: '0 auto 24px', 
                        borderRadius: '50%', border: '2px solid var(--burnished-gold)',
                        background: 'rgba(255,255,255,0.05)', overflow: 'hidden',
                        position: 'relative'
                     }} className="card-hover-shimmer">
                       {/* Placeholder Portrait with 15% warm filter */}
                       <div style={{ width: '100%', height: '100%', background: '#111', filter: 'sepia(0.3) saturate(1.2)' }} />
                     </div>
                     
                     <div className="text-display" style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{p.name}</div>
                     <div className="text-section text-gold" style={{ fontSize: '1.2rem', marginBottom: '16px' }}>{p.role}</div>
                     <div style={{ width: '40px', height: '1px', background: 'var(--burnished-gold)', margin: '0 auto' }}></div>
                  </motion.div>
                ))}

              </motion.div>
           </div>
        </section>

        {/* =========================================
            S5: TIMELINE ("Mark Your Calendar")
        ========================================= */}
        <section className="bg-imperial section-padding">
           <div className="container">
              <motion.div {...sectionProps} style={{ textAlign: 'center', marginBottom: '80px' }}>
                 <div className="text-label text-gold" style={{ marginBottom: '8px' }}>Agenda</div>
                 <h2 className="text-section" style={{ fontSize: '3rem' }}>Mark Your Calendar</h2>
              </motion.div>

              {/* Horizontal Scroll / Timeline */}
              <div style={{ position: 'relative', padding: '40px 0', overflowX: 'auto', display: 'flex', gap: '80px' }}>
                 {/* The Gold Line */}
                 <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'var(--burnished-gold)', zIndex: 0 }}></div>
                 
                 {[
                   { date: "MAR 01", title: "Applications Open" },
                   { date: "MAR 15", title: "Early Bird Deadline" },
                   { date: "APR 05", title: "Study Guides Released" },
                   { date: "APR 18", title: "Conference Day 1" }
                 ].map((node, i) => (
                   <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} style={{ position: 'relative', zIndex: 1, minWidth: '200px', textAlign: 'center' }}>
                      <div className="text-section text-gold" style={{ marginBottom: '32px', fontSize: '1.2rem' }}>{node.date}</div>
                      
                      {/* Pulse Ring Marker */}
                      <div style={{ width: '16px', height: '16px', background: 'var(--burnished-gold)', transform: 'rotate(45deg)', margin: '0 auto 32px', position: 'relative' }}>
                         <div style={{ position: 'absolute', inset: -8, border: '1px solid var(--burnished-gold)', transform: 'rotate(0deg)', opacity: 0.5, animation: 'pulseGlow 2s infinite' }}></div>
                      </div>

                      <div className="text-label text-white" style={{ fontSize: '0.9rem' }}>{node.title}</div>
                   </motion.div>
                 ))}
              </div>
           </div>
        </section>

        {/* =========================================
            S6: REGISTRATION ("Step Into the Chamber")
        ========================================= */}
        <section id="register" style={{ position: 'relative', padding: '160px 0', overflow: 'hidden' }}>
           {/* Blurred Image Overlay */}
           <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
             <img src="https://images.unsplash.com/photo-1577744316719-74d6c4217af8?auto=format&fit=crop&w=1920&q=80" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(8px)' }} alt="Assembly" />
             <div style={{ position: 'absolute', inset: 0, background: 'var(--midnight-navy)', opacity: 0.85 }}></div>
           </div>

           <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
              <CrownAccent className="text-gold" style={{ margin: '0 auto 24px' }} />
              <h2 className="text-section text-white" style={{ fontSize: 'clamp(3rem, 6vw, 4rem)', marginBottom: '24px' }}>
                Your Seat at the Table Awaits
              </h2>
              <p className="text-body" style={{ maxWidth: '600px', margin: '0 auto 48px', fontSize: '1.1rem' }}>
                The world's most pressing challenges demand its finest minds. 
                The Imperial Diplomatic Council invites you to step forward.
              </p>

              <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn-solid-gold">Apply as Delegate</button>
                <button className="btn-outline-gold">Join Secretariat</button>
              </div>

              {/* Dynamic Countdown. Set target via prop. */}
              <CountdownClock targetDateString="2026-04-18T09:00:00" />
           </div>
        </section>

        {/* =========================================
            S7: FOOTER
        ========================================= */}
        <footer className="bg-midnight" style={{ borderTop: '1px solid rgba(201, 168, 76, 0.2)', position: 'relative', overflow: 'hidden' }}>
           {/* Faint grid motif */}
           <div style={{ position: 'absolute', inset: 0, opacity: 0.03, backgroundImage: 'linear-gradient(var(--white) 1px, transparent 1px), linear-gradient(90deg, var(--white) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

           <div className="container" style={{ position: 'relative', zIndex: 1, padding: '80px 24px 40px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '64px', marginBottom: '80px' }}>
                 
                 <div>
                   <img src="/tidc-logo.jpeg" alt="TIDC Logo" style={{ width: '64px', height: '64px', borderRadius: '50%', border: '1px solid var(--burnished-gold)', marginBottom: '24px' }} />
                   <p className="text-section" style={{ fontSize: '1.2rem', color: 'var(--pale-gold)' }}>To Govern with Wisdom,<br/>To Negotiate with Honor.</p>
                 </div>

                 <div>
                   <div className="text-label text-gold" style={{ marginBottom: '24px' }}>Quick Links</div>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                     <a href="#about" className="text-body" style={{ textDecoration: 'none', transition: 'color 0.2s' }}>About Us</a>
                     <a href="#committees" className="text-body" style={{ textDecoration: 'none', transition: 'color 0.2s' }}>Committees</a>
                     <a href="#register" className="text-body" style={{ textDecoration: 'none', transition: 'color 0.2s' }}>Registration</a>
                   </div>
                 </div>

                 <div>
                   <div className="text-label text-gold" style={{ marginBottom: '24px' }}>Connect</div>
                   <div style={{ display: 'flex', gap: '24px' }}>
                      <Instagram color="var(--burnished-gold)" size={24} style={{ cursor: 'pointer' }} />
                      <Linkedin color="var(--burnished-gold)" size={24} style={{ cursor: 'pointer' }} />
                      <Mail color="var(--burnished-gold)" size={24} style={{ cursor: 'pointer' }} />
                   </div>
                 </div>
              </div>

              <div style={{ textAlign: 'center', borderTop: '1px solid rgba(201, 168, 76, 0.2)', paddingTop: '40px' }}>
                <CrownAccent className="text-gold" style={{ width: '16px', height: '16px', margin: '0 auto 16px', opacity: 0.5 }} />
                <div className="text-body" style={{ fontSize: '0.8rem', opacity: 0.5 }}>
                  © {new Date().getFullYear()} The Imperial Diplomatic Council. Imperial Precision.
                </div>
              </div>
           </div>
        </footer>

      </main>
    </>
  );
}

export default App;
