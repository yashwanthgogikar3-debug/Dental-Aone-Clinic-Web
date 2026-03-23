import { useEffect, useRef, useState } from "react";
import { Menu, X, Check, Star, Phone, MapPin, Clock, ChevronRight } from "lucide-react";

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
      const offset = 72;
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
          background: "white",
          borderBottom: "1px solid #e2e8f0",
          boxShadow: "0 1px 8px rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
            {/* Logo */}
            <a href="#home" onClick={(e) => handleNavClick(e, "#home")} style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  background: "#1a3c5e",
                  borderRadius: 6,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span style={{ color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1rem", letterSpacing: "-0.5px" }}>A1</span>
              </div>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, color: "#1a3c5e", fontSize: "1rem", lineHeight: 1.2 }}>
                A-One Dental Clinic
              </span>
            </a>

            {/* Center Nav Links */}
            <div className="hidden md:flex" style={{ gap: "2rem", alignItems: "center" }}>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="nav-link"
                  style={{
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    textDecoration: "none",
                    color: activeSection === link.href.replace("#", "") ? "#1a3c5e" : "#64748b",
                    fontFamily: "'Inter', sans-serif",
                    transition: "color 0.15s",
                  }}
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
              style={{ padding: "0.625rem 1.25rem", fontSize: "0.875rem", textDecoration: "none" }}
            >
              Book Appointment
            </a>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}
            >
              {mobileOpen ? <X size={22} color="#1a3c5e" /> : <Menu size={22} color="#1a3c5e" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileOpen && (
            <div style={{ borderTop: "1px solid #e2e8f0", paddingBottom: "1rem" }}>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  style={{
                    display: "block",
                    padding: "0.75rem 0",
                    color: "#334155",
                    textDecoration: "none",
                    fontSize: "0.9375rem",
                    fontWeight: 500,
                    borderBottom: "1px solid #f1f5f9",
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#appointment"
                onClick={(e) => handleNavClick(e, "#appointment")}
                className="btn-teal"
                style={{ display: "inline-flex", marginTop: "0.75rem", padding: "0.625rem 1.25rem", fontSize: "0.9rem", textDecoration: "none" }}
              >
                Book Appointment
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* HERO */}
      <section style={{ paddingTop: 100, paddingBottom: 80, background: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="hero-grid">
            {/* Left content */}
            <div className="reveal">
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: "#f0fdfa",
                  border: "1px solid #ccfbf1",
                  borderRadius: 100,
                  padding: "0.375rem 1rem",
                  marginBottom: "1.5rem",
                }}
              >
                <div style={{ display: "flex", gap: 2 }}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={12} fill="#0d9488" color="#0d9488" />
                  ))}
                </div>
                <span style={{ fontSize: "0.8125rem", color: "#0d9488", fontWeight: 600 }}>4.8 Rated — Attapur, Hyderabad</span>
              </div>

              <h1
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  lineHeight: 1.15,
                  color: "#1a3c5e",
                  marginBottom: "1rem",
                }}
              >
                Quality Dental Care at Affordable Prices
              </h1>

              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: "1.125rem",
                  color: "#0d9488",
                  marginBottom: "1rem",
                }}
              >
                A-One Dental Clinic — Moghal Nagar, Hyderabad
              </p>

              <p style={{ color: "#64748b", lineHeight: 1.75, marginBottom: "2rem", fontSize: "1rem" }}>
                Comprehensive dental treatments delivered with precision and genuine care. Located conveniently on Attapur Main Road, our clinic offers expert dental services at prices accessible to every family in Hyderabad.
              </p>

              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
                <a
                  href="#appointment"
                  onClick={(e) => handleNavClick(e, "#appointment")}
                  className="btn-teal"
                  style={{ padding: "0.75rem 1.5rem", fontSize: "0.9375rem", textDecoration: "none" }}
                >
                  Book Appointment
                </a>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "#services")}
                  className="btn-navy-outline"
                  style={{ padding: "0.75rem 1.5rem", fontSize: "0.9375rem", textDecoration: "none" }}
                >
                  Our Services
                </a>
              </div>

              {/* Stat Boxes */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.75rem" }} className="stat-grid">
                {[
                  { value: "4.8/5", label: "Google Rating" },
                  { value: "12+", label: "Verified Reviews" },
                  { value: "₹150", label: "Starting Fee" },
                  { value: "100%", label: "Painless Treatment" },
                ].map((s) => (
                  <div key={s.label} className="stat-box">
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.25rem", color: "#1a3c5e" }}>{s.value}</div>
                    <div style={{ fontSize: "0.75rem", color: "#64748b", marginTop: 2 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right image */}
            <div className="reveal" style={{ position: "relative" }}>
              <div
                style={{
                  borderRadius: 12,
                  overflow: "hidden",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
                  aspectRatio: "4/5",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=700&auto=format&fit=crop"
                  alt="Dental clinic interior"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              {/* Floating card */}
              <div
                style={{
                  position: "absolute",
                  bottom: 24,
                  left: -24,
                  background: "white",
                  borderRadius: 10,
                  padding: "1rem 1.25rem",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
                  border: "1px solid #e2e8f0",
                  minWidth: 220,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      background: "#f0fdfa",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Check size={18} color="#0d9488" strokeWidth={2.5} />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, color: "#1a3c5e", fontSize: "0.875rem" }}>Experienced Doctor</div>
                    <div style={{ fontSize: "0.75rem", color: "#64748b", marginTop: 2 }}>Root Canal & Surgical Specialist</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0", borderBottom: "1px solid #e2e8f0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "2.5rem 1.5rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2rem" }} className="trust-grid">
            {[
              { title: "Verified Clinic", sub: "Google Certified" },
              { title: "Affordable Pricing", sub: "Transparent Costs" },
              { title: "Experienced Doctor", sub: "Qualified Specialist" },
              { title: "Hygienic Standards", sub: "Sterilized Equipment" },
            ].map((item) => (
              <div key={item.title} className="trust-item reveal">
                <div
                  style={{
                    width: 44,
                    height: 44,
                    background: "#e6faf8",
                    borderRadius: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "0.75rem",
                  }}
                >
                  <Check size={20} color="#0d9488" strokeWidth={2.5} />
                </div>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, color: "#1a3c5e", fontSize: "0.9375rem" }}>{item.title}</div>
                <div style={{ fontSize: "0.8125rem", color: "#64748b", marginTop: 2 }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "6rem 0", background: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }} className="hero-grid">
            <div className="reveal">
              <div
                style={{
                  borderRadius: 12,
                  overflow: "hidden",
                  boxShadow: "0 12px 40px rgba(0,0,0,0.1)",
                  aspectRatio: "4/5",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&auto=format&fit=crop"
                  alt="Dental clinic"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>

            <div className="reveal">
              <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", color: "#0d9488", marginBottom: "0.75rem", textTransform: "uppercase" }}>
                About The Clinic
              </div>
              <h2
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                  color: "#1a3c5e",
                  lineHeight: 1.2,
                  marginBottom: "1.5rem",
                }}
              >
                Trusted Dental Care in Attapur Since Day One
              </h2>
              <p style={{ color: "#64748b", lineHeight: 1.8, marginBottom: "1rem", fontSize: "0.9375rem" }}>
                A-One Dental Clinic has been serving the Moghal Nagar and Attapur community with comprehensive dental care that combines clinical expertise with patient-first values.
              </p>
              <p style={{ color: "#64748b", lineHeight: 1.8, marginBottom: "1rem", fontSize: "0.9375rem" }}>
                Our experienced dentist is known for a gentle, methodical approach — taking time to explain every procedure clearly and ensuring patients feel comfortable throughout their visit. Our clinic follows strict sterilization protocols and uses modern dental equipment for accurate diagnosis and effective treatment.
              </p>
              <p style={{ color: "#64748b", lineHeight: 1.8, marginBottom: "2rem", fontSize: "0.9375rem" }}>
                Conveniently located beside Rise Hospital on Attapur Main Road, we are easily accessible from Attapur, Rajendra Nagar, Langerhouse and surrounding areas.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {[
                  "Root Canal & Surgical Treatments",
                  "Transparent Pricing — No Hidden Costs",
                  "Modern Equipment & Sterilization",
                  "All Age Groups Welcome",
                ].map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        background: "#e6faf8",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Check size={13} color="#0d9488" strokeWidth={3} />
                    </div>
                    <span style={{ color: "#334155", fontSize: "0.9375rem", fontWeight: 500 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "6rem 0", background: "#f8fafc" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }} className="reveal">
            <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", color: "#0d9488", marginBottom: "0.75rem", textTransform: "uppercase" }}>
              Clinical Services
            </div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                color: "#1a3c5e",
                marginBottom: "0.75rem",
              }}
            >
              Comprehensive Dental Treatments
            </h2>
            <p style={{ color: "#64748b", fontSize: "1rem", maxWidth: 500, margin: "0 auto" }}>
              From routine checkups to advanced surgical procedures — all under one roof
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.25rem" }} className="services-grid">
            {SERVICES.map((s) => (
              <div key={s.title} className="service-card reveal" style={{ padding: "1.5rem" }}>
                <h3
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.9375rem",
                    color: "#1a3c5e",
                    marginBottom: "0.5rem",
                  }}
                >
                  {s.title}
                </h3>
                <p style={{ fontSize: "0.8125rem", color: "#64748b", lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section style={{ padding: "6rem 0", background: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }} className="reveal">
            <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", color: "#0d9488", marginBottom: "0.75rem", textTransform: "uppercase" }}>
              Why Choose Us
            </div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                color: "#1a3c5e",
              }}
            >
              What Sets Us Apart
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.5rem" }} className="why-grid">
            {[
              {
                title: "Experienced Doctor",
                desc: "Qualified dental surgeon with expertise in root canal and oral surgical procedures",
              },
              {
                title: "Affordable Treatment",
                desc: "Quality dental care at prices accessible to every family — no compromise on standards",
              },
              {
                title: "Prime Location",
                desc: "Easily accessible on Attapur Main Road beside Rise Hospital, Moghal Nagar",
              },
              {
                title: "Patient Comfort",
                desc: "Gentle approach, clear communication and a welcoming clinic environment",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="reveal"
                style={{
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: 10,
                  padding: "2rem 1.5rem",
                  transition: "box-shadow 0.2s",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 4,
                    background: "#0d9488",
                    borderRadius: 100,
                    marginBottom: "1.5rem",
                  }}
                />
                <h3
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: "1rem",
                    color: "#1a3c5e",
                    marginBottom: "0.75rem",
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.875rem", color: "#64748b", lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" style={{ padding: "6rem 0", background: "#f8fafc" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }} className="reveal">
            <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", color: "#0d9488", marginBottom: "0.75rem", textTransform: "uppercase" }}>
              Our Facility
            </div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                color: "#1a3c5e",
              }}
            >
              Inside A-One Dental Clinic
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gridTemplateRows: "auto",
              gap: "1rem",
            }}
            className="gallery-masonry"
          >
            {GALLERY_IMAGES.map((img, i) => (
              <div
                key={i}
                className="gallery-img reveal"
                style={{
                  borderRadius: 10,
                  overflow: "hidden",
                  gridRow: img.tall ? "span 2" : "span 1",
                  height: img.tall ? 500 : 240,
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                }}
              >
                <img
                  src={img.url}
                  alt={`Clinic photo ${i + 1}`}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" style={{ padding: "6rem 0", background: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }} className="reveal">
            <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", color: "#0d9488", marginBottom: "0.75rem", textTransform: "uppercase" }}>
              Patient Testimonials
            </div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                color: "#1a3c5e",
              }}
            >
              What Our Patients Say
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }} className="reviews-grid">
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
                className="reveal"
                style={{
                  background: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: 10,
                  padding: "2rem",
                  boxShadow: "0 1px 8px rgba(0,0,0,0.04)",
                }}
              >
                <div style={{ display: "flex", gap: 3, marginBottom: "1.25rem" }}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={16} fill="#0d9488" color="#0d9488" />
                  ))}
                </div>
                <p style={{ color: "#334155", lineHeight: 1.75, fontSize: "0.9375rem", marginBottom: "1.5rem", fontStyle: "italic" }}>
                  "{r.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      background: "#1a3c5e",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <span style={{ color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.875rem" }}>{r.initials}</span>
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, color: "#1a3c5e", fontSize: "0.9rem" }}>{r.name}</div>
                    <div style={{ fontSize: "0.8125rem", color: "#64748b" }}>{r.service}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPOINTMENT FORM */}
      <section id="appointment" style={{ padding: "6rem 0", background: "#1a3c5e" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }} className="hero-grid">
            {/* Left - Clinic Info */}
            <div className="reveal">
              <h2
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                  color: "white",
                  lineHeight: 1.2,
                  marginBottom: "1rem",
                }}
              >
                Schedule Your Visit
              </h2>
              <p style={{ color: "#94a3b8", lineHeight: 1.7, marginBottom: "2rem", fontSize: "0.9375rem" }}>
                Book your appointment at A-One Dental Clinic. Walk-ins also welcome during clinic hours.
              </p>

              {/* Hours card */}
              <div
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 10,
                  padding: "1.5rem",
                  marginBottom: "1.25rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "1rem" }}>
                  <Clock size={18} color="#0d9488" />
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, color: "white", fontSize: "0.9375rem" }}>Clinic Hours</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem" }}>
                    <span style={{ color: "#94a3b8" }}>Monday — Saturday</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem" }}>
                    <span style={{ color: "#cbd5e1" }}>Morning</span>
                    <span style={{ color: "white", fontWeight: 500 }}>10:00 AM — 2:00 PM</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem" }}>
                    <span style={{ color: "#cbd5e1" }}>Evening</span>
                    <span style={{ color: "white", fontWeight: 500 }}>4:00 PM — 9:00 PM</span>
                  </div>
                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "0.5rem", marginTop: "0.25rem", display: "flex", justifyContent: "space-between", fontSize: "0.875rem" }}>
                    <span style={{ color: "#94a3b8" }}>Sunday</span>
                    <span style={{ color: "white", fontWeight: 500 }}>By Appointment</span>
                  </div>
                </div>
              </div>

              {/* Contact card */}
              <div
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 10,
                  padding: "1.5rem",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <div style={{ width: 36, height: 36, background: "#0d9488", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Phone size={16} color="white" />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "#94a3b8" }}>Phone</div>
                      <a href="tel:+919247814035" style={{ color: "white", fontWeight: 600, fontSize: "0.9375rem", textDecoration: "none" }}>092478 14035</a>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                    <div style={{ width: 36, height: 36, background: "#0d9488", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <MapPin size={16} color="white" />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "#94a3b8" }}>Address</div>
                      <div style={{ color: "white", fontWeight: 500, fontSize: "0.875rem", lineHeight: 1.6 }}>Pillar No 92, Attapur Main Rd,<br />Moghal Nagar, Hyderabad - 500006</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Form */}
            <div className="reveal">
              <div
                style={{
                  background: "white",
                  borderRadius: 12,
                  padding: "2rem",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700,
                    color: "#1a3c5e",
                    marginBottom: "1.5rem",
                    fontSize: "1.125rem",
                  }}
                >
                  Book Your Appointment
                </h3>
                <form onSubmit={handleFormSubmit}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <div>
                      <label style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#334155", display: "block", marginBottom: "0.375rem" }}>Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "0.625rem 0.875rem",
                          border: "1px solid #e2e8f0",
                          borderRadius: 6,
                          fontSize: "0.9rem",
                          color: "#334155",
                          outline: "none",
                          fontFamily: "'Inter', sans-serif",
                          transition: "border-color 0.15s",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "#0d9488")}
                        onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#334155", display: "block", marginBottom: "0.375rem" }}>Phone Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="Your phone number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "0.625rem 0.875rem",
                          border: "1px solid #e2e8f0",
                          borderRadius: 6,
                          fontSize: "0.9rem",
                          color: "#334155",
                          outline: "none",
                          fontFamily: "'Inter', sans-serif",
                          transition: "border-color 0.15s",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "#0d9488")}
                        onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#334155", display: "block", marginBottom: "0.375rem" }}>Service Required</label>
                      <select
                        required
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "0.625rem 0.875rem",
                          border: "1px solid #e2e8f0",
                          borderRadius: 6,
                          fontSize: "0.9rem",
                          color: formData.service ? "#334155" : "#94a3b8",
                          outline: "none",
                          fontFamily: "'Inter', sans-serif",
                          background: "white",
                          cursor: "pointer",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "#0d9488")}
                        onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                      >
                        <option value="">Select a service</option>
                        {SERVICES.map((s) => (
                          <option key={s.title} value={s.title}>{s.title}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#334155", display: "block", marginBottom: "0.375rem" }}>Preferred Date</label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "0.625rem 0.875rem",
                          border: "1px solid #e2e8f0",
                          borderRadius: 6,
                          fontSize: "0.9rem",
                          color: "#334155",
                          outline: "none",
                          fontFamily: "'Inter', sans-serif",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "#0d9488")}
                        onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#334155", display: "block", marginBottom: "0.375rem" }}>Message / Concern</label>
                      <textarea
                        rows={3}
                        placeholder="Describe your concern or any specific requirements..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "0.625rem 0.875rem",
                          border: "1px solid #e2e8f0",
                          borderRadius: 6,
                          fontSize: "0.9rem",
                          color: "#334155",
                          outline: "none",
                          fontFamily: "'Inter', sans-serif",
                          resize: "vertical",
                          minHeight: 90,
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "#0d9488")}
                        onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-teal"
                      style={{
                        width: "100%",
                        padding: "0.875rem",
                        fontSize: "0.9375rem",
                        border: "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.5rem",
                        marginTop: "0.5rem",
                      }}
                    >
                      Confirm Appointment via WhatsApp
                    </button>
                    <p style={{ fontSize: "0.75rem", color: "#94a3b8", textAlign: "center" }}>
                      This will open WhatsApp with your appointment details pre-filled.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & MAP */}
      <section id="contact" style={{ padding: "6rem 0", background: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }} className="reveal">
            <div style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", color: "#0d9488", marginBottom: "0.75rem", textTransform: "uppercase" }}>
              Find Us
            </div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                color: "#1a3c5e",
              }}
            >
              Visit Our Clinic
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "2.5rem", alignItems: "start" }} className="contact-grid">
            <div className="reveal">
              <div
                style={{
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: 12,
                  padding: "2rem",
                }}
              >
                <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, color: "#1a3c5e", marginBottom: "1.5rem", fontSize: "1.0625rem" }}>
                  Contact Details
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <div style={{ display: "flex", gap: "0.875rem", alignItems: "flex-start" }}>
                    <div style={{ width: 38, height: 38, background: "#e6faf8", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <MapPin size={18} color="#0d9488" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: "#1a3c5e", fontSize: "0.875rem", marginBottom: 2 }}>Address</div>
                      <div style={{ color: "#64748b", fontSize: "0.875rem", lineHeight: 1.6 }}>
                        Pillar No 92, Opp Kinara Grand,<br />
                        Attapur Main Road, Besides Rise Hospital,<br />
                        Moghal Nagar, Hyderabad - 500006
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "0.875rem", alignItems: "center" }}>
                    <div style={{ width: 38, height: 38, background: "#e6faf8", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Phone size={18} color="#0d9488" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: "#1a3c5e", fontSize: "0.875rem", marginBottom: 2 }}>Phone</div>
                      <a href="tel:+919247814035" style={{ color: "#64748b", fontSize: "0.875rem", textDecoration: "none" }}>092478 14035</a>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "0.875rem", alignItems: "center" }}>
                    <div style={{ width: 38, height: 38, background: "#e6faf8", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Clock size={18} color="#0d9488" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, color: "#1a3c5e", fontSize: "0.875rem", marginBottom: 2 }}>Open Until</div>
                      <div style={{ color: "#64748b", fontSize: "0.875rem" }}>9:00 PM (Mon—Sat)</div>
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
                    marginTop: "1.75rem",
                    padding: "0.75rem 1.25rem",
                    textDecoration: "none",
                    fontSize: "0.9rem",
                  }}
                >
                  Get Directions
                  <ChevronRight size={16} />
                </a>
              </div>
            </div>

            <div className="reveal" style={{ borderRadius: 12, overflow: "hidden", height: 420, boxShadow: "0 4px 20px rgba(0,0,0,0.08)", border: "1px solid #e2e8f0" }}>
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
      <footer style={{ background: "#0f2640", color: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "4rem 1.5rem 0" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.5fr", gap: "3rem" }} className="footer-grid">
            {/* Brand */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                <div style={{ width: 40, height: 40, background: "#0d9488", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ color: "white", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "0.9375rem" }}>A1</span>
                </div>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, color: "white", fontSize: "1rem" }}>A-One Dental Clinic</span>
              </div>
              <p style={{ color: "#94a3b8", fontSize: "0.875rem", lineHeight: 1.7, maxWidth: 280 }}>
                Quality dental care at affordable prices for every family in Hyderabad. Serving Moghal Nagar and Attapur with expert, compassionate dental services.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, color: "white", marginBottom: "1rem", fontSize: "0.9375rem" }}>Quick Links</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                {["Home", "About", "Services", "Gallery", "Reviews", "Contact"].map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    onClick={(e) => handleNavClick(e, `#${link.toLowerCase()}`)}
                    style={{ color: "#94a3b8", fontSize: "0.875rem", textDecoration: "none", transition: "color 0.15s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#0d9488")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#94a3b8")}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, color: "white", marginBottom: "1rem", fontSize: "0.9375rem" }}>Services</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                {["Root Canal Treatment", "Tooth Surgery", "Teeth Cleaning", "Dental Fillings", "Teeth Whitening", "Dental Implants"].map((s) => (
                  <a
                    key={s}
                    href="#services"
                    onClick={(e) => handleNavClick(e, "#services")}
                    style={{ color: "#94a3b8", fontSize: "0.875rem", textDecoration: "none", transition: "color 0.15s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#0d9488")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#94a3b8")}
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, color: "white", marginBottom: "1rem", fontSize: "0.9375rem" }}>Contact</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div style={{ display: "flex", gap: "0.625rem", alignItems: "flex-start" }}>
                  <MapPin size={16} color="#0d9488" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span style={{ color: "#94a3b8", fontSize: "0.875rem", lineHeight: 1.6 }}>
                    Pillar No 92, Attapur Main Rd,<br />Moghal Nagar, Hyderabad - 500006
                  </span>
                </div>
                <div style={{ display: "flex", gap: "0.625rem", alignItems: "center" }}>
                  <Phone size={16} color="#0d9488" style={{ flexShrink: 0 }} />
                  <a href="tel:+919247814035" style={{ color: "#94a3b8", fontSize: "0.875rem", textDecoration: "none" }}>092478 14035</a>
                </div>
                <div style={{ display: "flex", gap: "0.625rem", alignItems: "center" }}>
                  <Clock size={16} color="#0d9488" style={{ flexShrink: 0 }} />
                  <span style={{ color: "#94a3b8", fontSize: "0.875rem" }}>Open until 9:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.08)",
              marginTop: "3rem",
              padding: "1.25rem 0",
              textAlign: "center",
            }}
          >
            <p style={{ color: "#64748b", fontSize: "0.8125rem" }}>
              2025 A-One Dental Clinic, Hyderabad. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-grid > :nth-child(2) { display: none; }
          .trust-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .why-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .reviews-grid { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .gallery-masonry { grid-template-columns: repeat(2, 1fr) !important; }
          .stat-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .trust-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .services-grid { grid-template-columns: 1fr !important; }
          .why-grid { grid-template-columns: 1fr !important; }
          .gallery-masonry { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr !important; }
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
