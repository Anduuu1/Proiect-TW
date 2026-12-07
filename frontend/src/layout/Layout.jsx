
import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import { useAuth } from "../auth/AuthContext.jsx";
import { fetchOnlineCount } from "../api.js";

import styles from "./Layout.module.css";
import unihubLogo from "../assets/unihub-logo.png";

function navClass({ isActive }) {
  return isActive
    ? `${styles.link} ${styles.active}`
    : styles.link;
}

function GraduationCap() {
  return (
    <svg
      className={styles.capIcon}
      viewBox="0 0 48 48"
      role="img"
      aria-label="Logo UniHub"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 17.5 24 7l20 10.5L24 28 4 17.5Z"
        fill="currentColor"
      />

      <path
        d="M12 22v10c6.8 5.2 17.2 5.2 24 0V22L24 28 12 22Z"
        fill="currentColor"
        opacity=".82"
      />

      <path
        d="M43.5 18v13"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <circle
        cx="43.5"
        cy="33.5"
        r="2.5"
        fill="currentColor"
      />
    </svg>
  );
}

function PandaCursor() {
  useEffect(() => {
    const panda = document.createElement("div");

    panda.textContent = "🐼";

    Object.assign(panda.style, {
      position: "fixed",
      top: "0",
      left: "0",
      zIndex: "999999",
      pointerEvents: "none",
      fontSize: "25px",
      lineHeight: "1",
      transform: "translate(3px, 3px)",
      display: "none",
      userSelect: "none",
    });

    const cursorStyle = document.createElement("style");

    cursorStyle.textContent = `
      *, *::before, *::after {
        cursor: none !important;
      }
    `;

    document.head.appendChild(cursorStyle);
    document.body.appendChild(panda);

    function movePanda(event) {
      panda.style.display = "block";
      panda.style.left = `${event.clientX}px`;
      panda.style.top = `${event.clientY}px`;
    }

    function hidePanda() {
      panda.style.display = "none";
    }

    window.addEventListener("mousemove", movePanda);
    document.addEventListener("mouseleave", hidePanda);

    return () => {
      window.removeEventListener("mousemove", movePanda);
      document.removeEventListener("mouseleave", hidePanda);

      panda.remove();
      cursorStyle.remove();
    };
  }, []);

  return null;
}

export default function Layout() {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [onlineCount, setOnlineCount] = useState(null);

  // Actualizarea numărului de membri online
  useEffect(() => {
    if (!user) {
      setOnlineCount(null);
      return;
    }

    let activ = true;

    async function incarcaMembriOnline() {
      try {
        const data = await fetchOnlineCount();

        if (activ) {
          setOnlineCount(data.total);
        }
      } catch (error) {
        console.error(
          "Nu s-a putut încărca numărul membrilor online:",
          error
        );
      }
    }

    incarcaMembriOnline();

    const interval = setInterval(
      incarcaMembriOnline,
      30000
    );

    return () => {
      activ = false;
      clearInterval(interval);
    };
  }, [user]);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className={styles.shell}>
      <PandaCursor />

      <header className={styles.header}>
        {/* Acțiuni cont */}
        {user && (
          <div className={styles.accountActions}>
            <span className={styles.user}>
              Salut, {user.nume}!
            </span>

            <button
              className={styles.logout}
              onClick={handleLogout}
              data-testid="logout"
            >
              Ieșire
            </button>
          </div>
        )}

        <div className={styles.headerCenter}>
          {/* Logo și numele platformei */}
          <div className={styles.brand}>
            <GraduationCap />

            <span className={styles.brandName}>
              Uni<span>Hub</span>
            </span>
          </div>

          <p className={styles.tagline}>
            Comunitatea studenților, într-un singur loc.
          </p>

          {/* Membri online */}
          {user && (
            <div className={styles.onlineIndicator}>
              <span className={styles.onlineDot} />

              {onlineCount === null
                ? "Se verifică membrii online..."
                : `${onlineCount} membri online`}
            </div>
          )}

          {/* Navigare */}
          <nav
            className={styles.nav}
            data-testid="nav"
            aria-label="Navigare principală"
          >
            {user && (
              <>
                <NavLink
                  to="/"
                  end
                  className={navClass}
                >
                  Activități
                </NavLink>

                <NavLink
                  to="/evenimente"
                  className={navClass}
                >
                  Evenimente
                </NavLink>

                <NavLink
                  to="/membri"
                  className={navClass}
                >
                  Membri
                </NavLink>

                <NavLink
                  to={`/membri/${user.id}`}
                  className={navClass}
                >
                  Profilul meu
                </NavLink>
              </>
            )}

            <NavLink
              to="/despre"
              className={navClass}
            >
              Despre
            </NavLink>

            {!user && (
              <>
                <NavLink
                  to="/login"
                  className={navClass}
                >
                  Autentificare
                </NavLink>

                <NavLink
                  to="/register"
                  className={navClass}
                >
                  Cont nou
                </NavLink>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Conținutul paginilor */}
      <main className={styles.main}>
        <Outlet />
      </main>

      {/* Footer */}
<footer className={styles.footer}>
  <img
    src={unihubLogo}
    alt="UniHub - Panda"
    className={styles.footerLogo}
  />
</footer>
    </div>
  );
}
