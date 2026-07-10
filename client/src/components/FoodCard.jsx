import { HiOutlineStar, HiOutlineClock, HiPlus } from "react-icons/hi";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const FoodCard = ({ food }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAdd = () => {
    addToCart(food);
    toast.success(`${food.name} added to cart!`, {
      style: {
        background: "var(--color-dark-surface)",
        color: "var(--color-text)",
        border: "1px solid rgba(255,255,255,0.1)",
      },
      iconTheme: { primary: "#ff6b35", secondary: "#fff" },
    });
  };

  return (
    <div
      className="food-card glass dotted-hover"
      style={{
        borderRadius: "20px",
        overflow: "hidden",
        cursor: "pointer",
      }}
    >
      {/* Image */}
      <div
        style={{
          position: "relative",
          height: "200px",
          overflow: "hidden",
        }}
      >
        <img
          src={food.image}
          alt={food.name}
          className="food-card-image"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
          loading="lazy"
        />

        {/* Badges */}
        <div
          style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            display: "flex",
            gap: "6px",
            flexWrap: "wrap",
          }}
        >
          {food.isBestseller && (
            <span className="badge badge-bestseller">★ Bestseller</span>
          )}
          {food.offer && <span className="badge badge-offer">{food.offer}</span>}
        </div>

        {/* Veg/Non-veg */}
        <span
          className={`badge ${food.isVeg ? "badge-veg" : "badge-nonveg"}`}
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
          }}
        >
          {food.isVeg ? "VEG" : "NON-VEG"}
        </span>

        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "60px",
            background: "linear-gradient(transparent, rgba(15,15,35,0.8))",
          }}
        />
      </div>

      {/* Content */}
      <div style={{ padding: "1rem 1.2rem 1.2rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "0.4rem",
          }}
        >
          <h3
            style={{
              fontSize: "1.05rem",
              fontWeight: 700,
              lineHeight: 1.3,
              flex: 1,
              marginRight: "0.5rem",
            }}
          >
            {food.name}
          </h3>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "3px",
              background: "rgba(34,197,94,0.12)",
              color: "#22c55e",
              padding: "0.2rem 0.5rem",
              borderRadius: "8px",
              fontSize: "0.8rem",
              fontWeight: 700,
              whiteSpace: "nowrap",
            }}
          >
            <HiOutlineStar style={{ fontSize: "0.85rem" }} />
            {food.rating}
          </span>
        </div>

        <p
          style={{
            color: "var(--color-text-muted)",
            fontSize: "0.78rem",
            lineHeight: 1.5,
            marginBottom: "0.3rem",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {food.description}
        </p>

        <p
          style={{
            fontSize: "0.75rem",
            color: "var(--color-text-muted)",
            marginBottom: "0.8rem",
            opacity: 0.7,
          }}
        >
          {food.restaurant}
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "1.3rem",
                fontWeight: 800,
                color: "var(--color-primary)",
              }}
            >
              ₹{food.price}
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "3px",
                fontSize: "0.75rem",
                color: "var(--color-text-muted)",
                marginTop: "2px",
              }}
            >
              <HiOutlineClock style={{ fontSize: "0.85rem" }} />
              {food.deliveryTime}
            </span>
          </div>

          {(!user || user.role === "customer") && (
            <button
              onClick={handleAdd}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                background: "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))",
                color: "white",
                border: "none",
                borderRadius: "12px",
                padding: "0.55rem 1rem",
                fontWeight: 700,
                fontSize: "0.8rem",
                cursor: "pointer",
                transition: "all 0.3s",
                fontFamily: "var(--font-primary)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(255,107,53,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <HiPlus style={{ fontSize: "1rem" }} />
              ADD
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
