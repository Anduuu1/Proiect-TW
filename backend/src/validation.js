export const PRIORITATI = ["mica", "medie", "mare"];

const TITLU_MAX = 100;

function valideazaDataActivitatii(value) {
  if (typeof value !== "string" || !value.trim()) {
    return null;
  }

  // datetime-local trimite YYYY-MM-DDTHH:mm; păstrăm ora locală în DATETIME.
  const match = value.match(/^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/);

  if (!match) return null;

  const [, data, ora, minut, secunda = "00"] = match;
  const verificare = new Date(`${data}T${ora}:${minut}:${secunda}`);

  if (Number.isNaN(verificare.getTime())) return null;

  return `${data} ${ora}:${minut}:${secunda}`;
}

export function valideazaActivitate(body = {}, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!partial || body.titlu !== undefined) {
    const titlu = typeof body.titlu === "string" ? body.titlu.trim() : "";

    if (!titlu) {
      erori.push("Titlul este obligatoriu.");
    } else if (titlu.length > TITLU_MAX) {
      erori.push(`Titlul poate avea maximum ${TITLU_MAX} de caractere.`);
    } else {
      date.titlu = titlu;
    }
  }

  if (!partial || body.prioritate !== undefined) {
    const prioritate = body.prioritate ?? "medie";

    if (!PRIORITATI.includes(prioritate)) {
      erori.push(`Prioritatea trebuie să fie una dintre: ${PRIORITATI.join(", ")}.`);
    } else {
      date.prioritate = prioritate;
    }
  }

  if (body.gata !== undefined) {
    if (typeof body.gata !== "boolean") {
      erori.push("Starea trebuie să fie true sau false.");
    } else {
      date.gata = body.gata;
    }
  } else if (!partial) {
    date.gata = false;
  }

  if (body.categorie_id !== undefined) {
    if (body.categorie_id === null || body.categorie_id === "") {
      date.categorie_id = null;
    } else {
      const categorieId = Number(body.categorie_id);

      if (!Number.isInteger(categorieId) || categorieId <= 0) {
        erori.push("Categoria selectată este invalidă.");
      } else {
        date.categorie_id = categorieId;
      }
    }
  } else if (!partial) {
    date.categorie_id = null;
  }

  if (!partial || body.data_activitatii !== undefined) {
    const data = valideazaDataActivitatii(body.data_activitatii);

    if (!data) {
      erori.push("Data și ora activității sunt obligatorii și trebuie să fie valide.");
    } else {
      date.data_activitatii = data;
    }
  }

  return { erori, date };
}

export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}
