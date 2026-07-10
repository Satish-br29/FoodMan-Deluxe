import { Link } from "react-router-dom";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

/* ── Social icon meta ──────────────────────────────────── */
const socials = [
  { Icon: FaFacebookF,  href: "#", label: "Facebook",  hoverColor: "#1877f2" },
  { Icon: FaTwitter,    href: "#", label: "Twitter",   hoverColor: "#1da1f2" },
  { Icon: FaInstagram,  href: "#", label: "Instagram", hoverColor: "#e1306c" },
  { Icon: FaLinkedinIn, href: "#", label: "LinkedIn",  hoverColor: "#0a66c2" },
];

/* ── Nav links data ────────────────────────────────────── */
const quickLinks = [
  { label: "Home",        path: "/" },
  { label: "Menu",        path: "/menu" },
  { label: "Dine Out",    path: "/dine-out" },
  { label: "My Orders",   path: "/orders" },
  { label: "My Bookings", path: "/dine-out" },
];

const categories = ["Biryani", "Pizza", "Burger", "Chinese", "North Indian", "Desserts"];

const contactItems = [
  {
    Icon: HiOutlineLocationMarker,
    text: "42 MG Road, Koramangala,\nBangalore, Karnataka 560001",
    multiline: true,
  },
  { Icon: HiOutlinePhone, text: "+91 98765 43210" },
  { Icon: HiOutlineMail,  text: "hello@foodmandeluxe.com" },
];

/* ── Sub-components ────────────────────────────────────── */

/** Column header with a small accent underline */
const ColHeader = ({ children }) => (
  <h4
    style={{
      fontSize: "0.95rem",
      fontWeight: 700,
      marginBottom: "1.5rem",
      color: "#f0f0fa",
      letterSpacing: "-0.01em",
      position: "relative",
      display: "inline-block",
      paddingBottom: "0.5rem",
    }}
  >
    {children}
    <span
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: "28px",
        height: "2px",
        borderRadius: "2px",
        background: "linear-gradient(90deg, #ff6b35, #f7c948)",
      }}
    />
  </h4>
);

/** Animated footer link with arrow slide-in effect */
const FooterLink = ({ to, children }) => (
  <Link
    to={to}
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: "0",
      color: "var(--color-text-muted)",
      textDecoration: "none",
      fontSize: "0.9rem",
      lineHeight: 1.6,
      transition: "color 0.25s ease, gap 0.25s ease",
      overflow: "hidden",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.color = "var(--color-primary)";
      e.currentTarget.style.gap = "0.4rem";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.color = "var(--color-text-muted)";
      e.currentTarget.style.gap = "0";
    }}
  >
    <span
      style={{
        display: "inline-block",
        width: "0",
        overflow: "hidden",
        transition: "width 0.25s ease",
        color: "var(--color-primary)",
        fontSize: "0.75rem",
      }}
      ref={(el) => {
        if (!el) return;
        const parent = el.parentElement;
        parent._arrowEl = el;
        const onIn  = () => (el.style.width = "10px");
        const onOut = () => (el.style.width = "0px");
        parent.addEventListener("mouseenter", onIn);
        parent.addEventListener("mouseleave", onOut);
      }}
    >
      ›
    </span>
    {children}
  </Link>
);

/* ── Main Footer ───────────────────────────────────────── */
const Footer = () => {
  return (
    <footer
      style={{
        position: "relative",
        background: "linear-gradient(180deg, rgba(15,15,35,0.0) 0%, rgba(15,15,35,1) 100%), var(--color-secondary)",
        marginTop: "4rem",
        overflow: "hidden",
      }}
    >
      {/* Glassmorphism top border with dual glow */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,107,53,0.5) 30%, rgba(247,201,72,0.4) 60%, transparent 100%)",
        }}
      />

      {/* Subtle ambient glow blobs */}
      <div
        style={{
          position: "absolute",
          bottom: "-60px",
          left: "-80px",
          width: "320px",
          height: "320px",
          background: "radial-gradient(circle, rgba(255,107,53,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "40px",
          right: "-60px",
          width: "260px",
          height: "260px",
          background: "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Main grid */}
      <div
        className="page-container"
        style={{
          position: "relative",
          zIndex: 1,
          paddingTop: "3.5rem",
          paddingBottom: "2.5rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: "2.5rem",
        }}
      >
        {/* ── Brand Column ── */}
        <div style={{ maxWidth: "300px" }}>
          {/* Brand name with premium gradient */}
          <div style={{ marginBottom: "1.1rem" }}>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.65rem",
                fontWeight: 800,
                background: "linear-gradient(135deg, #ff6b35 0%, #f7c948 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: "-0.03em",
              }}
            >
              FoodMan
            </span>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.65rem",
                fontWeight: 300,
                color: "rgba(240,240,250,0.55)",
                letterSpacing: "-0.02em",
                marginLeft: "0.35rem",
              }}
            >
              Deluxe
            </span>
          </div>

          <p
            style={{
              color: "var(--color-text-muted)",
              fontSize: "0.875rem",
              lineHeight: 1.8,
            }}
          >
            Your premium food ordering and restaurant table reservation
            platform. Enjoy the finest cuisine delivered right to your
            doorstep.
          </p>

          {/* Social Icons */}
          <div style={{ display: "flex", gap: "0.65rem", marginTop: "1.6rem" }}>
            {socials.map(({ Icon, href, label, hoverColor }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--color-text-muted)",
                  transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
                  textDecoration: "none",
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = hoverColor;
                  e.currentTarget.style.color = "white";
                  e.currentTarget.style.borderColor = hoverColor;
                  e.currentTarget.style.transform = "translateY(-3px) scale(1.1)";
                  e.currentTarget.style.boxShadow = `0 8px 20px ${hoverColor}55`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.color = "var(--color-text-muted)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <Icon size={13} />
              </a>
            ))}
          </div>
        </div>

        {/* ── Quick Links ── */}
        <div>
          <ColHeader>Quick Links</ColHeader>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {quickLinks.map((link) => (
              <FooterLink key={link.label} to={link.path}>
                {link.label}
              </FooterLink>
            ))}
          </div>
        </div>

        {/* ── Categories ── */}
        <div>
          <ColHeader>Popular Categories</ColHeader>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {categories.map((cat) => (
              <FooterLink key={cat} to={`/menu?category=${cat}`}>
                {cat}
              </FooterLink>
            ))}
          </div>
        </div>

        {/* ── Get in Touch ── */}
        <div>
          <ColHeader>Get in Touch</ColHeader>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
            {contactItems.map(({ Icon, text, multiline }) => (
              <div
                key={text}
                style={{ display: "flex", alignItems: multiline ? "flex-start" : "center", gap: "0.75rem" }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: "rgba(255,107,53,0.1)",
                    border: "1px solid rgba(255,107,53,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: multiline ? "2px" : 0,
                  }}
                >
                  <Icon style={{ color: "var(--color-primary)", fontSize: "1rem" }} />
                </div>
                <span
                  style={{
                    color: "var(--color-text-muted)",
                    fontSize: "0.875rem",
                    lineHeight: 1.65,
                    whiteSpace: multiline ? "pre-line" : "normal",
                  }}
                >
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Copyright Bar ── */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Glass separator line */}
        <div
          style={{
            height: "1px",
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 20%, rgba(255,255,255,0.08) 80%, transparent 100%)",
            marginLeft: "1.5rem",
            marginRight: "1.5rem",
          }}
        />

        <div
          className="page-container"
          style={{
            padding: "1.4rem 1.5rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
          }}
        >
          <p style={{ color: "rgba(148,148,184,0.6)", fontSize: "0.8rem" }}>
            © {new Date().getFullYear()}{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #ff6b35, #f7c948)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontWeight: 600,
              }}
            >
              FoodMan Deluxe
            </span>
            . All rights reserved.
          </p>
          <p style={{ color: "rgba(148,148,184,0.4)", fontSize: "0.78rem" }}>
            Made with ❤️ in Bangalore, India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
