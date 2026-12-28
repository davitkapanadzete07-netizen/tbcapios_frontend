import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Home.css";

const SPOTLIGHT_IMAGE =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlsAfNDyAjEcU6ZGfvHA5ydNtVd7JUBdI_lNytceOPtw&s=10";

const PRODUCTS = [
  {
    id: 1,
    brand: "Jean Paul Gaultier",
    name: "LE MALE ELIXIR",
    gender: "men",
    genderLabel: "კაცი",
    desc: "თაფლის, თამბაქოსა და ვანილის მდიდრული კომპოზიცია.",
    price: 145.0,
    image: SPOTLIGHT_IMAGE,
  },
  {
    id: 2,
    brand: "Emporio Armani",
    name: "STRONGER WITH YOU INTENSELY",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ვარდისფერი წიწაკის, ტოფისა და ვანილის თბილი, ინტენსიური სურნელი.",
    price: 135.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGGmSslsLVyRXhH8F7yc5Q3drjLVA_3oz0XrcEteaxHA&s=10",
  },
  {
    id: 3,
    brand: "Yves Saint Laurent",
    name: "LIBRE EDP",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ფრანგული ლავანდის, ფორთოხლის ყვავილისა და ვანილის ჰარმონია.",
    price: 140.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRistEsmaqTJRjB4j0catFhvD9yt4KmtR_k-pKQ35E6-A&s=10",
  },
  {
    id: 4,
    brand: "Lancôme",
    name: "LA VIE EST BELLE",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ირისის, ჟასმინისა და ტკბილი პრალინეს დახვეწილი, ქალური შლეიფი.",
    price: 135.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE0f7MYwqBpevBJE-PqCF4QAns8uuQH5qsnBFbIyeepQ&s=10",
  },
];

function readCart() {
  try {
    const cart = JSON.parse(localStorage.getItem("apios_cart")) || [];
    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
}

export default function Home() {
  const navigate = useNavigate();
  const [cart, setCart] = useState(readCart);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const navTimerRef = useRef(null);

  useEffect(() => {
    const syncCart = () => setCart(readCart());
    window.addEventListener("storage", syncCart);
    window.addEventListener("apios-storage-update", syncCart);
    return () => {
      window.removeEventListener("storage", syncCart);
      window.removeEventListener("apios-storage-update", syncCart);
      window.clearTimeout(toastTimerRef.current);
      window.clearTimeout(navTimerRef.current);
    };
  }, []);

  function showToast(message, isWarning = false) {
    setToast({ message, isWarning });
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400);
  }

  function handleAddToCart(productId) {
    let user = null;
    try {
      user = JSON.parse(localStorage.getItem("apios_user"));
    } catch {
      user = null;
    }

    if (!user) {
      showToast("ყიდვისთვის ჯერ გაიარეთ ავტორიზაცია!", true);
      window.clearTimeout(navTimerRef.current);
      navTimerRef.current = window.setTimeout(() => navigate("/auth"), 1500);
      return;
    }

    const item = PRODUCTS.find((p) => p.id === productId);
    if (!item) return;

    const nextCart = [...cart, item];
    localStorage.setItem("apios_cart", JSON.stringify(nextCart));
    setCart(nextCart);
    window.dispatchEvent(new Event("apios-storage-update"));
    showToast(`${item.name} დაემატა კალათაში`);
  }

  return (
    <div className="apios-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">Luxury Fragrance Boutique</span>
          <h1>
            აღმოაჩინე შენი <span>უნიკალური</span> სურნელი
          </h1>
          <p>
            APIOS — პარფიუმერიის პრემიუმ სივრცე, სადაც მსოფლიოს წამყვანი ბრენდების
            ორიგინალი სუნამოები ერთ სივრცეშია თავმოყრილი.
          </p>
          <div className="hero-actions">
            <a href="#collection" className="btn-primary">
              კოლექციის ნახვა
            </a>
            <Link to="/shop" className="btn-outline">
              ყველა სუნამო
            </Link>
          </div>
        </div>

        <div className="hero-spotlight">
          <span className="spotlight-label">კვირის რჩეული</span>
          <img src={SPOTLIGHT_IMAGE} alt="Le Male Elixir" />
          <h3>LE MALE ELIXIR</h3>
          <p>$145.00</p>
        </div>
      </section>

      <section className="features-strip">
        <div className="features-box">
          <div className="feature-item">
            <h4>100% ორიგინალი</h4>
            <p>სერტიფიცირებული ბრენდული პარფიუმერია</p>
          </div>
          <div className="feature-item">
            <h4>სწრაფი მიწოდება</h4>
            <p>მთელი საქართველოს მასშტაბით</p>
          </div>
          <div className="feature-item">
            <h4>AI კონსულტანტი</h4>
            <p>პერსონალური სუნამოს შერჩევა</p>
          </div>
        </div>
      </section>

      <main className="featured-section" id="collection">
        <div className="section-header">
          <h2>ჩვენი რჩეულები</h2>
          <Link to="/shop">სრული მაღაზია →</Link>
        </div>

        <div className="products-grid" id="products-grid">
          {PRODUCTS.map((p) => (
            <div className="product-card" key={p.id}>
              <div className="img-wrapper">
                <img src={p.image} alt={`${p.brand} ${p.name}`} />
              </div>
              <div className="card-info">
                <div className="card-top">
                  <span className="brand">{p.brand}</span>
                  <span
                    className={`gender-badge ${
                      p.gender === "women" ? "women" : ""
                    }`}
                  >
                    {p.genderLabel}
                  </span>
                </div>
                <h3>{p.name}</h3>
                <p className="desc">{p.desc}</p>
                <div className="card-bottom">
                  <div className="price">${p.price.toFixed(2)}</div>
                  <button
                    type="button"
                    className="buy-btn"
                    onClick={() => handleAddToCart(p.id)}
                  >
                    ყიდვა
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {toast && (
        <div
          className={`toast ${toast.isWarning ? "warning" : ""}`}
          id="toast"
          style={{ display: "block" }}
        >
          {toast.message}
        </div>
      )}

      <footer className="site-footer">
        <div className="footer-line" />
        <div className="footer-content">
          <div className="footer-col">
            <h4>ჩვენი სამუშაო ადგილი</h4>
            <p>თბილისი, ტექნოპარკის ინოვაციების ცენტრი.</p>
          </div>
          <div className="footer-col">
            <h4>პროექტზე მუშაობდნენ</h4>
            <p>დავით კაპანაძე და TBC ტექ სკოლა</p>
          </div>
        </div>
      </footer>
    </div>
  );
}