import React from 'react';
import { Sparkles, Handshake, Users, Compass } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

function AboutUs() {
  const theme = {
    gradientBg: 'linear-gradient(135deg, #eef2ff 0%, #e0f2fe 100%)',
    darkText: '#0f172a',
    lightText: '#475569',
    accent: '#006eff',
    softShadow: '0 8px 30px rgba(0,0,0,0.05)',
    cardShadow: '0 6px 20px rgba(0,0,0,0.07)',
    borderRadius: '16px',
  };

  const container = {
    fontFamily: "'Poppins', sans-serif",
    background: theme.gradientBg,
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    overflowX: 'hidden',
  };

  const section = {
    maxWidth: '1200px',
    width: '100%',
    margin: '80px auto',
    padding: '0 24px',
  };

  const heading = {
    fontSize: 'clamp(2rem, 4vw, 3rem)',
    fontWeight: 700,
    color: theme.darkText,
    textAlign: 'center',
    marginBottom: '20px',
  };

  const subheading = {
    fontSize: '1.2rem',
    color: theme.lightText,
    textAlign: 'center',
    maxWidth: '850px',
    margin: '0 auto 60px auto',
    lineHeight: 1.6,
  };

  const hero = {
    width: '100%',
    textAlign: 'center',
    background: 'linear-gradient(135deg, #fff 0%, #f9fafb 100%)',
    padding: '100px 20px 120px',
    boxShadow: theme.softShadow,
    position: 'relative',
  };

  const heroBgImg = {
    backgroundImage:
      "url('http://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1500&q=80')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'absolute',
    inset: 0,
    opacity: 0.25,
    zIndex: 0,
  };

  const heroContent = { position: 'relative', zIndex: 2 };

  const heroTitle = {
    fontSize: 'clamp(2.5rem, 6vw, 4rem)',
    fontWeight: 800,
    color: theme.darkText,
    letterSpacing: '-0.5px',
  };

  const heroAccent = { color: theme.accent };

  const heroDesc = {
    fontSize: '1.2rem',
    color: theme.lightText,
    maxWidth: '900px',
    margin: '20px auto 0',
    lineHeight: 1.7,
  };

  const mission = {
    ...section,
    backgroundImage:
      "url('http://images.unsplash.com/photo-1585386959984-a41552231693?auto=format&fit=crop&w=1500&q=80')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    color: 'white',
    borderRadius: theme.borderRadius,
    padding: '80px 40px',
    boxShadow: theme.cardShadow,
    textAlign: 'center',
    position: 'relative',
  };

  const missionOverlay = {
    position: 'absolute',
    inset: 0,
    background: 'rgba(7, 0, 36, 0.7)',
    borderRadius: theme.borderRadius,
    zIndex: 0,
  };

  const missionContent = { position: 'relative', zIndex: 1 };

  const missionTitle = {
    fontSize: '2rem',
    fontWeight: 700,
    color: '#facc15',
    marginBottom: '20px',
  };

  const missionText = {
    fontSize: '1.1rem',
    lineHeight: 1.7,
    color: '#f1f5f9',
    maxWidth: '800px',
    margin: '0 auto',
  };

  const valuesGrid = {
    ...section,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '32px',
    textAlign: 'center',
  };

  const valueCard = {
    background: 'white',
    borderRadius: theme.borderRadius,
    padding: '40px 30px',
    boxShadow: theme.cardShadow,
    transition: 'all 0.3s ease',
    border: '1px solid #f1f5f9',
  };

  const valueCardHover = {
    transform: 'translateY(-6px)',
    boxShadow: '0 12px 30px rgba(0,0,0,0.1)',
  };

  const valueImg = {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
    borderRadius: '12px',
    marginBottom: '20px',
  };

  const valueTitle = {
    fontSize: '1.1rem',
    fontWeight: 700,
    color: theme.darkText,
    marginBottom: '12px',
  };

  const valueDesc = {
    color: theme.lightText,
    fontSize: '0.95rem',
    lineHeight: 1.6,
  };

  const story = {
    ...section,
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '60px',
  };

  const storyText = {
    flex: '1 1 400px',
    color: theme.lightText,
    lineHeight: 1.7,
    fontSize: '1rem',
  };

  const storyImgWrapper = {
    flex: '1 1 400px',
    borderRadius: theme.borderRadius,
    overflow: 'hidden',
    boxShadow: theme.cardShadow,
  };

  const storyImg = {
    width: '100%',
    height: 'auto',
    display: 'block',
    objectFit: 'cover',
  };

  const ctaBtn = {
    display: 'inline-block',
    background: 'linear-gradient(135deg, #a855f7, #6366f1)',
    color: 'white',
    padding: '12px 32px',
    borderRadius: '50px',
    fontWeight: 600,
    marginTop: '20px',
    textDecoration: 'none',
    boxShadow: '0 6px 18px rgba(99,102,241,0.4)',
    transition: 'transform 0.3s',
  };

  const team = {
    ...section,
    textAlign: 'center',
  };

  const teamGrid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '35px',
    marginTop: '50px',
  };

  const teamCard = {
    background: 'white',
    borderRadius: theme.borderRadius,
    padding: '25px',
    boxShadow: theme.cardShadow,
    transition: 'transform 0.3s',
  };

  const teamImg = {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '4px solid #6366f1',
    boxShadow: '0 0 0 4px rgba(99,102,241,0.2)',
    marginBottom: '15px',
  };

  return (
    <>
      <Header />
      <div style={container}>
        {/* Local animation keyframes (scoped to this component) */}
        <style>{`
          @keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes zoomIn { from { opacity: 0; transform: scale(.96); } to { opacity: 1; transform: scale(1); } }
          @keyframes floatY { 0% { transform: translateY(0) } 50% { transform: translateY(-6px) } 100% { transform: translateY(0) } }
          @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
          @keyframes tiltIn { from { opacity: 0; transform: rotateX(6deg) translateY(12px) } to { opacity: 1; transform: rotateX(0) translateY(0) } }
        `}</style>

        {/* HERO SECTION */}
        <section style={hero}>
          <div style={heroBgImg}></div>
          <div style={{ ...heroContent, animation: 'fadeUp .7s ease-out both' }}>
            <h1 style={{ ...heroTitle, animation: 'fadeUp .7s ease-out both', animationDelay: '.05s' }}>
              The <span style={heroAccent}>Hype</span> Behind the Thread
            </h1>
            <p style={{ ...heroDesc, animation: 'fadeUp .7s ease-out both', animationDelay: '.15s' }}>
              <strong>Hype Thread</strong> isn’t just fashion — it’s a culture of
              creativity, confidence, and conscious design. We connect you with
              apparel that’s bold, sustainable, and unapologetically you.
            </p>
          </div>
        </section>

        {/* MISSION */}
        <section style={mission}>
          <div style={missionOverlay}></div>
          <div style={{ ...missionContent, animation: 'fadeUp .7s ease-out both' }}>
            <h2 style={{ ...missionTitle, animation: 'fadeUp .7s ease-out both', animationDelay: '.05s' }}>Our Mission</h2>
            <p style={{ ...missionText, animation: 'fadeUp .7s ease-out both', animationDelay: '.15s' }}>
              To redefine streetwear by blending{' '}
              <strong>innovation, comfort</strong> and{' '}
              <strong>authentic expression</strong>. We’re creating a global
              movement where fashion meets purpose — ethically, boldly, and
              beautifully.
            </p>
          </div>
        </section>

        {/* CORE VALUES */}
        <section style={valuesGrid}>
          <h2 style={{ ...heading, gridColumn: '1 / -1', marginBottom: '40px' }}>
            Our Core Values
          </h2>

          {[
            {
              img: 'http://placehold.co/800x500/EEF2FF/0F172A?text=Innovation+%26+Design',
              icon: <Sparkles size={48} color="#6366f1" />,
              title: 'Innovation & Design',
              desc: 'Pioneering future-ready designs that merge style and substance.',
            },
            {
              img: 'http://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
              icon: <Handshake size={48} color="#16a34a" />,
              title: 'Integrity & Quality',
              desc: 'Committed to honesty, precision, and transparency in every thread.',
            },
            {
              img: 'http://placehold.co/800x500/E0FFE5/0F172A?text=Sustainability',
              icon: <Compass size={48} color="#f59e0b" />,
              title: 'Sustainability',
              desc: 'Ethical sourcing and eco-smart manufacturing from day one.',
            },
            {
              img: 'http://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
              icon: <Users size={48} color="#06b6d4" />,
              title: 'Community Focus',
              desc: 'Celebrating individuality and diversity in our global fashion family.',
            },
          ].map((value, idx) => (
            <div
              key={idx}
              style={{ ...valueCard, animation: 'fadeUp .6s ease-out both', animationDelay: `${0.06 * idx + 0.05}s` }}
              onMouseEnter={(e) =>
                Object.assign(e.currentTarget.style, valueCardHover)
              }
              onMouseLeave={(e) =>
                Object.assign(e.currentTarget.style, valueCard)
              }
            >
              <img src={value.img} alt={value.title} style={valueImg} loading="lazy" />
              {value.icon}
              <h4 style={valueTitle}>{value.title}</h4>
              <p style={valueDesc}>{value.desc}</p>
            </div>
          ))}
        </section>

        {/* STORY */}
        <section style={story}>
          <div style={{ ...storyText, animation: 'fadeUp .7s ease-out both' }}>
            <h2 style={heading}>Our Story</h2>
            <p>
              Founded in <strong>2018</strong>, Hype Thread started as a garage
              dream by <strong>Alex Chen</strong> — fusing high-quality materials
              with street creativity. What began as a few custom tees is now a
              global fashion family.
            </p>
            <p>
              We’ve grown, but our spirit stays the same: blending craftsmanship,
              culture, and conscience. Every design tells a story — yours.
            </p>
            <a href="/customizer" style={ctaBtn}>
              Design Your Own Thread
            </a>
          </div>
          <div style={{ ...storyImgWrapper, animation: 'zoomIn .7s ease-out both', animationDelay: '.1s' }}>
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=720"
              alt="Our Journey"
              style={storyImg}
            />
          </div>
        </section>


        {/* STATS STRIP */}
        <section style={{ ...section, marginTop: 0 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px,1fr))', gap: 16 }}>
            {[
              { n: '50K+', l: 'Happy Customers' },
              { n: '120+', l: 'Global Suppliers' },
              { n: '1M+', l: 'Items Shipped' },
              { n: '98%', l: 'Satisfaction' },
            ].map((s, i) => (
              <div key={i} style={{ background: 'white', borderRadius: 16, padding: 24, textAlign: 'center', boxShadow: theme.cardShadow, animation: 'fadeUp .6s ease-out both', animationDelay: `${i * 0.06}s` }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: theme.darkText }}>{s.n}</div>
                <div style={{ color: theme.lightText }}>{s.l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* TIMELINE */}
        <section style={{ ...section, marginTop: 0 }}>
          <h2 style={heading}>Our Journey</h2>
          <div style={{ display: 'grid', gap: 16 }}>
            {[
              { y: '2018', t: 'Founded in a garage' },
              { y: '2019', t: 'First 10K orders' },
              { y: '2021', t: 'Global shipping launched' },
              { y: '2024', t: 'Sustainable line debut' },
            ].map((it, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, background: 'white', padding: 16, borderRadius: 12, boxShadow: theme.cardShadow, animation: 'fadeIn .6s ease-out both', animationDelay: `${i * 0.05}s` }}>
                <div style={{ width: 54, height: 54, borderRadius: 12, background: '#eef2ff', color: theme.accent, display: 'grid', placeItems: 'center', fontWeight: 800 }}>{it.y}</div>
                <div style={{ color: theme.darkText, fontWeight: 600 }}>{it.t}</div>
              </div>
            ))}
          </div>
        </section>

        {/* TEAM */}
        <section style={team}>
          <h2 style={heading}>Meet the Team</h2>
          <p style={subheading}>
            A passionate crew of dreamers, creators, and innovators behind every
            stitch.
          </p>

          <div style={teamGrid}>
            {[
              {
                name: 'Alex Chen',
                role: 'Founder & CEO',
                img: 'http://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=800&q=80',
              },
              {
                name: 'Sarah Lee',
                role: 'Head of Product',
                img: 'http://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=800&q=80',
              },
              {
                name: 'Marcus King',
                role: 'E-Commerce Strategist',
                img: 'http://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80',
              },
              {
                name: 'Priya Singh',
                role: 'Community Manager',
                img: 'http://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
              },
            ].map((member, idx) => (
              <div
                key={idx}
                style={{ ...teamCard, animation: 'fadeUp .6s ease-out both', animationDelay: `${0.06 * idx + 0.05}s` }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = 'translateY(-5px)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = 'translateY(0)')
                }
              >
                <img src={member.img} alt={member.name} style={teamImg} />
                <h4 style={{ fontWeight: 700, color: theme.darkText }}>
                  {member.name}
                </h4>
                <p
                  style={{
                    color: '#6366f1',
                    fontWeight: 600,
                    marginBottom: '8px',
                  }}
                >
                  {member.role}
                </p>
                <p style={{ fontSize: '0.9rem', color: theme.lightText }}>
                  Inspiring creativity and authenticity across every project.
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Original Footer remains exactly as in your initial file */}
      <Footer />
    </>
  );
}

export default AboutUs;
