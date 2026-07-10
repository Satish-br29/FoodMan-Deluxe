import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllFood } from "../utils/api";
import FoodCard from "../components/FoodCard";

import phoneA from "../assets/phoneA.png";
import phoneB from "../assets/phoneB.png";
import phoneC from "../assets/phoneC.png";

import {
  HiOutlineArrowRight,
  HiOutlineStar,
  HiOutlineClock,
  HiOutlineTruck,
  HiOutlineShieldCheck,
  HiOutlineSearch,
  HiOutlineSupport,
} from "react-icons/hi";
import { useNavigate } from "react-router-dom";

import { GiNoodles, GiPizzaSlice, GiHamburger, GiCupcake, GiCoffeeCup, GiRiceCooker, } from "react-icons/gi";


const categories = [
  { name: "Biryani", icon: GiRiceCooker, color: "#f59e0b" },
  { name: "Pizza", icon: GiPizzaSlice, color: "#ef4444" },
  { name: "Burger", icon: GiHamburger, color: "#22c55e" },
  { name: "Chinese", icon: GiNoodles, color: "#8b5cf6" },
  { name: "Desserts", icon: GiCupcake, color: "#ec4899" },
  { name: "Beverages", icon: GiCoffeeCup, color: "#06b6d4" },
  { name: "Thali", icon: GiRiceCooker, color: "#d97706" },
  { name: "Rolls", icon: GiHamburger, color: "#e11d48" },
  { name: "South Indian", icon: GiNoodles, color: "#0ea5e9" },
  { name: "Cakes", icon: GiCupcake, color: "#a21caf" },
];

const restaurants = [
  {
    name: "Paradise Biryani",
    cuisine: "Biryani, North Indian",
    rating: 4.5,
    time: "30-35 min",
    offer: "20% OFF",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80",
  },
  {
    name: "Pizza Hub",
    cuisine: "Pizza, Italian",
    rating: 4.3,
    time: "20-30 min",
    offer: "Buy 1 Get 1",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80",
  },
  {
    name: "Punjab Grill",
    cuisine: "North Indian, Mughlai",
    rating: 4.8,
    time: "30-40 min",
    offer: "25% OFF",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&q=80",
  },
  {
    name: "Wok Express",
    cuisine: "Chinese, Thai",
    rating: 4.2,
    time: "20-30 min",
    offer: "Free Delivery",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&q=80",
  },
];

const HomePage = () => {
  const [featuredFood, setFeaturedFood] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const promos = [
  { code: "DELUXENEW", title: "66% OFF UPTO ₹126", desc: "On your first order", color: "#ff6b35" },
  { code: "FREEDEL", title: "FREE DELIVERY", desc: "On orders above ₹499", color: "#22c55e" },
  { code: "PARTY50", title: "₹150 OFF", desc: "On orders above ₹999", color: "#8b5cf6" },
  { code: "WELCOME10", title: "10% OFF", desc: "Welcome discount for new users", color: "#ff4081" },
];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/menu?search=${searchQuery.trim()}`);
    }
  };

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const { data } = await getAllFood({ sort: "rating" });
        setFeaturedFood(data.data.slice(0, 8));
      } catch {
        // Use empty fallback
      } finally {
        setLoading(false);
      }
    };
    fetchFood();
  }, []);

  return (
    <div style={{ background: "#0c0c0c", minHeight: "100vh" }}>


  
      {/* ── Hero Section ──────────────────────────── */}
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          padding: "0",
          background: "#0c0c0c",
        }}
      >
        {/* Background — deep radial glow matching the image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 70% 70% at 65% 55%, rgba(180,70,10,0.55) 0%, rgba(120,40,5,0.30) 35%, transparent 70%)",
            zIndex: 0,
          }}
        />
        {/* Extra subtle top-left glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 40% 40% at 10% 30%, rgba(255,120,40,0.07) 0%, transparent 60%)",
            zIndex: 0,
          }}
        />

        <div
          className="page-container"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
            alignItems: "center",
            position: "relative",
            zIndex: 2,
            width: "100%",
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 2rem",
            minHeight: "100vh",
          }}
        >
          {/* ── Left: Text content ── */}
          <div className="animate-fade-in-up" style={{ paddingTop: "1.5rem" }}>
            <h1
              style={{
                fontFamily: "var(--font-display, 'Georgia', serif)",
                fontSize: "clamp(2.8rem, 5vw, 4.2rem)",
                fontWeight: 900,
                lineHeight: 1.08,
                marginBottom: "1rem",
                letterSpacing: "-0.02em",
                color: "#ffffff",
              }}
            >
              Craving Something{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #ff6b35 20%, #f7c948 90%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Delicious?
              </span>
            </h1>

            <p
              style={{
                fontSize: "1.05rem",
                lineHeight: 1.75,
                color: "rgba(255,255,255,0.55)",
                maxWidth: "500px",
                marginBottom: "1.75rem",
              }}
            >
              Discover the best restaurants, order your favorite meals, and book
              tables — all in one premium experience.
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleSearch}
              style={{
                position: "relative",
                maxWidth: "500px",
                marginBottom: "1.75rem",
              }}
            >
              <HiOutlineSearch
                style={{
                  position: "absolute",
                  left: "1.1rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "rgba(255,255,255,0.4)",
                  fontSize: "1.25rem",
                  zIndex: 2,
                  pointerEvents: "none",
                }}
              />
              <input
                type="text"
                placeholder="Search for biryani, pizza or restaurants..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="hero-search-input"
                style={{
                  width: "100%",
                  padding: "1rem 7rem 1rem 3rem",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#fff",
                  fontSize: "0.9rem",
                  outline: "none",
                  boxSizing: "border-box",
                  backdropFilter: "blur(10px)",
                  transition: "border-color 0.3s, background 0.3s",
                }}
              />
              <button
                type="submit"
                className="hero-search-btn"
                style={{
                  position: "absolute",
                  right: "0.4rem",
                  top: "0.4rem",
                  bottom: "0.4rem",
                  padding: "0 1.2rem",
                  borderRadius: "8px",
                  fontSize: "0.85rem",
                  background: "rgba(255,255,255,0.10)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#ff6b35";
                  e.currentTarget.style.borderColor = "#ff6b35";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.10)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
                }}
              >
                Search
              </button>
            </form>

            {/* CTA Buttons */}
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
              <Link
                to="/menu"
                style={{
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.85rem 1.8rem",
                  borderRadius: "10px",
                  background: "#ff6b35",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  transition: "all 0.25s ease",
                  boxShadow: "0 6px 24px rgba(255,107,53,0.35)",
                  letterSpacing: "0.01em",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#e85c25";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(255,107,53,0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#ff6b35";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 6px 24px rgba(255,107,53,0.35)";
                }}
              >
                Explore Menu <HiOutlineArrowRight />
              </Link>
              <Link
                to="/dine-out"
                style={{
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.85rem 1.8rem",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.06)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  border: "1px solid rgba(255,255,255,0.18)",
                  transition: "all 0.25s ease",
                  backdropFilter: "blur(8px)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.12)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Book a Table
              </Link>
            </div>

            {/* Stats */}
            <div style={{ display: "flex", gap: "2.5rem", flexWrap: "wrap" }}>
              {[
                { value: "500+", label: "Restaurants" },
                { value: "10K+", label: "Happy Customers" },
                { value: "50K+", label: "Orders Delivered" },
              ].map((stat, i) => (
                <div key={stat.label} style={{ display: "flex", flexDirection: "column", gap: "0.1rem" }}>
                  <span
                    style={{
                      fontSize: "1.9rem",
                      fontWeight: 900,
                      color: "#fff",
                      lineHeight: 1,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {stat.value}
                  </span>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      color: "rgba(255,255,255,0.45)",
                      fontWeight: 500,
                    }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: 3-Phone Showcase ── */}
          <div
            className="hero-phones-wrapper"
            style={{
              position: "relative",
              width: "100%",
              height: "100vh",
              maxHeight: "700px",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
            }}
          >
            {/* Warm ambient glow behind phones */}
            <div
              style={{
                position: "absolute",
                bottom: "5%",
                left: "50%",
                transform: "translateX(-50%)",
                width: "500px",
                height: "500px",
                background:
                  "radial-gradient(circle, rgba(255,120,40,0.28) 0%, rgba(200,60,10,0.12) 40%, transparent 70%)",
                borderRadius: "50%",
                pointerEvents: "none",
                zIndex: 0,
                filter: "blur(10px)",
              }}
            />

            {/* Left Phone — tilted left, partially visible */}
            <div
              style={{
                position: "absolute",
                left: "0%",
                bottom: "0",
                zIndex: 2,
                width: "46%",
                maxWidth: "230px",
                animation: "floatLeft 5.2s ease-in-out infinite",
                transformOrigin: "bottom center",
              }}
            >
              <img
                src={phoneA}
                alt="App Screen Left"
                style={{
                  width: "auto",
                  height: "auto",
                  objectFit: "contain",
                  transform: "rotate(-10deg)",
                  filter: "drop-shadow(0 30px 50px rgba(0,0,0,0.7)) brightness(0.92)",
                  display: "block",
                }}
              />
            </div>

            {/* Right Phone — tilted right, partially visible */}
            <div
              style={{
                position: "absolute",
                right: "0%",
                bottom: "0",
                zIndex: 2,
                width: "46%",
                maxWidth: "230px",
                animation: "floatRight 5.8s ease-in-out infinite",
                transformOrigin: "bottom center",
              }}
            >
              <img
                src={phoneC}
                alt="App Screen Right"
                style={{
                  width: "auto",
                  height: "auto",
                  objectFit: "contain",
                  transform: "rotate(10deg)",
                  filter: "drop-shadow(0 30px 50px rgba(0,0,0,0.7)) brightness(0.92)",
                  display: "block",
                }}
              />
            </div>

            {/* Center Phone — largest, straight up, in front */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                bottom: "0",
                transform: "translateX(-50%)",
                zIndex: 4,
                width: "58%",
                maxWidth: "300px",
                animation: "floatCenter 4.5s ease-in-out infinite",
              }}
            >
              <img
                src={phoneB}
                alt="App Screen Center"
                style={{
                  width: "300px",
                  height: "auto",
                  objectFit: "contain",
                  filter:
                    "drop-shadow(0 40px 70px rgba(0,0,0,0.75)) drop-shadow(0 0 30px rgba(255,100,30,0.2))",
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>

        <style>{`
          /* ─ Floating keyframes ─ */
          @keyframes floatCenter {
            0%   { transform: translateX(-50%) translateY(0px); }
            50%  { transform: translateX(-50%) translateY(-18px); }
            100% { transform: translateX(-50%) translateY(0px); }
          }
          @keyframes floatLeft {
            0%   { transform: rotate(-10deg) translateY(0px); }
            50%  { transform: rotate(-10deg) translateY(-12px); }
            100% { transform: rotate(-10deg) translateY(0px); }
          }
          @keyframes floatRight {
            0%   { transform: rotate(10deg) translateY(0px); }
            50%  { transform: rotate(10deg) translateY(-12px); }
            100% { transform: rotate(10deg) translateY(0px); }
          }

          /* ─ Search input focus ─ */
          .hero-search-input:focus {
            border-color: rgba(255,107,53,0.6) !important;
            background: rgba(255,255,255,0.09) !important;
          }

          /* ─ Responsive ─ */
          @media (max-width: 1024px) {
            .hero-phones-wrapper { max-height: 580px !important; }
          }
          @media (max-width: 768px) {
            .page-container {
              grid-template-columns: 1fr !important;
              text-align: center;
              padding: 6rem 1.5rem 2rem !important;
            }
            .hero-phones-wrapper {
              height: 380px !important;
              max-height: 380px !important;
              margin-top: 1rem;
            }
          }

          /* ─ Shimmer skeleton ─ */
          @keyframes shimmer {
            0%   { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
        `}</style>
      </section>

      {/* ── Promotional Banners ────────────────────── */}
      <section
        className="page-container"
        style={{ marginTop: "3rem", marginBottom: "4rem", position: "relative", zIndex: 10 }}
      >
        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            overflowX: "auto",
            padding: "1rem 0.5rem",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
          className="no-scrollbar"
        >
          {promos.map((promo) => (
            <div
              key={promo.code}
              style={{
                flex: "0 0 320px",
                padding: "1.5rem",
                borderRadius: "20px",
                background: `linear-gradient(135deg, ${promo.color}20, ${promo.color}05)`,
                border: `1px dashed ${promo.color}40`,
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "12px",
                  background: promo.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontWeight: 900,
                  fontSize: "1.2rem",
                  flexShrink: 0,
                }}
              >
                %
              </div>
              <div>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 800, marginBottom: "0.2rem", color: "#fff" }}>
                  {promo.title}
                </h4>
                <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.5)" }}>{promo.desc}</p>
                <span
                  style={{
                    display: "inline-block",
                    marginTop: "0.5rem",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    color: promo.color,
                    textTransform: "uppercase",
                  }}
                >
                  Use Code: {promo.code}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── What's on your mind ────────────────────── */}
      <section className="page-container" style={{ marginBottom: "5rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "2rem",
          }}
        >
          <div>
            <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
              What's on your mind?
            </h2>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>
              Discover the best foods from top categories
            </p>
          </div>
          <Link
            to="/menu"
            style={{ color: "#ff6b35", fontWeight: 600, textDecoration: "none", fontSize: "0.9rem" }}
          >
            View all items
          </Link>
        </div>

        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            overflowX: "auto",
            padding: "1rem 0.5rem",
            scrollbarWidth: "none",
          }}
          className="no-scrollbar"
        >
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/menu?category=${cat.name}`}
              className="animate-fade-in-up"
              style={{
                textDecoration: "none",
                flex: "0 0 130px",
                textAlign: "center",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              <div
                className="category-circle"
                style={{
                  width: "110px",
                  height: "110px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 0.9rem",
                  transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                }}
              >
                <cat.icon style={{ fontSize: "2.8rem", color: cat.color }} />
              </div>
              <p style={{ fontWeight: 700, fontSize: "0.95rem", color: "#fff" }}>{cat.name}</p>
            </Link>
          ))}
        </div>

        <style>{`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .category-circle:hover {
            transform: scale(1.1) rotate(5deg);
            background: rgba(255,255,255,0.08) !important;
            border-color: #ff6b35 !important;
            box-shadow: 0 15px 30px rgba(0,0,0,0.4);
          }
        `}</style>
      </section>

      {/* ── Top Rated Restaurants ──────────────────── */}
      <section className="page-container" style={{ marginBottom: "4rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "2rem",
          }}
        >
          <div>
            <h2 className="section-title">Top Rated Restaurants</h2>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>
              Handpicked restaurants with the best ratings
            </p>
          </div>
          <Link
            to="/dine-out"
            style={{
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.6rem 1.2rem",
              borderRadius: "8px",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#fff",
              fontSize: "0.85rem",
              fontWeight: 600,
              whiteSpace: "nowrap",
              transition: "all 0.25s",
              background: "rgba(255,255,255,0.04)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#ff6b35";
              e.currentTarget.style.color = "#ff6b35";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
              e.currentTarget.style.color = "#fff";
            }}
          >
            See All <HiOutlineArrowRight />
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {restaurants.map((rest, i) => (
            <Link
              key={rest.name}
              to="/dine-out"
              className="glass food-card animate-fade-in-up"
              style={{
                textDecoration: "none",
                borderRadius: "20px",
                overflow: "hidden",
                animationDelay: `${i * 0.1}s`,
                border: "1px solid rgba(255,255,255,0.07)",
                transition: "transform 0.3s, box-shadow 0.3s",
                background: "rgba(255,255,255,0.03)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ height: "180px", position: "relative", overflow: "hidden" }}>
                <img
                  src={rest.image}
                  alt={rest.name}
                  className="food-card-image"
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
                  loading="lazy"
                />
                {rest.offer && (
                  <span
                    style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      background: "#ff6b35",
                      color: "#fff",
                      fontSize: "0.7rem",
                      fontWeight: 800,
                      padding: "0.25rem 0.6rem",
                      borderRadius: "6px",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {rest.offer}
                  </span>
                )}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "60px",
                    background: "linear-gradient(transparent, rgba(12,12,12,0.85))",
                  }}
                />
              </div>
              <div style={{ padding: "1rem 1.2rem 1.2rem" }}>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#fff", marginBottom: "0.3rem" }}>
                  {rest.name}
                </h3>
                <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.45)", marginBottom: "0.7rem" }}>
                  {rest.cuisine}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", fontSize: "0.8rem" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "3px", color: "#22c55e", fontWeight: 700 }}>
                    <HiOutlineStar /> {rest.rating}
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "3px", color: "rgba(255,255,255,0.45)" }}>
                    <HiOutlineClock /> {rest.time}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Items / Trending ─────────────── */}
      <section className="page-container" style={{ marginBottom: "4rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "2rem",
          }}
        >
          <div>
            <h2 className="section-title">🔥 Trending Now</h2>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>
              Our most popular dishes that everyone loves
            </p>
          </div>
          <Link
            to="/menu"
            style={{
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.6rem 1.2rem",
              borderRadius: "8px",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#fff",
              fontSize: "0.85rem",
              fontWeight: 600,
              whiteSpace: "nowrap",
              background: "rgba(255,255,255,0.04)",
              transition: "all 0.25s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#ff6b35";
              e.currentTarget.style.color = "#ff6b35";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
              e.currentTarget.style.color = "#fff";
            }}
          >
            Full Menu <HiOutlineArrowRight />
          </Link>
        </div>

        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "1.5rem" }}>
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                style={{
                  height: "340px",
                  borderRadius: "20px",
                  background: "linear-gradient(90deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.03) 100%)",
                  backgroundSize: "200% 100%",
                  animation: "shimmer 1.5s infinite",
                }}
              />
            ))}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "1.5rem" }}>
            {featuredFood.map((food) => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        )}
      </section>

      {/* ── Why Choose Us ──────────────────────────── */}
      <section
        style={{
          position: "relative",
          padding: "6rem 0",
          overflow: "hidden",
        }}
      >
        {/* Ambient background radial glow */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,107,53,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div className="page-container" style={{ position: "relative", zIndex: 1 }}>
          {/* Section header */}
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <span style={{
              display: "inline-block",
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--color-primary)",
              background: "rgba(255,107,53,0.12)",
              border: "1px solid rgba(255,107,53,0.25)",
              borderRadius: "50px",
              padding: "0.35rem 1rem",
              marginBottom: "1.2rem",
            }}>
              Our Promise
            </span>
            <h2 className="section-title" style={{ textAlign: "center", marginBottom: "0.75rem" }}>
              Why Choose{" "}
              <span style={{
                background: "linear-gradient(135deg, #ff6b35, #f7c948)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>FoodMan?</span>
            </h2>
            <p
              className="section-subtitle"
              style={{ textAlign: "center", maxWidth: "480px", margin: "0 auto" }}
            >
              We deliver more than just food — we deliver an experience you'll crave again.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {[
              {
                icon: HiOutlineTruck,
                title: "Fast Delivery",
                desc: "Get your food delivered in 30 minutes or less, with live GPS tracking every step of the way.",
                color: "#22c55e",
                shadowColor: "rgba(34,197,94,0.25)",
              },
              {
                icon: HiOutlineStar,
                title: "Best Quality",
                desc: "We partner with only top-rated restaurants, ensuring every meal is a premium experience.",
                color: "#f7c948",
                shadowColor: "rgba(247,201,72,0.25)",
              },
              {
                icon: HiOutlineShieldCheck,
                title: "Secure Payment",
                desc: "Multiple payment options with end-to-end encryption and a 100% secure transaction guarantee.",
                color: "#8b5cf6",
                shadowColor: "rgba(139,92,246,0.25)",
              },
              {
                icon: HiOutlineSupport,
                title: "24/7 Support",
                desc: "Our dedicated support team is always on standby to resolve any issue, any time of day.",
                color: "#38bdf8",
                shadowColor: "rgba(56,189,248,0.25)",
              },
            ].map((feature, i) => (
              <div
                key={feature.title}
                className="animate-fade-in-up feature-card"
                style={{
                  padding: "2.2rem 1.8rem",
                  borderRadius: "24px",
                  textAlign: "center",
                  animationDelay: `${i * 0.12}s`,
                  background: "rgba(30,30,58,0.55)",
                  backdropFilter: "blur(18px)",
                  WebkitBackdropFilter: "blur(18px)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.07)",
                  transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1), box-shadow 0.35s ease, border-color 0.35s ease",
                  cursor: "default",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px) scale(1.02)";
                  e.currentTarget.style.borderColor = `${feature.color}55`;
                  e.currentTarget.style.boxShadow = `0 24px 60px rgba(0,0,0,0.3), 0 0 40px ${feature.shadowColor}, inset 0 1px 0 rgba(255,255,255,0.1)`;
                  const iconWrap = e.currentTarget.querySelector(".feature-icon-wrap");
                  if (iconWrap) iconWrap.style.transform = "scale(1.12) rotate(-4deg)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.07)";
                  const iconWrap = e.currentTarget.querySelector(".feature-icon-wrap");
                  if (iconWrap) iconWrap.style.transform = "scale(1) rotate(0deg)";
                }}
              >
                {/* Subtle top-edge shine */}
                <div style={{
                  position: "absolute",
                  top: 0, left: "15%", right: "15%",
                  height: "1px",
                  background: `linear-gradient(90deg, transparent, ${feature.color}60, transparent)`,
                  borderRadius: "50%",
                }} />

                {/* Icon with radial glow backlight */}
                <div style={{ position: "relative", display: "inline-block", marginBottom: "1.4rem" }}>
                  {/* Backlight glow blob */}
                  <div style={{
                    position: "absolute",
                    inset: "-14px",
                    background: `radial-gradient(circle, ${feature.color}30 0%, transparent 70%)`,
                    borderRadius: "50%",
                    filter: "blur(8px)",
                    pointerEvents: "none",
                  }} />
                  <div
                    className="feature-icon-wrap"
                    style={{
                      width: "68px",
                      height: "68px",
                      borderRadius: "18px",
                      background: `linear-gradient(135deg, ${feature.color}22, ${feature.color}0d)`,
                      border: `1px solid ${feature.color}35`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto",
                      position: "relative",
                      zIndex: 1,
                      transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1)",
                    }}
                  >
                    <feature.icon style={{ fontSize: "1.9rem", color: feature.color }} />
                  </div>
                </div>

                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.7rem", color: "#f0f0fa", letterSpacing: "-0.01em" }}>
                  {feature.title}
                </h3>
                <p style={{ fontSize: "0.875rem", color: "rgba(148,148,184,0.85)", lineHeight: 1.75 }}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;