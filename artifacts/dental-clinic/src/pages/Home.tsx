import { useEffect, useRef, useState } from "react";
import { Menu, X, Check, Star, Phone, MapPin, Clock, ChevronRight, Quote } from "lucide-react";

const SERVICES = [
  {
    title: "Root Canal Treatment",
    desc: "Single and multi-visit RCT using advanced rotary endodontic systems",
  },
  {
    title: "Tooth Surgery",
    desc: "Oral surgical procedures including impacted and complex extractions",
  },
  {
    title: "Teeth Cleaning & Scaling",
    desc: "Ultrasonic scaling and prophylaxis for healthy gums and fresh breath",
  },
  {
    title: "Dental Fillings",
    desc: "Tooth-colored composite restorations for cavities and fractures",
  },
  {
    title: "Teeth Whitening",
    desc: "Professional in-office bleaching for visibly whiter teeth",
  },
  {
    title: "Dental Crowns & Bridges",
    desc: "Ceramic and PFM restorations for damaged or missing teeth",
  },
  {
    title: "Tooth Extraction",
    desc: "Safe and painless simple and surgical extractions",
  },
  {
    title: "Dental Implants",
    desc: "Permanent titanium implant solutions for missing teeth",
  },
  {
    title: "Gum Treatment",
    desc: "Comprehensive periodontal therapy and gum disease management",
  },
  {
    title: "Orthodontic Treatment",
    desc: "Braces and aligner therapy for teeth alignment correction",
  },
  {
    title: "Pediatric Dentistry",
    desc: "Gentle dental care designed specifically for children",
  },
  {
    title: "Dentures",
    desc: "Custom fitted complete and partial removable dentures",
  },
];

const GALLERY_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=700&auto=format&fit=crop",
    tall: true,
  },
  {
    url: "https://images.unsplash.com/photo-1588776814546-1ffedbe47add?w=500&auto=format&fit=crop",
    tall: false,
  },
  {
    url: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=500&auto=format&fit=crop",
    tall: false,
  },
  {
    url: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=500&auto=format&fit=crop",
    tall: false,
  },
  {
    url: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=500&auto=format&fit=crop",
    tall: false,
  },
  {
    url: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=500&auto=format&fit=crop",
    tall: false,
  },
];

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

function useActiveSection() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return activeSection;
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });

  useScrollReveal();
  const activeSection = useActiveSection();

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hello! I would like to book an appointment at A-One Dental Clinic.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nService: ${formData.service}\nPreferred Date: ${formData.date}\nMessage: ${formData.message}`
    );
    window.open(`https://wa.me/919247814035?text=${msg}`, "_blank");
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const offset = 76;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Inter', sans-serif", color: "#334155" }}>
      {/* NAVBAR */}
      <nav
        id="home"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          background: "linear-gradient(to right, #ffffff, #fafaf9)",
          borderBottom: "1px solid rgba(226, 232, 240, 0.6)",
          boxShadow: "0 4px 20px -2px rgba(0,0,0,0.03)",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}>
            {/* Logo */}
            <a href="#home" onClick={(e) => handleNavClick(e, "#home")} style={{ display: "flex", alignItems: "center", gap: "0.875rem", textDecoration: "none" }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  background: "linear-gradient(135deg, #1a3c5e 0%, #2a5280 100%)",
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 4px 10px rgba(26, 60, 94, 0.2)",
                }}
              >
                <span style={{ color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.0625rem", letterSpacing: "-0.5px" }}>A1</span>
              </div>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, color: "#1a3c5e", fontSize: "1.125rem", lineHeight: 1.2, letterSpacing: "-0.01em" }}>
                A-One Dental<br/><span style={{ fontSize: "0.875rem", color: "#0d9488", fontWeight: 600 }}>Clinic</span>
              </span>
            </a>

            {/* Center Nav Links */}
            <div className="hidden md:flex" style={{ gap: "2.5rem", alignItems: "center" }}>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`nav-link ${activeSection === link.href.replace("#", "") ? "active" : ""}`}
                  style={{ textDecoration: "none" }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <a
              href="#appointment"
              onClick={(e) => handleNavClick(e, "#appointment")}
              className="hidden md:inline-flex btn-teal"
              style={{ padding: "0.75rem 1.5rem", fontSize: "0.875rem", textDecoration: "none", letterSpacing: "0.02em" }}
            >
              Book Appointment
            </a>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}
            >
              {mobileOpen ? <X size={26} color="#1a3c5e" /> : <Menu size={26} color="#1a3c5e" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileOpen && (
            <div style={{ borderTop: "1px solid rgba(226, 232, 240, 0.6)", paddingBottom: "1.5rem", paddingTop: "0.5rem" }}>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  style={{
                    display: "block",
                    padding: "0.875rem 0",
                    color: "#334155",
                    textDecoration: "none",
                    fontSize: "0.9375rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    borderBottom: "1px solid rgba(241, 245, 249, 0.8)",
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#appointment"
                onClick={(e) => handleNavClick(e, "#appointment")}
                className="btn-teal"
                style={{ display: "inline-flex", marginTop: "1.25rem", padding: "0.875rem 1.5rem", fontSize: "0.9375rem", textDecoration: "none", width: "100%", justifyContent: "center" }}
              >
                Book Appointment
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* HERO */}
      <section style={{ paddingTop: 140, paddingBottom: 112, background: "#fafaf9", position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }} className="hero-grid">
            {/* Left content */}
            <div className="reveal">
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.625rem",
                  background: "linear-gradient(to right, #ffffff, #f0fdfa)",
                  border: "1px solid #ccfbf1",
                  borderRadius: 100,
                  padding: "0.5rem 1.25rem",
                  marginBottom: "1.75rem",
                  boxShadow: "0 4px 15px rgba(13, 148, 136, 0.08)",
                }}
              >
                <div style={{ display: "flex", gap: 3 }}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={14} fill="#0d9488" color="#0d9488" />
                  ))}
                </div>
                <span style={{ fontSize: "0.875rem", color: "#0d9488", fontWeight: 700, letterSpacing: "0.02em" }}>4.8 Rated — Attapur, Hyderabad</span>
              </div>

              <h1
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 900,
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  color: "#1a3c5e",
                  marginBottom: "1.25rem",
                }}
              >
                Quality Dental Care at Affordable Prices
              </h1>

              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.25rem",
                  color: "#0d9488",
                  marginBottom: "1.25rem",
                  letterSpacing: "-0.01em",
                }}
              >
                A-One Dental Clinic — Moghal Nagar, Hyderabad
              </p>

              <p style={{ color: "#475569", lineHeight: 1.85, marginBottom: "2.5rem", fontSize: "1.0625rem", maxWidth: "90%" }}>
                Comprehensive dental treatments delivered with precision and genuine care. Located conveniently on Attapur Main Road, our clinic offers expert dental services at prices accessible to every family in Hyderabad.
              </p>

              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "3rem" }}>
                <a
                  href="#appointment"
                  onClick={(e) => handleNavClick(e, "#appointment")}
                  className="btn-teal"
                  style={{ padding: "1rem 2rem", fontSize: "1rem", textDecoration: "none", letterSpacing: "0.02em" }}
                >
                  Book Appointment
                </a>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "#services")}
                  className="btn-navy-outline"
                  style={{ padding: "1rem 2rem", fontSize: "1rem", textDecoration: "none" }}
                >
                  Our Services
                </a>
              </div>

              {/* Stat Boxes */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }} className="stat-grid">
                {[
                  { value: "4.8/5", label: "Google Rating" },
                  { value: "12+", label: "Verified Reviews" },
                  { value: "₹150", label: "Starting Fee" },
                  { value: "100%", label: "Painless Treatment" },
                ].map((s) => (
                  <div key={s.label} className="stat-box">
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: "1.375rem", color: "#1a3c5e", letterSpacing: "-0.02em" }}>{s.value}</div>
                    <div style={{ fontSize: "0.8125rem", color: "#64748b", marginTop: 4, fontWeight: 500 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right image */}
            <div className="reveal" style={{ position: "relative" }}>
              {/* Decorative background radial glow */}
              <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "140%", height: "140%", background: "radial-gradient(circle, rgba(13, 148, 136, 0.08) 0%, transparent 60%)", zIndex: -1, borderRadius: "50%" }} />
              
              <div
                className="shadow-premium-lg"
                style={{
                  borderRadius: "24px 24px 24px 80px",
                  overflow: "hidden",
                  aspectRatio: "4/5",
                  border: "8px solid white",
                  background: "white",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop"
                  alt="Premium dental clinic interior"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              
              {/* Floating card */}
              <div
                className="shadow-premium"
                style={{
                  position: "absolute",
                  bottom: 32,
                  left: -32,
                  background: "rgba(255, 255, 255, 0.95)",
                  backdropFilter: "blur(10px)",
                  borderRadius: 16,
                  padding: "1.25rem 1.5rem",
                  border: "1px solid rgba(255, 255, 255, 0.5)",
                  minWidth: 240,
                  zIndex: 2,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      background: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      boxShadow: "0 4px 12px rgba(13, 148, 136, 0.3)",
                    }}
                  >
                    <Check size={22} color="white" strokeWidth={3} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, color: "#1a3c5e", fontSize: "0.9375rem" }}>Expert Surgeon</div>
                    <div style={{ fontSize: "0.8125rem", color: "#64748b", marginTop: 2, fontWeight: 500 }}>Root Canal & Oral Surgery</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section style={{ background: "#ffffff", borderTop: "1px solid rgba(226, 232, 240, 0.5)", borderBottom: "1px solid rgba(226, 232, 240, 0.5)", position: "relative", zIndex: 10 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "3rem 1.5rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2rem" }} className="trust-grid">
            {[
              { title: "Verified Clinic", sub: "Google Certified" },
              { title: "Premium Care", sub: "Luxurious Environment" },
              { title: "Expert Doctor", sub: "Highly Qualified" },
              { title: "Absolute Hygiene", sub: "Class-B Sterilization" },
            ].map((item) => (
              <div key={item.title} className="trust-item reveal">
                <div
                  style={{
                    width: 52,
                    height: 52,
                    background: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1rem",
                    boxShadow: "0 4px 12px rgba(13, 148, 136, 0.25)",
                  }}
                >
                  <Check size={24} color="white" strokeWidth={3} />
                </div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, color: "#1a3c5e", fontSize: "1.0625rem", letterSpacing: "-0.01em" }}>{item.title}</div>
                <div style={{ fontSize: "0.875rem", color: "#64748b", marginTop: 4, fontWeight: 500 }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "7rem 0", background: "#fafaf9" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "center" }} className="hero-grid">
            <div className="reveal">
              <div
                className="shadow-premium"
                style={{
                  borderRadius: 20,
                  overflow: "hidden",
                  aspectRatio: "4/5",
                  border: "6px solid white",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&auto=format&fit=crop"
                  alt="Dental clinic treatment room"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>

            <div className="reveal">
              <div style={{ fontSize: "0.8125rem", fontWeight: 800, letterSpacing: "0.15em", color: "#0d9488", marginBottom: "1rem", textTransform: "uppercase" }}>
                About The Clinic
              </div>
              <h2
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 900,
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  color: "#1a3c5e",
                  lineHeight: 1.15,
                  marginBottom: "1.75rem",
                  letterSpacing: "-0.03em",
                }}
              >
                Trusted Dental Excellence in Attapur
              </h2>
              <p style={{ color: "#475569", lineHeight: 1.85, marginBottom: "1.25rem", fontSize: "1.0625rem" }}>
                A-One Dental Clinic has been serving the Moghal Nagar and Attapur community with comprehensive dental care that combines clinical expertise with patient-first values. We believe premium dental care should be accessible.
              </p>
              <p style={{ color: "#475569", lineHeight: 1.85, marginBottom: "1.25rem", fontSize: "1.0625rem" }}>
                Our experienced dentist is known for a gentle, methodical approach — taking time to explain every procedure clearly and ensuring patients feel completely relaxed in our modern, luxurious setting. We follow strict sterilization protocols using advanced equipment for absolute safety.
              </p>
              <p style={{ color: "#475569", lineHeight: 1.85, marginBottom: "2.5rem", fontSize: "1.0625rem" }}>
                Conveniently located beside Rise Hospital on Attapur Main Road, we are the premier choice for residents in Attapur, Rajendra Nagar, and Langerhouse.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
                {[
                  "Advanced Root Canal & Surgical Treatments",
                  "Transparent Pricing — No Hidden Costs",
                  "State-of-the-Art Equipment & Sterilization",
                  "Comfortable, Relaxing Environment",
                ].map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: "1rem", background: "white", padding: "1rem 1.25rem", borderRadius: 10, border: "1px solid #f1f5f9", boxShadow: "0 2px 10px rgba(0,0,0,0.02)" }}>
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        background: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Check size={16} color="white" strokeWidth={3} />
                    </div>
                    <span style={{ color: "#1a3c5e", fontSize: "0.9375rem", fontWeight: 700 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "7rem 0", background: "#ffffff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }} className="reveal">
            <div style={{ fontSize: "0.8125rem", fontWeight: 800, letterSpacing: "0.15em", color: "#0d9488", marginBottom: "1rem", textTransform: "uppercase" }}>
              Clinical Services
            </div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "#1a3c5e",
                marginBottom: "1rem",
                letterSpacing: "-0.03em",
              }}
            >
              Comprehensive Dental Care
            </h2>
            <p style={{ color: "#64748b", fontSize: "1.0625rem", maxWidth: 600, margin: "0 auto", lineHeight: 1.85 }}>
              From routine maintenance to complex surgical procedures, experience world-class treatment under one roof.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.5rem" }} className="services-grid">
            {SERVICES.map((s) => (
              <div key={s.title} className="service-card reveal" style={{ padding: "1.75rem" }}>
                <h3
                  className="service-card-title"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 800,
                    fontSize: "1.0625rem",
                    color: "#1a3c5e",
                    marginBottom: "0.75rem",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {s.title}
                </h3>
                <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
                  <p style={{ fontSize: "0.9375rem", color: "#64748b", lineHeight: 1.7, marginBottom: "1rem" }}>{s.desc}</p>
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <ChevronRight size={20} className="service-card-chevron" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section style={{ padding: "7rem 0", background: "#fafaf9" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }} className="reveal">
            <div style={{ fontSize: "0.8125rem", fontWeight: 800, letterSpacing: "0.15em", color: "#0d9488", marginBottom: "1rem", textTransform: "uppercase" }}>
              The A-One Standard
            </div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "#1a3c5e",
                letterSpacing: "-0.03em",
              }}
            >
              Why We Are Different
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2rem" }} className="why-grid">
            {[
              {
                title: "Expert Surgeon",
                desc: "Highly qualified dental professional with specialized expertise in complex root canals and oral surgeries.",
              },
              {
                title: "Accessible Luxury",
                desc: "Experience premium, comfortable dental care at prices that make sense for every family.",
              },
              {
                title: "Prime Location",
                desc: "Conveniently situated on Attapur Main Road beside Rise Hospital with easy accessibility.",
              },
              {
                title: "Patient First",
                desc: "A gentle, communicative approach ensuring you feel completely relaxed and informed at all times.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="reveal shadow-premium-soft"
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(226, 232, 240, 0.6)",
                  borderRadius: 16,
                  padding: "2.5rem 2rem",
                  transition: "all 0.3s ease",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: "linear-gradient(to right, #0d9488, #1a3c5e)",
                  }}
                />
                <h3
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 800,
                    fontSize: "1.125rem",
                    color: "#1a3c5e",
                    marginBottom: "1rem",
                    marginTop: "0.5rem",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.9375rem", color: "#64748b", lineHeight: 1.8 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" style={{ padding: "7rem 0", background: "#ffffff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }} className="reveal">
            <div style={{ fontSize: "0.8125rem", fontWeight: 800, letterSpacing: "0.15em", color: "#0d9488", marginBottom: "1rem", textTransform: "uppercase" }}>
              Our Facility
            </div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "#1a3c5e",
                letterSpacing: "-0.03em",
              }}
            >
              Inside The Clinic
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gridTemplateRows: "auto",
              gap: "1.5rem",
            }}
            className="gallery-masonry"
          >
            {GALLERY_IMAGES.map((img, i) => (
              <div
                key={i}
                className="gallery-img reveal shadow-premium-soft"
                style={{
                  gridRow: img.tall ? "span 2" : "span 1",
                  height: img.tall ? 560 : 272,
                }}
              >
                <img
                  src={img.url}
                  alt={`Clinic photo ${i + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" style={{ padding: "7rem 0", background: "#fafaf9" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }} className="reveal">
            <div style={{ fontSize: "0.8125rem", fontWeight: 800, letterSpacing: "0.15em", color: "#0d9488", marginBottom: "1rem", textTransform: "uppercase" }}>
              Testimonials
            </div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "#1a3c5e",
                letterSpacing: "-0.03em",
              }}
            >
              Patient Experiences
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2rem" }} className="reviews-grid">
            {[
              {
                initials: "MA",
                name: "Moid A.",
                service: "Root Canal Treatment",
                text: "My experience with A-One Dental Clinic was excellent. I had my root canal treatment done here and the ambience is very good. The doctor is well-mannered and explains everything clearly throughout the procedure.",
              },
              {
                initials: "BJ",
                name: "Bushra J.",
                service: "Tooth Surgery",
                text: "Had my tooth surgery done here and the treatment was excellent. Very professional approach and the doctor made me feel completely comfortable throughout.",
              },
              {
                initials: "GG",
                name: "Gautham G.",
                service: "General Consultation",
                text: "One of the best dental clinics I have consulted. Experienced doctor, clean environment and affordable pricing. Highly recommended to everyone.",
              },
            ].map((r) => (
              <div
                key={r.name}
                className="reveal shadow-premium-soft"
                style={{
                  background: "#fffefc",
                  border: "1px solid #f1f5f9",
                  borderRadius: 16,
                  padding: "2.5rem",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <Quote size={80} style={{ position: "absolute", top: -10, right: -10, color: "rgba(13, 148, 136, 0.05)", transform: "rotate(10deg)" }} />
                
                <div style={{ display: "flex", gap: 6, marginBottom: "1.5rem", position: "relative", zIndex: 1 }}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={18} fill="#0d9488" color="#0d9488" />
                  ))}
                </div>
                <p style={{ color: "#334155", lineHeight: 1.8, fontSize: "1.0625rem", marginBottom: "2rem", fontStyle: "italic", position: "relative", zIndex: 1 }}>
                  "{r.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", position: "relative", zIndex: 1 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      background: "linear-gradient(135deg, #1a3c5e 0%, #2a5280 100%)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <span style={{ color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "0.9375rem" }}>{r.initials}</span>
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, color: "#1a3c5e", fontSize: "1rem" }}>{r.name}</div>
                    <div style={{ fontSize: "0.875rem", color: "#64748b", fontWeight: 500, marginTop: 2 }}>{r.service}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPOINTMENT FORM */}
      <section id="appointment" style={{ padding: "7rem 0", background: "linear-gradient(135deg, #0f2744 0%, #1a3c5e 100%)", position: "relative" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "6rem", alignItems: "center" }} className="hero-grid">
            {/* Left - Clinic Info */}
            <div className="reveal">
              <div style={{ fontSize: "0.8125rem", fontWeight: 800, letterSpacing: "0.15em", color: "#2dd4bf", marginBottom: "1rem", textTransform: "uppercase" }}>
                Book Appointment
              </div>
              <h2
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 900,
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  color: "white",
                  lineHeight: 1.15,
                  marginBottom: "1.25rem",
                  letterSpacing: "-0.03em",
                }}
              >
                Schedule Your Priority Visit
              </h2>
              <p style={{ color: "#94a3b8", lineHeight: 1.85, marginBottom: "3rem", fontSize: "1.0625rem" }}>
                Secure your consultation at A-One Dental Clinic. Our team will ensure you receive the highest standard of care without the wait. Walk-ins are also accommodated during regular hours.
              </p>

              {/* Hours card */}
              <div
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 16,
                  padding: "2rem",
                  marginBottom: "1.5rem",
                  backdropFilter: "blur(10px)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
                  <Clock size={20} color="#2dd4bf" />
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, color: "white", fontSize: "1.0625rem" }}>Operating Hours</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9375rem" }}>
                    <span style={{ color: "#94a3b8" }}>Monday — Saturday</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9375rem", background: "rgba(255,255,255,0.03)", padding: "0.5rem 0.75rem", borderRadius: 8 }}>
                    <span style={{ color: "#cbd5e1" }}>Morning</span>
                    <span style={{ color: "white", fontWeight: 600 }}>10:00 AM — 2:00 PM</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9375rem", background: "rgba(255,255,255,0.03)", padding: "0.5rem 0.75rem", borderRadius: 8 }}>
                    <span style={{ color: "#cbd5e1" }}>Evening</span>
                    <span style={{ color: "white", fontWeight: 600 }}>4:00 PM — 9:00 PM</span>
                  </div>
                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "1rem", marginTop: "0.5rem", display: "flex", justifyContent: "space-between", fontSize: "0.9375rem" }}>
                    <span style={{ color: "#94a3b8" }}>Sunday</span>
                    <span style={{ color: "white", fontWeight: 600 }}>By Appointment</span>
                  </div>
                </div>
              </div>

              {/* Contact card */}
              <div
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 16,
                  padding: "2rem",
                  backdropFilter: "blur(10px)",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div style={{ width: 44, height: 44, background: "rgba(45, 212, 191, 0.1)", border: "1px solid rgba(45, 212, 191, 0.2)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Phone size={20} color="#2dd4bf" />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.8125rem", color: "#94a3b8", fontWeight: 500, marginBottom: 2 }}>Direct Line</div>
                      <a href="tel:+919247814035" style={{ color: "white", fontWeight: 700, fontSize: "1.125rem", textDecoration: "none" }}>092478 14035</a>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                    <div style={{ width: 44, height: 44, background: "rgba(45, 212, 191, 0.1)", border: "1px solid rgba(45, 212, 191, 0.2)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <MapPin size={20} color="#2dd4bf" />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.8125rem", color: "#94a3b8", fontWeight: 500, marginBottom: 4 }}>Location</div>
                      <div style={{ color: "white", fontWeight: 500, fontSize: "0.9375rem", lineHeight: 1.6 }}>Pillar No 92, Attapur Main Rd,<br />Moghal Nagar, Hyderabad - 500006</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Form */}
            <div className="reveal">
              <div
                className="shadow-premium-lg"
                style={{
                  background: "#ffffff",
                  borderRadius: 20,
                  padding: "3rem",
                  position: "relative",
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 900,
                    color: "#1a3c5e",
                    marginBottom: "2rem",
                    fontSize: "1.5rem",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Request a Booking
                </h3>
                <form onSubmit={handleFormSubmit}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    <div>
                      <label style={{ fontSize: "0.875rem", fontWeight: 700, color: "#334155", display: "block", marginBottom: "0.5rem" }}>Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "0.875rem 1rem",
                          border: "1px solid #e2e8f0",
                          background: "#fafaf9",
                          borderRadius: 8,
                          fontSize: "1rem",
                          color: "#334155",
                          outline: "none",
                          fontFamily: "'Inter', sans-serif",
                          transition: "all 0.2s ease",
                        }}
                        onFocus={(e) => { e.target.style.borderColor = "#0d9488"; e.target.style.background = "white"; e.target.style.boxShadow = "0 0 0 3px rgba(13,148,136,0.1)"; }}
                        onBlur={(e) => { e.target.style.borderColor = "#e2e8f0"; e.target.style.background = "#fafaf9"; e.target.style.boxShadow = "none"; }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: "0.875rem", fontWeight: 700, color: "#334155", display: "block", marginBottom: "0.5rem" }}>Phone Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="Your phone number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "0.875rem 1rem",
                          border: "1px solid #e2e8f0",
                          background: "#fafaf9",
                          borderRadius: 8,
                          fontSize: "1rem",
                          color: "#334155",
                          outline: "none",
                          fontFamily: "'Inter', sans-serif",
                          transition: "all 0.2s ease",
                        }}
                        onFocus={(e) => { e.target.style.borderColor = "#0d9488"; e.target.style.background = "white"; e.target.style.boxShadow = "0 0 0 3px rgba(13,148,136,0.1)"; }}
                        onBlur={(e) => { e.target.style.borderColor = "#e2e8f0"; e.target.style.background = "#fafaf9"; e.target.style.boxShadow = "none"; }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: "0.875rem", fontWeight: 700, color: "#334155", display: "block", marginBottom: "0.5rem" }}>Service Required</label>
                      <select
                        required
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "0.875rem 1rem",
                          border: "1px solid #e2e8f0",
                          background: "#fafaf9",
                          borderRadius: 8,
                          fontSize: "1rem",
                          color: formData.service ? "#334155" : "#94a3b8",
                          outline: "none",
                          fontFamily: "'Inter', sans-serif",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                        onFocus={(e) => { e.target.style.borderColor = "#0d9488"; e.target.style.background = "white"; e.target.style.boxShadow = "0 0 0 3px rgba(13,148,136,0.1)"; }}
                        onBlur={(e) => { e.target.style.borderColor = "#e2e8f0"; e.target.style.background = "#fafaf9"; e.target.style.boxShadow = "none"; }}
                      >
                        <option value="">Select a specific service</option>
                        {SERVICES.map((s) => (
                          <option key={s.title} value={s.title}>{s.title}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: "0.875rem", fontWeight: 700, color: "#334155", display: "block", marginBottom: "0.5rem" }}>Preferred Date</label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "0.875rem 1rem",
                          border: "1px solid #e2e8f0",
                          background: "#fafaf9",
                          borderRadius: 8,
                          fontSize: "1rem",
                          color: "#334155",
                          outline: "none",
                          fontFamily: "'Inter', sans-serif",
                          transition: "all 0.2s ease",
                        }}
                        onFocus={(e) => { e.target.style.borderColor = "#0d9488"; e.target.style.background = "white"; e.target.style.boxShadow = "0 0 0 3px rgba(13,148,136,0.1)"; }}
                        onBlur={(e) => { e.target.style.borderColor = "#e2e8f0"; e.target.style.background = "#fafaf9"; e.target.style.boxShadow = "none"; }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: "0.875rem", fontWeight: 700, color: "#334155", display: "block", marginBottom: "0.5rem" }}>Message / Concern</label>
                      <textarea
                        rows={3}
                        placeholder="Describe your concern or any specific requirements..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "0.875rem 1rem",
                          border: "1px solid #e2e8f0",
                          background: "#fafaf9",
                          borderRadius: 8,
                          fontSize: "1rem",
                          color: "#334155",
                          outline: "none",
                          fontFamily: "'Inter', sans-serif",
                          resize: "vertical",
                          minHeight: 100,
                          transition: "all 0.2s ease",
                        }}
                        onFocus={(e) => { e.target.style.borderColor = "#0d9488"; e.target.style.background = "white"; e.target.style.boxShadow = "0 0 0 3px rgba(13,148,136,0.1)"; }}
                        onBlur={(e) => { e.target.style.borderColor = "#e2e8f0"; e.target.style.background = "#fafaf9"; e.target.style.boxShadow = "none"; }}
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-teal"
                      style={{
                        width: "100%",
                        padding: "1rem",
                        fontSize: "1rem",
                        letterSpacing: "0.02em",
                        border: "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.5rem",
                        marginTop: "1rem",
                      }}
                    >
                      Confirm Booking via WhatsApp
                    </button>
                    <p style={{ fontSize: "0.8125rem", color: "#64748b", textAlign: "center", fontWeight: 500 }}>
                      This securely opens WhatsApp with your details pre-filled.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & MAP */}
      <section id="contact" style={{ padding: "7rem 0", background: "#ffffff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }} className="reveal">
            <div style={{ fontSize: "0.8125rem", fontWeight: 800, letterSpacing: "0.15em", color: "#0d9488", marginBottom: "1rem", textTransform: "uppercase" }}>
              Find Us
            </div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "#1a3c5e",
                letterSpacing: "-0.03em",
              }}
            >
              Visit The Clinic
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "3rem", alignItems: "start" }} className="contact-grid">
            <div className="reveal shadow-premium-soft" style={{ borderRadius: 16 }}>
              <div
                style={{
                  background: "#fafaf9",
                  border: "1px solid rgba(226, 232, 240, 0.8)",
                  borderRadius: 16,
                  padding: "2.5rem 2rem",
                }}
              >
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, color: "#1a3c5e", marginBottom: "2rem", fontSize: "1.25rem", letterSpacing: "-0.01em" }}>
                  Location Details
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
                  <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                    <div style={{ width: 42, height: 42, background: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 10px rgba(13,148,136,0.2)" }}>
                      <MapPin size={20} color="white" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, color: "#1a3c5e", fontSize: "0.9375rem", marginBottom: 4 }}>Address</div>
                      <div style={{ color: "#475569", fontSize: "0.9375rem", lineHeight: 1.7 }}>
                        Pillar No 92, Opp Kinara Grand,<br />
                        Attapur Main Road, Besides Rise Hospital,<br />
                        Moghal Nagar, Hyderabad - 500006
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                    <div style={{ width: 42, height: 42, background: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 10px rgba(13,148,136,0.2)" }}>
                      <Phone size={20} color="white" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, color: "#1a3c5e", fontSize: "0.9375rem", marginBottom: 4 }}>Phone</div>
                      <a href="tel:+919247814035" style={{ color: "#475569", fontSize: "0.9375rem", textDecoration: "none", fontWeight: 500 }}>092478 14035</a>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                    <div style={{ width: 42, height: 42, background: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 10px rgba(13,148,136,0.2)" }}>
                      <Clock size={20} color="white" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, color: "#1a3c5e", fontSize: "0.9375rem", marginBottom: 4 }}>Open Until</div>
                      <div style={{ color: "#475569", fontSize: "0.9375rem", fontWeight: 500 }}>9:00 PM (Mon—Sat)</div>
                    </div>
                  </div>
                </div>

                <a
                  href="https://maps.google.com/?q=Pillar+No+92+Attapur+Main+Road+Moghal+Nagar+Hyderabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-teal"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    marginTop: "2.5rem",
                    padding: "1rem",
                    textDecoration: "none",
                    fontSize: "0.9375rem",
                    letterSpacing: "0.02em",
                  }}
                >
                  Get Directions
                  <ChevronRight size={18} />
                </a>
              </div>
            </div>

            <div className="reveal shadow-premium" style={{ borderRadius: 16, overflow: "hidden", height: 500, border: "6px solid white" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.4835267!2d78.4074!3d17.3752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcba85a48dd4e09%3A0x9cf5c65eed8ef4a7!2sAttapur%20Main%20Road%2C%20Moghal%20Nagar%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="A-One Dental Clinic Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "radial-gradient(circle at top right, #0d2138, #0a192f)", color: "white", position: "relative" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "5rem 1.5rem 0", position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.5fr", gap: "4rem" }} className="footer-grid">
            {/* Brand */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.875rem", marginBottom: "1.5rem" }}>
                <div style={{ width: 44, height: 44, background: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.0625rem" }}>A1</span>
                </div>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, color: "white", fontSize: "1.25rem", letterSpacing: "-0.01em" }}>A-One Dental Clinic</span>
              </div>
              <p style={{ color: "#94a3b8", fontSize: "0.9375rem", lineHeight: 1.8, maxWidth: 300 }}>
                Premium dental care at prices that make sense. Serving Moghal Nagar and Attapur with expert, uncompromising dental services.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, color: "white", marginBottom: "1.5rem", fontSize: "1.0625rem", letterSpacing: "-0.01em" }}>Quick Links</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                {["Home", "About", "Services", "Gallery", "Reviews", "Contact"].map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    onClick={(e) => handleNavClick(e, `#${link.toLowerCase()}`)}
                    style={{ color: "#94a3b8", fontSize: "0.9375rem", textDecoration: "none", transition: "all 0.2s ease", fontWeight: 500 }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "#2dd4bf"; e.currentTarget.style.transform = "translateX(4px)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "#94a3b8"; e.currentTarget.style.transform = "translateX(0)"; }}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, color: "white", marginBottom: "1.5rem", fontSize: "1.0625rem", letterSpacing: "-0.01em" }}>Services</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                {["Root Canal Treatment", "Tooth Surgery", "Teeth Cleaning", "Dental Fillings", "Teeth Whitening", "Dental Implants"].map((s) => (
                  <a
                    key={s}
                    href="#services"
                    onClick={(e) => handleNavClick(e, "#services")}
                    style={{ color: "#94a3b8", fontSize: "0.9375rem", textDecoration: "none", transition: "all 0.2s ease", fontWeight: 500 }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "#2dd4bf"; e.currentTarget.style.transform = "translateX(4px)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "#94a3b8"; e.currentTarget.style.transform = "translateX(0)"; }}
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, color: "white", marginBottom: "1.5rem", fontSize: "1.0625rem", letterSpacing: "-0.01em" }}>Contact</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div style={{ display: "flex", gap: "0.875rem", alignItems: "flex-start" }}>
                  <MapPin size={18} color="#2dd4bf" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span style={{ color: "#94a3b8", fontSize: "0.9375rem", lineHeight: 1.7, fontWeight: 500 }}>
                    Pillar No 92, Attapur Main Rd,<br />Moghal Nagar, Hyderabad - 500006
                  </span>
                </div>
                <div style={{ display: "flex", gap: "0.875rem", alignItems: "center" }}>
                  <Phone size={18} color="#2dd4bf" style={{ flexShrink: 0 }} />
                  <a href="tel:+919247814035" style={{ color: "#94a3b8", fontSize: "0.9375rem", textDecoration: "none", fontWeight: 500, transition: "color 0.2s ease" }} onMouseEnter={e => e.currentTarget.style.color = "white"} onMouseLeave={e => e.currentTarget.style.color = "#94a3b8"}>092478 14035</a>
                </div>
                <div style={{ display: "flex", gap: "0.875rem", alignItems: "center" }}>
                  <Clock size={18} color="#2dd4bf" style={{ flexShrink: 0 }} />
                  <span style={{ color: "#94a3b8", fontSize: "0.9375rem", fontWeight: 500 }}>Open until 9:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            background: "#06101e",
            marginTop: "4rem",
            padding: "1.5rem 0",
            textAlign: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <p style={{ color: "#64748b", fontSize: "0.875rem", fontWeight: 500 }}>
            2025 A-One Dental Clinic, Hyderabad. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 1024px) {
          .hero-grid { gap: 3rem !important; }
        }
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-grid > :nth-child(2) { display: none; }
          #about .hero-grid > :nth-child(2) { display: block; }
          .trust-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1.5rem !important; }
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .why-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .reviews-grid { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .gallery-masonry { grid-template-columns: repeat(2, 1fr) !important; }
          .stat-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .trust-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1rem !important; }
          .services-grid { grid-template-columns: 1fr !important; }
          .why-grid { grid-template-columns: 1fr !important; }
          .gallery-masonry { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .stat-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        .md\\:hidden { display: none; }
        .hidden.md\\:flex { display: none; }
        .hidden.md\\:inline-flex { display: none; }
        @media (min-width: 768px) {
          .md\\:hidden { display: none !important; }
          .hidden.md\\:flex { display: flex !important; }
          .hidden.md\\:inline-flex { display: inline-flex !important; }
        }
      `}</style>
    </div>
  );
}
