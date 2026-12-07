
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProfiluri } from "../api";

export default function MembriPage() {
  const [membri, setMembri] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMembri() {
      try {
        const data = await fetchProfiluri();
        setMembri(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadMembri();
  }, []);

  if (loading) return <p>Se încarcă membrii...</p>;
  if (error) return <p>Eroare: {error}</p>;

  return (
    <section style={{ maxWidth: "1100px", width: "100%", margin: "0 auto" }}>
      <h1 style={{ color: "var(--text)", marginBottom: "8px" }}>
        Comunitatea UniHub
      </h1>

      <p style={{ color: "var(--muted)", marginBottom: "28px" }}>
        Descoperă membrii comunității noastre.
      </p>

      {membri.length === 0 ? (
        <p>Nu există încă membri.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
            gap: "20px",
          }}
        >
          {membri.map((membru) => (
            <article
              key={membru.id}
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "16px",
                padding: "22px",
                textAlign: "center",
                boxShadow: "0 4px 14px rgba(0,0,0,0.05)",
              }}
            >
              {membru.avatar_url ? (
                <img
                  src={membru.avatar_url}
                  alt={`Avatar ${membru.nume}`}
                  style={{
                    width: "82px",
                    height: "82px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    marginBottom: "12px",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "82px",
                    height: "82px",
                    borderRadius: "50%",
                    background: "#eee8ff",
                    color: "#6948d8",
                    display: "grid",
                    placeItems: "center",
                    fontSize: "30px",
                    fontWeight: "700",
                    margin: "0 auto 12px",
                  }}
                >
                  {membru.nume?.charAt(0).toUpperCase()}
                </div>
              )}

              <h3 style={{ margin: "5px 0 8px", color: "var(--text)" }}>
                {membru.nume}
              </h3>

              <p
                style={{
                  color: "var(--muted)",
                  minHeight: "42px",
                  fontSize: "14px",
                }}
              >
                {membru.descriere || "Membru al comunității UniHub"}
              </p>

              <Link
                to={`/membri/${membru.id}`}
                style={{
                  display: "inline-block",
                  marginTop: "12px",
                  padding: "9px 18px",
                  borderRadius: "9px",
                  background: "#6948d8",
                  color: "white",
                  textDecoration: "none",
                  fontWeight: "600",
                }}
              >
                Vezi profilul
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
