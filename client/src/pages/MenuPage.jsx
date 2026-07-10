import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getAllFood } from "../utils/api";
import FoodCard from "../components/FoodCard";
import { HiOutlineSearch, HiOutlineAdjustments } from "react-icons/hi";

const allCategories = [
  "All",
  "Biryani",
  "Pizza",
  "Burger",
  "Chinese",
  "North Indian",
  "South Indian",
  "Street Food",
  "Desserts",
  "Beverages",
  "Healthy",
];

const MenuPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || ""
  );
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    setActiveCategory(searchParams.get("category") || "All");
    setSearchQuery(searchParams.get("search") || "");
  }, [searchParams]);

  useEffect(() => {
    const fetchFoods = async () => {
      setLoading(true);
      try {
        const params = {};
        if (activeCategory !== "All") params.category = activeCategory;
        if (searchQuery) params.search = searchQuery;
        if (sortBy) params.sort = sortBy;

        const { data } = await getAllFood(params);
        setFoods(data.data);
      } catch {
        setFoods([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, [activeCategory, searchQuery, sortBy]);

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    const params = {};
    if (cat !== "All") params.category = cat;
    if (searchQuery) params.search = searchQuery;
    setSearchParams(params);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = {};
    if (activeCategory !== "All") params.category = activeCategory;
    if (searchQuery) params.search = searchQuery;
    setSearchParams(params);
  };

  return (
    <div className="page-container" style={{ paddingTop: "2rem", paddingBottom: "2rem" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        <div>
          <h1 className="section-title">Our Menu</h1>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            {foods.length} items available
            {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.8rem", alignItems: "center" }}>
          {/* Search */}
          <form
            onSubmit={handleSearch}
            style={{
              display: "flex",
              alignItems: "center",
              background: "rgba(255,255,255,0.06)",
              borderRadius: "12px",
              padding: "0.5rem 1rem",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <HiOutlineSearch style={{ color: "var(--color-text-muted)" }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes..."
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                color: "var(--color-text)",
                marginLeft: "0.5rem",
                width: "180px",
                fontSize: "0.9rem",
                fontFamily: "var(--font-primary)",
              }}
            />
          </form>

          {/* Sort */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              background: "rgba(255,255,255,0.06)",
              borderRadius: "12px",
              padding: "0.5rem 0.8rem",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <HiOutlineAdjustments style={{ color: "var(--color-text-muted)" }} />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                color: "var(--color-text)",
                fontSize: "0.85rem",
                fontFamily: "var(--font-primary)",
                cursor: "pointer",
              }}
            >
              <option value="" style={{ background: "var(--color-dark)" }}>
                Sort by
              </option>
              <option value="price_asc" style={{ background: "var(--color-dark)" }}>
                Price: Low to High
              </option>
              <option value="price_desc" style={{ background: "var(--color-dark)" }}>
                Price: High to Low
              </option>
              <option value="rating" style={{ background: "var(--color-dark)" }}>
                Rating
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Chips */}
      <div
        style={{
          display: "flex",
          gap: "0.7rem",
          overflowX: "auto",
          paddingBottom: "1rem",
          marginBottom: "2rem",
          scrollbarWidth: "none",
        }}
      >
        {allCategories.map((cat) => (
          <button
            key={cat}
            className={`category-chip ${activeCategory === cat ? "active" : ""}`}
            onClick={() => handleCategoryClick(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Food Grid */}
      {loading ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="glass"
              style={{
                height: "340px",
                borderRadius: "20px",
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.03) 100%)",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.5s infinite",
              }}
            />
          ))}
        </div>
      ) : foods.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "4rem 0",
          }}
        >
          <p style={{ fontSize: "3rem", marginBottom: "1rem" }}>🍽️</p>
          <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.5rem" }}>
            No dishes found
          </h3>
          <p style={{ color: "var(--color-text-muted)" }}>
            Try a different category or search term
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {foods.map((food) => (
            <FoodCard key={food._id} food={food} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuPage;
