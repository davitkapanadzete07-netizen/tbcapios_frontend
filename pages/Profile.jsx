import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

const USER_KEY = "apios_user";
const CART_KEY = "apios_cart";
const ORDERS_KEY = "apios_orders";

function readUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY)) || null;
  } catch {
    return null;
  }
}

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

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(readUser);
  const [cart, setCart] = useState(readCart);
  const [allOrders, setAllOrders] = useState(readOrders);

  const [name, setName] = useState(() => readUser()?.name || "");
  const [phone, setPhone] = useState(() => readUser()?.phone || "");
  const [address, setAddress] = useState(() => readUser()?.address || "");
  const [scentPref, setScentPref] = useState(() => readUser()?.scentPref || "");
  const [toast, setToast] = useState(null);

  const toastTimerRef = useRef(null);

  useEffect(() => {
    const sync = () => {
      const nextUser = readUser();
      setUser(nextUser);
      setCart(readCart());
      setAllOrders(readOrders());
      if (nextUser) {
        setName(nextUser.name || "");
        setPhone(nextUser.phone || "");
        setAddress(nextUser.address || "");
        setScentPref(nextUser.scentPref || "");
      }
    };
    window.addEventListener("storage", sync);
    window.addEventListener("apios-storage-update", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("apios-storage-update", sync);
      window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!user) {
      navigate("/auth", { replace: true });
    }
  }, [user, navigate]);

  const userOrders = useMemo(() => {
    if (!user?.email) return [];
    return allOrders.filter((o) => o.email === user.email);
  }, [allOrders, user]);

  const totalSpent = useMemo(
    () => userOrders.reduce((sum, o) => sum + Number(o.total || 0), 0),
    [userOrders]
  );

  function showToast(msg) {
    setToast(msg);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400);
  }

  function handleAvatarChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const current = readUser() || {};
      const updated = { ...current, avatar: reader.result };
      localStorage.setItem(USER_KEY, JSON.stringify(updated));
      setUser(updated);
      window.dispatchEvent(new Event("apios-storage-update"));
      showToast("პროფილის ფოტო განახლდა!");
    };
    reader.readAsDataURL(file);
  }

  function handleSaveProfile(e) {
    e.preventDefault();
    const current = readUser() || {};
    const updated = {
      ...current,
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      scentPref,
    };
    localStorage.setItem(USER_KEY, JSON.stringify(updated));
    setUser(updated);
    window.dispatchEvent(new Event("apios-storage-update"));
    showToast("მონაცემები წარმატებით შეინახა!");
  }

  function handleLogout() {
    localStorage.removeItem(USER_KEY);
    setUser(null);
    window.dispatchEvent(new Event("apios-storage-update"));
    navigate("/auth");
  }

  if (!user) return null;

  return (
    <div className="apios-profile">
      <main className="container">
        <div className="page-header">
          <h1>ჩემი პროფილი</h1>
          <p>მართე შენი პირადი მონაცემები, ფოტო და შეკვეთების ისტორია</p>
        </div>

        <div className="profile-grid">
          <aside className="panel profile-sidebar">
            <div className="avatar-wrapper">
              <div className="avatar-img" id="avatar-display">
                {user.avatar ? (
                  <img src={user.avatar} alt="Profile Photo" />
                ) : (
                  (user.name || "A").charAt(0).toUpperCase()
                )}
              </div>
            </div>

            <label htmlFor="avatar-input" className="upload-label">
              ფოტოს დამატება / შეცვლა
            </label>
            <input
              type="file"
              id="avatar-input"
              accept="image/*"
              onChange={handleAvatarChange}
            />

            <h3 className="user-name" id="display-name">
              {user.name || "მომხმარებელი"}
            </h3>
            <p className="user-email" id="display-email">
              {user.email || ""}
            </p>

            <button
              type="button"
              className="logout-btn"
              id="logout-btn"
              onClick={handleLogout}
            >
              ანგარიშიდან გამოსვლა
            </button>
          </aside>

          <div className="right-column">
            <section className="stats-row">
              <div className="stat-card">
                <div className="stat-value" id="stat-orders">
                  {userOrders.length}
                </div>
                <div className="stat-label">შეკვეთა</div>
              </div>
              <div className="stat-card">
                <div className="stat-value" id="stat-spent">
                  ${totalSpent.toFixed(2)}
                </div>
                <div className="stat-label">სულ დახარჯული</div>
              </div>
              <div className="stat-card">
                <div className="stat-value" id="stat-cart">
                  {cart.length}
                </div>
                <div className="stat-label">კალათაში</div>
              </div>
            </section>

            <section className="panel">
              <h2>პირადი მონაცემები</h2>
              <form id="profile-form" onSubmit={handleSaveProfile}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="profile-name">სახელი და გვარი</label>
                    <input
                      type="text"
                      id="profile-name"
                      placeholder="მაგ: დავით კაპანაძე"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="profile-phone">ტელეფონის ნომერი</label>
                    <input
                      type="tel"
                      id="profile-phone"
                      placeholder="599 12 34 56"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="profile-address">მიწოდების მისამართი</label>
                    <input
                      type="text"
                      id="profile-address"
                      placeholder="ქალაქი, ქუჩა, ბინა"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="scent-pref">საყვარელი არომატის ტიპი</label>
                    <select
                      id="scent-pref"
                      value={scentPref}
                      onChange={(e) => setScentPref(e.target.value)}
                    >
                      <option value="">აირჩიე...</option>
                      <option value="ტკბილი / ვანილი">ტკბილი / ვანილი</option>
                      <option value="ხის / თამბაქო">ხის / თამბაქო</option>
                      <option value="ციტრუსის / სუფთა">ციტრუსის / სუფთა</option>
                      <option value="ყვავილოვანი / ნაზი">ყვავილოვანი / ნაზი</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="save-btn">
                  ცვლილებების შენახვა
                </button>
              </form>
            </section>

            <section className="panel">
              <h2>შეკვეთების ისტორია</h2>
              <div className="orders-list" id="orders-list">
                {userOrders.length === 0 ? (
                  <div className="empty-orders">
                    ჯერ არ გაქვს გაფორმებული შეკვეთა.
                  </div>
                ) : (
                  [...userOrders].reverse().map((order) => (
                    <div className="order-card" key={order.id}>
                      <div className="order-info">
                        <h4>შეკვეთა #{order.id}</h4>
                        <p>
                          {order.date} · {order.payment} ·{" "}
                          {order.items ? order.items.length : 0} სუნამო
                        </p>
                      </div>
                      <div className="order-meta">
                        <div className="order-price">
                          ${Number(order.total || 0).toFixed(2)}
                        </div>
                        <span className="order-status">
                          {order.status || "გაფორმებულია"}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        </div>
      </main>

      {toast && (
        <div className="toast" id="toast" style={{ display: "block" }}>
          {toast}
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