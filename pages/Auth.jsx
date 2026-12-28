import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

const USERS_KEY = "apios_users";
const USER_KEY = "apios_user";

function readUsers() {
  try {
    const raw = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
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

export default function Auth() {
  const navigate = useNavigate();
  const [isRegisterMode, setIsRegisterMode] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null); // { text, type: "error" | "success" }
  const [existingUser, setExistingUser] = useState(readUser);
  const timerRef = useRef(null);

  useEffect(() => {
    const syncUser = () => setExistingUser(readUser());
    window.addEventListener("storage", syncUser);
    window.addEventListener("apios-storage-update", syncUser);
    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("apios-storage-update", syncUser);
      window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!existingUser) return;
    setMessage({ text: "გადამისამართება პროფილზე...", type: "success" });
    timerRef.current = window.setTimeout(() => {
      navigate("/profile", { replace: true });
    }, 1500);
    return () => window.clearTimeout(timerRef.current);
  }, [existingUser, navigate]);

  function toggleMode() {
    setIsRegisterMode((prev) => !prev);
    setMessage(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();
    const users = readUsers();

    if (isRegisterMode) {
      const exists = users.some((u) => u.email === normalizedEmail);
      if (exists) {
        setMessage({
          text: "ეს ელ. ფოსტა უკვე რეგისტრირებულია!",
          type: "error",
        });
        return;
      }

      const newUser = {
        name: normalizedEmail.split("@")[0],
        email: normalizedEmail,
        password,
      };

      const nextUsers = [...users, newUser];
      localStorage.setItem(USERS_KEY, JSON.stringify(nextUsers));
      localStorage.setItem(
        USER_KEY,
        JSON.stringify({ name: newUser.name, email: newUser.email })
      );
      window.dispatchEvent(new Event("apios-storage-update"));

      setMessage({
        text: "რეგისტრაცია წარმატებით დასრულდა!",
        type: "success",
      });
      timerRef.current = window.setTimeout(() => {
        navigate("/");
      }, 1000);
    } else {
      const found = users.find(
        (u) => u.email === normalizedEmail && u.password === password
      );
      if (!found) {
        setMessage({
          text: "არასწორი ელ. ფოსტა ან პაროლი!",
          type: "error",
        });
        return;
      }

      localStorage.setItem(
        USER_KEY,
        JSON.stringify({ name: found.name, email: found.email })
      );
      window.dispatchEvent(new Event("apios-storage-update"));

      setMessage({
        text: "ავტორიზაცია წარმატებულია!",
        type: "success",
      });
      timerRef.current = window.setTimeout(() => {
        navigate("/");
      }, 1000);
    }
  }

  const alreadyLoggedIn = Boolean(existingUser);

  return (
    <div className="apios-auth">
      <main className="auth-wrapper">
        <div className="auth-card">
          <span className="auth-tag">APIOS Account</span>
          <h1>
            {alreadyLoggedIn
              ? "უკვე შესული ხარ"
              : isRegisterMode
                ? "რეგისტრაცია"
                : "ავტორიზაცია"}
          </h1>
          <p className="auth-subtitle">
            {alreadyLoggedIn
              ? `შენ უკვე გაქვს აქტიური ანგარიში (${existingUser.email}). გადადიხარ პროფილზე...`
              : isRegisterMode
                ? "შექმენი ანგარიში და დაიწყე პრემიუმ სუნამოების შერჩევა"
                : "შედი შენს ანგარიშში კალათისა და შეკვეთების სანახავად"}
          </p>

          {!alreadyLoggedIn && (
            <>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="email">ელ. ფოსტა</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="შეიყვანეთ ელ.ფოსტა"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="password">პაროლი</label>
                  <input
                    type="password"
                    id="password"
                    placeholder={
                      isRegisterMode ? "მოიფიქრეთ პაროლი" : "შეიყვანეთ პაროლი"
                    }
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="submit-btn">
                  {isRegisterMode ? "რეგისტრაცია" : "შესვლა"}
                </button>
              </form>

              <div className="switch-mode">
                <span>
                  {isRegisterMode
                    ? "უკვე გაქვთ ანგარიში?"
                    : "არ გაქვთ ანგარიში?"}
                </span>
                <button type="button" onClick={toggleMode}>
                  {isRegisterMode ? "შესვლა" : "რეგისტრაცია"}
                </button>
              </div>
            </>
          )}

          {message && (
            <div className={`message-box ${message.type}`}>{message.text}</div>
          )}
        </div>
      </main>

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