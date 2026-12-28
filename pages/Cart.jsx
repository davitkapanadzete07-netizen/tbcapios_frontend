import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Cart.css";

const CART_KEY = "apios_cart";
const ORDERS_KEY = "apios_orders";
const USER_KEY = "apios_user";

function readCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function readOrders() {
  try {
    const raw = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function readUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY)) || null;
  } catch {
    return null;
  }
}

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

function formatCardExpiry(value) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}

export default function Cart() {
  const navigate = useNavigate();
  const [cart, setCart] = useState(readCart);
  const [orders, setOrders] = useState(readOrders);
  const [currentUser, setCurrentUser] = useState(readUser);

  const [fullName, setFullName] = useState(() => readUser()?.name || "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  const [toast, setToast] = useState(null);
  const [modalOrder, setModalOrder] = useState(null);

  const toastTimerRef = useRef(null);
  const navTimerRef = useRef(null);

  useEffect(() => {
    const sync = () => {
      const nextUser = readUser();
      setCart(readCart());
      setOrders(readOrders());
      setCurrentUser(nextUser);
      if (nextUser?.name) {
        setFullName((prev) => prev || nextUser.name);
      }
    };
    window.addEventListener("storage", sync);
    window.addEventListener("apios-storage-update", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("apios-storage-update", sync);
      window.clearTimeout(toastTimerRef.current);
      window.clearTimeout(navTimerRef.current);
    };
  }, []);

  const isCard = paymentMethod === "card";
  const total = useMemo(
    () => cart.reduce((sum, item) => sum + Number(item.price || 0), 0),
    [cart]
  );

  function showToast(message, isWarning = false) {
    setToast({ message, isWarning });
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }

  function removeFromCart(index) {
    const nextCart = cart.filter((_, i) => i !== index);
    setCart(nextCart);
    localStorage.setItem(CART_KEY, JSON.stringify(nextCart));
    window.dispatchEvent(new Event("apios-storage-update"));
    showToast("სუნამო წაიშალა კალათიდან");
  }

  function handleCheckout(e) {
    e.preventDefault();

    if (!currentUser) {
      showToast("შეკვეთისთვის ჯერ გაიარეთ ავტორიზაცია!", true);
      window.clearTimeout(navTimerRef.current);
      navTimerRef.current = window.setTimeout(() => navigate("/auth"), 1400);
      return;
    }

    if (cart.length === 0) return;

    const newOrder = {
      id: Math.floor(10000 + Math.random() * 90000),
      email: currentUser.email,
      customer: fullName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      payment: isCard ? "ბარათით (გადახდილია)" : "ნაღდით (კურიერთან)",
      items: [...cart],
      total,
      date: new Date().toLocaleDateString("ka-GE"),
      status: "გაფორმებულია",
    };

    const nextOrders = [...orders, newOrder];
    setOrders(nextOrders);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(nextOrders));

    setCart([]);
    localStorage.setItem(CART_KEY, JSON.stringify([]));
    window.dispatchEvent(new Event("apios-storage-update"));

    setFullName(currentUser.name || "");
    setPhone("");
    setAddress("");
    setCardNumber("");
    setCardExpiry("");
    setCardCvv("");

    setModalOrder({ ...newOrder, isCard });
  }

  return (
    <div className="apios-cart">
      <main className="container">
        <div className="page-header">
          <h1>შენი კალათა</h1>
          <p>გადაამოწმე არჩეული სუნამოები და გააფორმე საბოლოო შეკვეთა</p>
        </div>

        <div className="checkout-grid">
          <section className="panel">
            <h2>დამატებული სუნამოები</h2>
            <div className="cart-list" id="cart-list">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <p>შენი კალათა ცარიელია.</p>
                  <Link to="/shop">მაღაზიაში გადასვლა</Link>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div className="cart-item" key={`${item.id}-${index}`}>
                    <div className="cart-item-img">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="cart-item-info">
                      <div className="brand">{item.brand}</div>
                      <h3>{item.name}</h3>
                      <div className="item-price">
                        ${Number(item.price || 0).toFixed(2)}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => removeFromCart(index)}
                    >
                      წაშლა
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="panel">
            <h2>საბოლოო ყიდვა</h2>
            <form id="checkout-form" onSubmit={handleCheckout}>
              <div className="form-group">
                <label htmlFor="full-name">სახელი და გვარი</label>
                <input
                  type="text"
                  id="full-name"
                  placeholder="მაგ: დავით კაპანაძე"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">ტელეფონის ნომერი</label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="599 12 34 56"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">საცხოვრებელი მისამართი</label>
                <input
                  type="text"
                  id="address"
                  placeholder="ქალაქი, ქუჩა, ბინა"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="payment-method">გადახდის მეთოდი</label>
                <select
                  id="payment-method"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="card">ბარათით გადახდა (ონლაინ)</option>
                  <option value="cash">კურიერთან გადახდა (ნაღდით)</option>
                </select>
              </div>

              {isCard && (
                <div className="card-details" id="card-details">
                  <div className="form-group">
                    <label htmlFor="card-number">ბარათის ნომერი</label>
                    <input
                      type="text"
                      id="card-number"
                      placeholder="0000 0000 0000 0000"
                      maxLength={19}
                      inputMode="numeric"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      required
                    />
                  </div>

                  <div className="card-row">
                    <div className="form-group">
                      <label htmlFor="card-expiry">ვადა</label>
                      <input
                        type="text"
                        id="card-expiry"
                        placeholder="MM/YY"
                        maxLength={5}
                        inputMode="numeric"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(formatCardExpiry(e.target.value))}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="card-cvv">CVV</label>
                      <input
                        type="text"
                        id="card-cvv"
                        placeholder="123"
                        maxLength={3}
                        inputMode="numeric"
                        value={cardCvv}
                        onChange={(e) =>
                          setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3))
                        }
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="summary-row">
                <span>პროდუქტების რაოდენობა</span>
                <span id="summary-qty">{cart.length} ცალი</span>
              </div>
              <div className="summary-row">
                <span>მიწოდება</span>
                <span>უფასო</span>
              </div>
              <div className="summary-total">
                <span>ჯამური ფასი</span>
                <span id="summary-total">${total.toFixed(2)}</span>
              </div>

              <button
                type="submit"
                className="checkout-btn"
                id="checkout-btn"
                disabled={cart.length === 0}
              >
                {isCard ? "გადახდის დადასტურება" : "ყიდვის დადასტურება"}
              </button>
            </form>
          </section>
        </div>
      </main>

      {modalOrder && (
        <div className="modal-overlay show" id="success-modal">
          <div className="modal-card">
            <div className="modal-icon">✓</div>
            <h2>
              {modalOrder.isCard
                ? "გადახდა წარმატებით დადასტურდა!"
                : "შეკვეთა გაფორმებულია!"}
            </h2>
            <p>
              მადლობა, {modalOrder.customer}! თქვენი შეკვეთა ($
              {modalOrder.total.toFixed(2)}) მიღებულია და მალე მოგივათ მისამართზე:{" "}
              {modalOrder.address}.
            </p>
            <div className="order-badge">შეკვეთა #{modalOrder.id}</div>
            <div className="modal-actions">
              <Link to="/" className="modal-btn-primary">
                მთავარ გვერდზე
              </Link>
            </div>
          </div>
        </div>
      )}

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