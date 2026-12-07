
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { fetchProfil, updateProfil } from "../api";
import { useAuth } from "../auth/AuthContext";

export default function ProfilPage() {
  const { id } = useParams();
  const { user } = useAuth();

  const esteProfilulMeu = Number(user?.id) === Number(id);

  const [profil, setProfil] = useState(null);
  const [nume, setNume] = useState("");
  const [descriere, setDescriere] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfil() {
      try {
        const data = await fetchProfil(id);

        setProfil(data);
        setNume(data.nume || "");
        setDescriere(data.descriere || "");
        setAvatarUrl(data.avatar_url || "");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProfil();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const updated = await updateProfil({
        nume,
        descriere,
        avatar_url: avatarUrl || null,
      });

      setProfil(updated);
      setNume(updated.nume || "");
      setDescriere(updated.descriere || "");
      setAvatarUrl(updated.avatar_url || "");
      setMessage("Profilul a fost actualizat cu succes!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p>Se încarcă profilul...</p>;

  if (error && !profil) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  if (!profil) return <p>Profilul nu a fost găsit.</p>;

  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid var(--border)",
    borderRadius: "9px",
    background: "var(--bg)",
    color: "var(--text)",
    font: "inherit",
    boxSizing: "border-box",
  };

  return (
    <section
      style={{
        maxWidth: "650px",
        width: "100%",
        margin: "0 auto",
        padding: "28px",
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "18px",
        boxSizing: "border-box",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "28px" }}>
        {profil.avatar_url ? (
          <img
            src={profil.avatar_url}
            alt={`Avatar ${profil.nume}`}
            style={{
              width: "115px",
              height: "115px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
        ) : (
          <div
            style={{
              width: "115px",
              height: "115px",
              borderRadius: "50%",
              background: "#eee8ff",
              color: "#6948d8",
              display: "grid",
              placeItems: "center",
              fontSize: "42px",
              fontWeight: "700",
              margin: "0 auto",
            }}
          >
            {profil.nume?.charAt(0).toUpperCase()}
          </div>
        )}

        <h1 style={{ color: "var(--text)", marginBottom: "5px" }}>
          {profil.nume}
        </h1>

        <p style={{ color: "var(--muted)" }}>
          Membru UniHub
        </p>
      </div>

      {!esteProfilulMeu ? (
        <p style={{ color: "var(--text)", textAlign: "center" }}>
          {profil.descriere || "Acest membru nu a adăugat încă o descriere."}
        </p>
      ) : (
        <>
          <h2 style={{ color: "var(--text)", fontSize: "20px" }}>
            Editează profilul
          </h2>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "16px" }}>
              <label htmlFor="nume" style={{ display: "block", marginBottom: "7px" }}>
                Nume
              </label>
              <input
                id="nume"
                value={nume}
                onChange={(e) => setNume(e.target.value)}
                maxLength={100}
                required
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label htmlFor="descriere" style={{ display: "block", marginBottom: "7px" }}>
                Descriere
              </label>
              <textarea
                id="descriere"
                value={descriere}
                onChange={(e) => setDescriere(e.target.value)}
                maxLength={2000}
                rows={4}
                placeholder="Spune câteva lucruri despre tine..."
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label htmlFor="avatar" style={{ display: "block", marginBottom: "7px" }}>
                Link fotografie de profil
              </label>
              <input
                id="avatar"
                type="url"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://exemplu.ro/avatar.png"
                style={inputStyle}
              />
            </div>

            {message && (
              <p style={{ color: "green" }}>{message}</p>
            )}

            {error && (
              <p style={{ color: "red" }}>{error}</p>
            )}

            <button
              type="submit"
              disabled={saving}
              style={{
                width: "100%",
                padding: "13px",
                border: "none",
                borderRadius: "9px",
                background: "#6948d8",
                color: "white",
                fontWeight: "700",
                fontSize: "15px",
                cursor: saving ? "wait" : "pointer",
              }}
            >
              {saving ? "Se salvează..." : "Salvează profilul"}
            </button>
          </form>
        </>
      )}
    </section>
  );
}
