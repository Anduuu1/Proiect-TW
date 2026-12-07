
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { fetchActivitati } from "../api.js";
import styles from "./EvenimentePage.module.css";

const zileSaptamana = ["Lun", "Mar", "Mie", "Joi", "Vin", "Sâm", "Dum"];

function dataDinBaza(value) {
  if (!value) return null;

  const text = String(value).replace(" ", "T");
  const d = new Date(text.length === 16 ? `${text}:00` : text);

  return Number.isNaN(d.getTime()) ? null : d;
}

function dataCheie(value) {
  const d = value instanceof Date ? value : dataDinBaza(value);

  if (!d) return "";

  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function formatOra(value) {
  const d = dataDinBaza(value);

  return d
    ? d.toLocaleTimeString("ro-RO", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";
}

export default function EvenimentePage() {
  const [activitati, setActivitati] = useState([]);
  const [loading, setLoading] = useState(true);
  const [eroare, setEroare] = useState("");

  const [lunaCurenta, setLunaCurenta] = useState(() => {
    const azi = new Date();
    return new Date(azi.getFullYear(), azi.getMonth(), 1);
  });

  const [ziSelectata, setZiSelectata] = useState(dataCheie(new Date()));

  useEffect(() => {
    let activ = true;

    async function incarca() {
      try {
        setEroare("");

        const date = await fetchActivitati();

        if (activ) {
          setActivitati(date);
        }
      } catch (error) {
        if (activ) {
          setEroare(error.message || "Nu s-au putut încărca activitățile.");
        }
      } finally {
        if (activ) {
          setLoading(false);
        }
      }
    }

    incarca();

    return () => {
      activ = false;
    };
  }, []);

  const activitatiProgramate = useMemo(
    () => activitati.filter((a) => a.data_activitatii),
    [activitati]
  );

  const zileCalendar = useMemo(() => {
    const an = lunaCurenta.getFullYear();
    const luna = lunaCurenta.getMonth();

    const primaZi = new Date(an, luna, 1);
    const ultimaZi = new Date(an, luna + 1, 0);

    const decalaj = (primaZi.getDay() + 6) % 7;
    const total = Math.ceil((decalaj + ultimaZi.getDate()) / 7) * 7;

    return Array.from({ length: total }, (_, index) => {
      const zi = index - decalaj + 1;
      return zi > 0 && zi <= ultimaZi.getDate() ? zi : null;
    });
  }, [lunaCurenta]);

  const activitatiPeZi = useMemo(
    () =>
      activitatiProgramate
        .filter(
          (a) => dataCheie(a.data_activitatii) === ziSelectata
        )
        .sort(
          (a, b) =>
            dataDinBaza(a.data_activitatii) -
            dataDinBaza(b.data_activitatii)
        ),
    [activitatiProgramate, ziSelectata]
  );

  function schimbaLuna(directie) {
    setLunaCurenta(
      (veche) =>
        new Date(
          veche.getFullYear(),
          veche.getMonth() + directie,
          1
        )
    );
  }

  const lunaText = lunaCurenta.toLocaleDateString("ro-RO", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>COMUNITATE UNIHUB</p>
          <h1>Calendarul activităților</h1>
          <p className={styles.subtitle}>
            Activitățile adăugate pe pagina principală apar automat aici.
          </p>
        </div>
      </div>

      {eroare && (
        <div className={styles.error}>
          {eroare}
        </div>
      )}

      <section className={styles.calendar}>
        <div className={styles.calendarHeader}>
          <button
            className={styles.monthButton}
            onClick={() => schimbaLuna(-1)}
            aria-label="Luna precedentă"
          >
            ‹
          </button>

          <h2>{lunaText}</h2>

          <button
            className={styles.monthButton}
            onClick={() => schimbaLuna(1)}
            aria-label="Luna următoare"
          >
            ›
          </button>
        </div>

        <div className={styles.calendarGrid}>
          {zileSaptamana.map((zi) => (
            <div key={zi} className={styles.weekday}>
              {zi}
            </div>
          ))}

          {zileCalendar.map((zi, index) => {
            if (!zi) {
              return (
                <div
                  key={`gol-${index}`}
                  className={styles.emptyDay}
                />
              );
            }

            const dataZi = new Date(
              lunaCurenta.getFullYear(),
              lunaCurenta.getMonth(),
              zi
            );

            const cheie = dataCheie(dataZi);

            const areActivitate = activitatiProgramate.some(
              (a) => dataCheie(a.data_activitatii) === cheie
            );

            const selectata = ziSelectata === cheie;
            const azi = dataCheie(new Date()) === cheie;

            return (
              <button
                key={cheie}
                className={[
                  styles.day,
                  selectata ? styles.selectedDay : "",
                  azi ? styles.today : "",
                ].join(" ")}
                onClick={() => setZiSelectata(cheie)}
              >
                <span>{zi}</span>

                {areActivitate && (
                  <span className={styles.eventDot} />
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section className={styles.eventsSection}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>AGENDA TA</p>
            <h2>
              Activități din{" "}
              {new Date(`${ziSelectata}T12:00:00`).toLocaleDateString(
                "ro-RO",
                {
                  day: "numeric",
                  month: "long",
                }
              )}
            </h2>
          </div>

          <span className={styles.eventCount}>
            {activitatiPeZi.length} activități
          </span>
        </div>

        {loading ? (
          <p className={styles.emptyMessage}>
            Se încarcă activitățile...
          </p>
        ) : activitatiPeZi.length === 0 ? (
          <div className={styles.emptyMessage}>
            <span className={styles.emptyIcon}>📅</span>
            <h3>Nicio activitate programată în această zi</h3>
            <p>
              Adaugă o activitate pe pagina principală și setează-i data și ora.
            </p>
          </div>
        ) : (
          <div className={styles.eventList}>
            {activitatiPeZi.map((activitate) => (
              <Link
                key={activitate.id}
                to={`/activitati/${activitate.id}`}
                className={styles.eventCard}
                aria-label={`Deschide detaliile activității ${activitate.titlu}`}
              >
                <div className={styles.eventTime}>
                  {formatOra(activitate.data_activitatii)}
                </div>

                <div className={styles.eventInfo}>
                  <h3>{activitate.titlu}</h3>

                  <div className={styles.eventMeta}>
                    <span>
                      📚 {activitate.categorie || "Fără categorie"}
                    </span>

                    <span>
                      Prioritate: {activitate.prioritate}
                    </span>

                    <span>
                      {activitate.gata ? "✓ Finalizată" : "○ În derulare"}
                    </span>
                  </div>
                </div>

                <div className={styles.eventActions}>
                  <span className={styles.detailsLink}>
                    Detalii
                    <span className={styles.arrow}>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!loading && (
          <p className={styles.subtitle} style={{ marginTop: 18 }}>
            {activitatiProgramate.length} activități cu dată programată în total.
          </p>
        )}
      </section>
    </div>
  );
}
