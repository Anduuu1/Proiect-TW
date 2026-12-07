
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  fetchActivitate,
  fetchCategorii,
  updateActivitate,
  deleteActivitate,
} from "../api.js";

import { ETICHETE_PRIORITATE } from "../constants.js";
import TaskForm from "../components/TaskForm.jsx";
import styles from "./TaskDetaliuPage.module.css";

export default function TaskDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activitate, setActivitate] = useState(null);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const [activitateData, categoriiData] = await Promise.all([
          fetchActivitate(id),
          fetchCategorii(),
        ]);

        if (!ignore) {
          setActivitate(activitateData);
          setCategorii(categoriiData);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleUpdate(activitateId, changes) {
    try {
      const actualizata = await updateActivitate(
        activitateId,
        changes
      );

      setActivitate(actualizata);
      setEditare(false);
      setError(null);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function handleDelete() {
    const confirmare = window.confirm(
      "Sigur vrei să ștergi această activitate?"
    );

    if (!confirmare) return;

    try {
      await deleteActivitate(id);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="container">
      <section className="panel">

        <Link to="/" className={styles.backLink}>
          <span className={styles.backArrow}>←</span>
          <span>Activități</span>
        </Link>

        {loading && (
          <p className="info" data-testid="loading">
            Se încarcă detaliile activității...
          </p>
        )}

        {error && (
          <p className="error" data-testid="error">
            Nu am putut efectua operația: {error}
          </p>
        )}

        {!loading && !error && activitate && (
          <div data-testid="detail">

            {editare ? (
              <>
                <h2>Editează activitatea</h2>

                <TaskForm
                  activitate={activitate}
                  categorii={categorii}
                  onUpdate={handleUpdate}
                  onCancel={() => setEditare(false)}
                />
              </>
            ) : (
              <>
                <h2 data-testid="detail-title">
                  {activitate.titlu}
                </h2>

                <p>
                  <strong>ID:</strong> {activitate.id}
                </p>

                <p>
                  <strong>Prioritate:</strong>{" "}
                  {ETICHETE_PRIORITATE[activitate.prioritate] ??
                    activitate.prioritate}
                </p>

                <p>
                  <strong>Categorie:</strong>{" "}
                  {activitate.categorie || "Fără categorie"}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  {activitate.gata ? "Finalizată" : "În derulare"}
                </p>

                {activitate.data_activitatii && (
                  <p>
                    <strong>Data activității:</strong>{" "}
                    {new Date(
                      String(activitate.data_activitatii).replace(" ", "T")
                    ).toLocaleString("ro-RO", {
                      dateStyle: "long",
                      timeStyle: "short",
                    })}
                  </p>
                )}

                <div className={styles.actions}>
                  <button
                    type="button"
                    className={styles.editButton}
                    onClick={() => setEditare(true)}
                    data-testid="detail-edit"
                  >
                    ✏️ Editează
                  </button>

                  <button
                    type="button"
                    className={styles.deleteButton}
                    onClick={handleDelete}
                    data-testid="detail-delete"
                  >
                    🗑️ Șterge
                  </button>
                </div>
              </>
            )}

          </div>
        )}
      </section>
    </main>
  );
}
