import { useEffect, useState } from "react";
import { PRIORITATI } from "../constants.js";
import styles from "./TaskForm.module.css";

const TITLU_MAX = 100;

function valoareDateTimeLocal(value) {
  if (!value) return "";

  // MariaDB poate trimite "YYYY-MM-DD HH:mm:ss".
  const normalizat = String(value).replace(" ", "T");
  return normalizat.slice(0, 16);
}

export default function TaskForm({
  onAdd,
  onUpdate,
  categorii = [],
  activitate = null,
  onCancel,
}) {
  const esteEditare = Boolean(activitate);

  const [titlu, setTitlu] = useState(activitate?.titlu ?? "");
  const [prioritate, setPrioritate] = useState(activitate?.prioritate ?? "medie");
  const [categorieId, setCategorieId] = useState(
    activitate?.categorie_id != null ? String(activitate.categorie_id) : ""
  );
  const [dataActivitatii, setDataActivitatii] = useState(
    valoareDateTimeLocal(activitate?.data_activitatii)
  );
  const [gata, setGata] = useState(activitate?.gata ?? false);
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  useEffect(() => {
    setTitlu(activitate?.titlu ?? "");
    setPrioritate(activitate?.prioritate ?? "medie");
    setCategorieId(
      activitate?.categorie_id != null ? String(activitate.categorie_id) : ""
    );
    setDataActivitatii(valoareDateTimeLocal(activitate?.data_activitatii));
    setGata(activitate?.gata ?? false);
    setEroare("");
  }, [activitate]);

  function valideaza() {
    const t = titlu.trim();

    if (!t) return "Titlul este obligatoriu.";
    if (t.length > TITLU_MAX) {
      return `Titlul poate avea maximum ${TITLU_MAX} de caractere.`;
    }
    if (!dataActivitatii) return "Data și ora activității sunt obligatorii.";

    const data = new Date(dataActivitatii);
    if (Number.isNaN(data.getTime())) return "Data activității nu este validă.";

    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setEroare("");
    setTrimite(true);

    const date = {
      titlu: titlu.trim(),
      prioritate,
      categorie_id: categorieId === "" ? null : Number(categorieId),
      data_activitatii: dataActivitatii,
      ...(esteEditare ? { gata } : { gata: false }),
    };

    try {
      if (esteEditare) {
        await onUpdate(activitate.id, date);
      } else {
        await onAdd(date);
        setTitlu("");
        setPrioritate("medie");
        setCategorieId("");
        setDataActivitatii("");
      }
    } catch (err) {
      setEroare(err.message || "Activitatea nu a putut fi salvată.");
    } finally {
      setTrimite(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <label>
        Titlu
        <input
          type="text"
          value={titlu}
          onChange={(e) => setTitlu(e.target.value)}
          placeholder="Ex: Workshop de React"
          maxLength={TITLU_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>

      <label>
        Prioritate
        <select
          value={prioritate}
          onChange={(e) => setPrioritate(e.target.value)}
          data-testid="form-prioritate"
        >
          {PRIORITATI.map((p) => (
            <option key={p.value} value={p.value}>{p.label}</option>
          ))}
        </select>
      </label>

      <label>
        Categorie
        <select
          value={categorieId}
          onChange={(e) => setCategorieId(e.target.value)}
          data-testid="form-categorie_id"
        >
          <option value="">Fără categorie</option>
          {categorii.map((categorie) => (
            <option key={categorie.id} value={categorie.id}>{categorie.nume}</option>
          ))}
        </select>
      </label>

      <label>
        Data și ora activității
        <input
          type="datetime-local"
          value={dataActivitatii}
          onChange={(e) => setDataActivitatii(e.target.value)}
          required
          data-testid="form-data-activitatii"
        />
      </label>

      {esteEditare && (
        <label>
          <input
            type="checkbox"
            checked={gata}
            onChange={(e) => setGata(e.target.checked)}
            data-testid="form-gata"
          />
          Activitate finalizată
        </label>
      )}

      {eroare && <p className="error" data-testid="form-error">{eroare}</p>}

      <button
        type="submit"
        className={styles.submit}
        disabled={trimite}
        data-testid="form-submit"
      >
        {trimite ? "Se salvează..." : esteEditare ? "Salvează modificările" : "Adaugă"}
      </button>

      {esteEditare && onCancel && (
        <button type="button" onClick={onCancel}>Anulează</button>
      )}
    </form>
  );
}
