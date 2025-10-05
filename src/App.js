import React, { useState } from "react";

// ===================== Navbar =====================
function Navbar() {
  const [open, setOpen] = useState(false);
  const styles = {
    nav: {
      background: "linear-gradient(90deg,#fff 0%, #f7fbff 100%)",
      boxShadow: "0 6px 18px rgba(12,22,45,0.06)",
      position: "sticky",
      top: 0,
      zIndex: 50,
      padding: "12px 0",
    },
    container: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      maxWidth: "1100px",
      margin: "0 auto",
      padding: "0 20px",
    },
    logo: { fontWeight: 700, fontSize: "20px" },
    logoSpan: { color: "#2563eb" },
    navLinks: {
      display: open ? "flex" : "none",
      flexDirection: "column",
      background: "#fff",
      position: "absolute",
      top: "60px",
      right: "20px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      padding: "10px",
      borderRadius: "10px",
    },
    link: { textDecoration: "none", color: "#0f172a", margin: "6px 0" },
    btn: {
      background: "#2563eb",
      color: "#fff",
      border: "none",
      borderRadius: "10px",
      padding: "8px 12px",
      cursor: "pointer",
      fontWeight: 600,
    },
    hamburger: {
      background: "transparent",
      border: "none",
      fontSize: "22px",
      cursor: "pointer",
    },
  };

  return (
    <header style={styles.nav}>
      <div style={styles.container}>
        <div style={styles.logo}>
          IELTS<span style={styles.logoSpan}>Up</span>
        </div>
        <nav style={styles.navLinks}>
          <a href="#features" style={styles.link}>
            Features
          </a>
          <a href="#testimonials" style={styles.link}>
            Testimonials
          </a>
          <a href="#contact" style={styles.link}>
            Contact
          </a>
          <button style={styles.btn}>Book Trial</button>
        </nav>
        <button style={styles.hamburger} onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>
    </header>
  );
}

// ===================== Hero Section =====================
function Hero() {
  const styles = {
    section: {
      padding: "40px 0",
      background: "#f8fafc",
    },
    container: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      alignItems: "center",
      maxWidth: "1100px",
      margin: "0 auto",
      padding: "0 20px",
      gap: "20px",
    },
    h1: { fontSize: "36px", marginBottom: "10px" },
    p: { color: "#475569", lineHeight: "1.5em" },
    btn: {
      background: "#2563eb",
      color: "white",
      border: "none",
      padding: "10px 20px",
      borderRadius: "10px",
      cursor: "pointer",
      marginTop: "16px",
    },
    img: {
      width: "100%",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    },
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div>
          <h1 style={styles.h1}>Get the band you deserve — with confidence.</h1>
          <p style={styles.p}>
            Personalized coaching, mock tests, and AI-powered band predictions
            to sharpen every skill: Listening, Reading, Writing, and Speaking.
          </p>
          <button style={styles.btn}>Start Free Trial</button>
        </div>
        <img
          style={styles.img}
          src="https://images.unsplash.com/photo-1559526324-593bc073d938?q=80&w=800&auto=format&fit=crop"
          alt="student studying"
        />
      </div>
    </section>
  );
}

// ===================== Features =====================
function Features() {
  const features = [
    { icon: "🎤", title: "Speaking Practice", desc: "One-on-one mock speaking with feedback." },
    { icon: "📝", title: "Mock Tests", desc: "Timed exam-style mocks with analytics." },
    { icon: "🤖", title: "AI Band Score", desc: "Instant band prediction using AI." },
    { icon: "🧭", title: "Personal Mentorship", desc: "Weekly mentor check-ins to track progress." },
  ];

  const styles = {
    section: { padding: "40px 0", background: "#fff" },
    container: {
      maxWidth: "1100px",
      margin: "0 auto",
      padding: "0 20px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "20px",
      marginTop: "20px",
    },
    card: {
      background: "#f8fafc",
      padding: "16px",
      borderRadius: "10px",
      boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
      textAlign: "center",
    },
    icon: { fontSize: "28px" },
    title: { fontWeight: "bold", marginTop: "8px" },
    desc: { color: "#475569" },
  };

  return (
    <section id="features" style={styles.section}>
      <div style={styles.container}>
        <h2>What We Offer</h2>
        <div style={styles.grid}>
          {features.map((f, i) => (
            <div key={i} style={styles.card}>
              <div style={styles.icon}>{f.icon}</div>
              <div style={styles.title}>{f.title}</div>
              <div style={styles.desc}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================== Testimonials =====================
function Testimonials() {
  const reviews = [
    { name: "Aisha K.", text: "I improved from 6.0 to 7.5 in 3 months. Amazing feedback!" },
    { name: "Rahul S.", text: "Mock tests feel like real exams. Loved the analytics!" },
    { name: "Maya P.", text: "AI Band scorer was so accurate — helped me prepare smartly!" },
  ];

  const styles = {
    section: { padding: "40px 0", background: "#f9fafc" },
    container: {
      maxWidth: "1100px",
      margin: "0 auto",
      padding: "0 20px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "16px",
      marginTop: "20px",
    },
    card: {
      background: "#fff",
      padding: "18px",
      borderRadius: "10px",
      boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
    },
    name: { marginTop: "10px", fontWeight: "bold" },
  };

  return (
    <section id="testimonials" style={styles.section}>
      <div style={styles.container}>
        <h2>Student Testimonials</h2>
        <div style={styles.grid}>
          {reviews.map((r, i) => (
            <div key={i} style={styles.card}>
              <p>“{r.text}”</p>
              <div style={styles.name}>— {r.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================== Footer =====================
function Footer() {
  const styles = {
    footer: {
      background: "#0b1220",
      color: "#cbd5e1",
      padding: "20px 0",
      textAlign: "center",
    },
  };
  return (
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} IELTSUp — Built with care. All rights reserved.</p>
    </footer>
  );
}

// ===================== App =====================
export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Features />
      <Testimonials />
      <Footer />
    </div>
  );
}
