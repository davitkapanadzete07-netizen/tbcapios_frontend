import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Shop.css";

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
    brand: "Chanel",
    name: "BLEU DE CHANEL EDP",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ციტრუსის, კედარისა და სანდალოზის ხის ელეგანტური კლასიკა.",
    price: 155.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5DMkEHr6hBdYA4H4p4kl6fclY39LP_NeBEzxNV7dhGg&s=10",
  },
  {
    id: 4,
    brand: "Dior",
    name: "HOMME INTENSE",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ირისის, ლავანდისა და კედარის ხის დახვეწილი, საღამოს არომატი.",
    price: 150.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlRNss0tIKvoQJ3kXsVVwJWUftTxqT0c8QYSYriamuBg&s=10",
  },
  {
    id: 5,
    brand: "Yves Saint Laurent",
    name: "Y EDP",
    gender: "men",
    genderLabel: "კაცი",
    desc: "მწვანე ვაშლის, სალბისა და ქარვის ხის ენერგიული კომპოზიცია.",
    price: 140.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU9StSSomGBuIO85jj--uZiT5YH3beZm6noDYTczGb0Q&s=10",
  },
  {
    id: 6,
    brand: "Tom Ford",
    name: "OMBRÉ LEATHER",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ტყავის, კარდამონისა და ჟასმინის თამამი, გამორჩეული შლეიფი.",
    price: 195.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCq6m4cCYnMWDf6tG5TNJ_VT9ffbLx9Cg8j1fL2s95Aw&s=10",
  },
  {
    id: 7,
    brand: "Creed",
    name: "AVENTUS",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ანანასის, ბერგამოტისა და მუხის ხავსის ლეგენდარული პრემიუმ სურნელი.",
    price: 340.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2PNAH5siJtHGyv4kiS_npQbuSlD6AwalKNro8XvwQ3A&s",
  },
  {
    id: 8,
    brand: "Giorgio Armani",
    name: "ACQUA DI GIÒ PARFUM",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ზღვის ნოტების, ბერგამოტისა და საკმევლის სუფთა, მდგრადი არომატი.",
    price: 145.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaKrmMYcMv9FeJRTmW6C0xE3lcI2gtSafpHhEWufTw1w&s=10",
  },
  {
    id: 9,
    brand: "Versace",
    name: "EROS FLAME",
    gender: "men",
    genderLabel: "კაცი",
    desc: "წითელი ფორთოხლის, შავი წიწაკისა და ვანილის ცეცხლოვანი კომბინაცია.",
    price: 115.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFRJOnJhZHiQVrdvPWCVsQ5Go1yQfMPtvwcfmY3C0VsQ&s=10",
  },
  {
    id: 10,
    brand: "Paco Rabanne",
    name: "1 MILLION ELIXIR",
    gender: "men",
    genderLabel: "კაცი",
    desc: "დამასკური ვარდის, ვაშლისა და ტონკას მარცვლების ტკბილი შლეიფი.",
    price: 130.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStVvxcNHTZsBBLAmBjWuyaMMuNTQnsrersjuj5RUBn_A&s=10",
  },
  {
    id: 11,
    brand: "Viktor & Rolf",
    name: "SPICEBOMB EXTREME",
    gender: "men",
    genderLabel: "კაცი",
    desc: "შავი პილპილის, თამბაქოსა და ვანილის ზამთრის ინტენსიური სურნელი.",
    price: 140.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgr8bOKk_blqYme1AQi9u5lWZqU7Isn0YN5Mjz99QATQ&s=10",
  },
  {
    id: 13,
    brand: "Parfums de Marly",
    name: "LAYTON",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ვაშლის, ლავანდისა და სანდალოზის ხის არისტოკრატული ნიშ-არომატი.",
    price: 260.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9JFC1VTHzWJ_Y5FytmbcBWi2ZsHttNrDWn9gKl4hZDA&s=10",
  },
  {
    id: 14,
    brand: "Jean Paul Gaultier",
    name: "LE BEAU LE PARFUM",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ქოქოსის ხის, ანანასისა და ტონკას მარცვლების ტროპიკული არომატი.",
    price: 130.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjfd6OpMZtIjcr-Ib16N4_nKt4JjDpJdmhrp0QosqCrA&s=10",
  },
  {
    id: 15,
    brand: "Dolce & Gabbana",
    name: "THE ONE EDP",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ქარვის, კარდამონისა და თამბაქოს ელეგანტური, რომანტიკული სურნელი.",
    price: 110.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYsISuFSxzO9a6zTeMlwNHDJK7c2Unu2sYnSmpWBI9FQ&s=10",
  },
  {
    id: 32,
    brand: "Jean Paul Gaultier",
    name: "ULTRA MALE",
    gender: "men",
    genderLabel: "კაცი",
    desc: "მსხლის, დარიჩინისა და შავი ვანილის თამამი, ტკბილი შლეიფი.",
    price: 125.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZm3ofxCaTFkqzer-CdN0JhjiPaMAecyk9jDEwhOxyBw&s=10",
  },
  {
    id: 33,
    brand: "Jean Paul Gaultier",
    name: "SCANDAL POUR HOMME LE PARFUM",
    gender: "men",
    genderLabel: "კაცი",
    desc: "კარამელის, ტონკას მარცვლებისა და სანდალოზის ხის ინტენსიური სურნელი.",
    price: 132.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7ctJ-73qJXzRZpgeqnfpKNSWktZJoYK89xhhslbY4BQ&s=10",
  },
  {
    id: 34,
    brand: "Jean Paul Gaultier",
    name: "LE BEAU PARADISE GARDEN",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ქოქოსის წყლის, მწვანე ლეღვისა და სანდალოზის ეგზოტიკური არომატი.",
    price: 142.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZudtf_Xcfa1VMt7QAKXaznYN7z1qswwcaP4SWJzY03A&s=10",
  },
  {
    id: 16,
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
    id: 17,
    brand: "Lancôme",
    name: "LA VIE EST BELLE",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ირისის, ჟასმინისა და ტკბილი პრალინეს დახვეწილი, ქალური შლეიფი.",
    price: 135.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE0f7MYwqBpevBJE-PqCF4QAns8uuQH5qsnBFbIyeepQ&s=10",
  },
  {
    id: 18,
    brand: "Carolina Herrera",
    name: "GOOD GIRL",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ტონკას მარცვლების, კაკაოსა და ჟასმინის თამამი, გამყოლი შლეიფი.",
    price: 130.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDB7_jRZSrekMS-RZ1iHxAKF3k865SWrUeb_OY5wLSgQ&s=10",
  },
  {
    id: 19,
    brand: "Chanel",
    name: "COCO MADEMOISELLE",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ფორთოხლის, ვარდისა და პაჩულის კლასიკური, დახვეწილი კომპოზიცია.",
    price: 160.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqc2jT3iGRkRGeJAqqr-4bMEvejWfMvVrD3oUUmKjfYg&s=10",
  },
  {
    id: 20,
    brand: "Dior",
    name: "J'ADORE EDP",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ილანგ-ილანგის, დამასკური ვარდისა და ჟასმინის ყვავილოვანი ბუკეტი.",
    price: 155.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP7tfwKpwOXc2IQJPalkUoXCkJW2euZI-arpy7hIgueg&s=10",
  },
  {
    id: 21,
    brand: "Maison Francis Kurkdjian",
    name: "BACCARAT ROUGE 540",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ზაფრანის, ქარვისა და კედარის ხის საკულტო, მდიდრული ნიშ-არომატი.",
    price: 320.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqd1d_vJK6QiW6-WB62os7jph8VIWMIVT-0fpGBBKZtA&s=10",
  },
  {
    id: 22,
    brand: "Parfums de Marly",
    name: "DELINA",
    gender: "women",
    genderLabel: "ქალი",
    desc: "თურქული ვარდის, ლიჩისა და რევანდის ნაზი, რომანტიკული სურნელი.",
    price: 290.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4aUyV-IIXMMEr8U7rapUI_gGw3mTXVwUYxHr9Pzg5HQ&s=10",
  },
  {
    id: 23,
    brand: "Giorgio Armani",
    name: "MY WAY",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ბერგამოტის, ტუბეროზასა და ვანილის ნათელი, ქალური არომატი.",
    price: 135.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_5x173SzZr3ZVMOJ7LzdtOt18j-SmaumG7kvW_N1MaQ&s=10",
  },
  {
    id: 24,
    brand: "Yves Saint Laurent",
    name: "BLACK OPIUM",
    gender: "women",
    genderLabel: "ქალი",
    desc: "შავი ყავის, ვანილისა და თეთრი ყვავილების მიმზიდველი საღამოს სურნელი.",
    price: 130.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRPuZx-JohFPwfU7n2OEG0XokYtlyg6ZBkl_uCMFzJJw&s=10",
  },
  {
    id: 25,
    brand: "Prada",
    name: "PARADOXE",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ნეროლის, ქარვისა და თეთრი მუსკუსის თანამედროვე, ნაზი კომპოზიცია.",
    price: 145.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM8m6PnGB6VyaHwWAGQkQ_GwFg3eFewa93qh6oCc_Cfw&s=10",
  },
  {
    id: 26,
    brand: "Valentino",
    name: "DONNA BORN IN ROMA",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ჟასმინის, შავი მოცხარისა და ბურბონის ვანილის თამამი არომატი.",
    price: 140.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2h8bBVnvgXGvcj-D_6W6AQH76hNH8FLFI9IoFoRXQSg&s=10",
  },
  {
    id: 27,
    brand: "Burberry",
    name: "GODDESS",
    gender: "women",
    genderLabel: "ქალი",
    desc: "სამი სახეობის ვანილისა და ლავანდის თბილი, ელეგანტური სურნელი.",
    price: 138.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRko6_VyXMtiAqF396bpJBlVjTJ__fj_7sDZAd13f7ROw&s=10",
  },
  {
    id: 28,
    brand: "Tom Ford",
    name: "LOST CHERRY",
    gender: "women",
    genderLabel: "ქალი",
    desc: "შავი ალუბლის, ნუშისა და ტონკას მარცვლების მაცდური, ძვირადღირებული ნოტები.",
    price: 310.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPd_YWWG2yZCPRqcYzZIIUeTYKk15mfrJBMF6FgUw3Xg&s=10",
  },
  {
    id: 29,
    brand: "Versace",
    name: "BRIGHT CRYSTAL",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ბროწეულის, პიონისა და ლოტოსის მსუბუქი, სუფთა ყოველდღიური სურნელი.",
    price: 105.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9w7-BqeL6ONRMMbhahd0KZVJL-GVADxWsmpaj3bpm9Q&s=10",
  },
  {
    id: 30,
    brand: "Gucci",
    name: "FLORA GORGEOUS GARDENIA",
    gender: "women",
    genderLabel: "ქალი",
    desc: "მსხლის ყვავილის, თეთრი გარდენიასა და ყავისფერი შაქრის ტკბილი ბუკეტი.",
    price: 132.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKfBEGxcQB8owBeuF6FKUdNoON5AR4G413qaFv5mgwdg&s=10",
  },
  {
    id: 36,
    brand: "Jean Paul Gaultier",
    name: "LA BELLE LE PARFUM",
    gender: "women",
    genderLabel: "ქალი",
    desc: "მსხლის, ტონკას მარცვლებისა და ვანილის მაცდური, ინტენსიური სურნელი.",
    price: 138.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwI-XBKCnprMTjelgwO73AQ463OW6N8eLx2KV2VfzxpQ&s=10",
  },
];

function readCart() {
  try {
    const raw = JSON.parse(localStorage.getItem("apios_cart")) || [];
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export default function Shop() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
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

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      const matchesGender = activeFilter === "all" || p.gender === activeFilter;
      const matchesSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.desc.toLowerCase().includes(query);
      return matchesGender && matchesSearch;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeFilter, searchQuery, sortBy]);

  return (
    <div className="apios-page apios-shop">
      <header className="shop-header">
        <h1>სუნამოების მაღაზია</h1>
        <p>
          აირჩიე შენი სტილის შესაფერისი არომატი — კაცისა და ქალის პრემიუმ
          კოლექცია
        </p>
      </header>

      <section className="controls-section">
        <div className="controls-box">
          <div className="filter-buttons">
            {[
              { id: "all", label: "ყველა" },
              { id: "men", label: "კაცი" },
              { id: "women", label: "ქალი" },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                className={`filter-btn ${activeFilter === btn.id ? "active" : ""}`}
                onClick={() => setActiveFilter(btn.id)}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="search-sort-group">
            <input
              type="text"
              className="search-input"
              placeholder="მოძებნე სუნამო ან ბრენდი..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">სორტირება: სტანდარტული</option>
              <option value="price-asc">ფასი: დაბლიდან მაღლა</option>
              <option value="price-desc">ფასი: მაღლიდან დაბლა</option>
            </select>
          </div>
        </div>
      </section>

      <main className="products-section">
        <div className="products-grid" id="products-grid">
          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              ამ კრიტერიუმით სუნამო ვერ მოიძებნა.
            </div>
          ) : (
            filteredProducts.map((p) => (
              <div className="product-card" key={p.id}>
                <span
                  className={`gender-badge ${
                    p.gender === "women" ? "women" : ""
                  }`}
                >
                  {p.genderLabel}
                </span>
                <div className="img-wrapper">
                  <img src={p.image} alt={`${p.brand} ${p.name}`} />
                </div>
                <div className="brand">{p.brand}</div>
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
            ))
          )}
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