
// Toate cererile HTTP pentru UniHub stau aici.
export const API_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:3001";

const TOKEN_KEY = "unihub_token";

// Citește tokenul salvat în browser
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

// Salvează sau șterge tokenul
export function setToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

// Funcție apelată automat când serverul răspunde cu 401
let onUnauthorized = () => {};

export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

// Funcție comună pentru cererile către server
async function request(path, options = {}) {
  const token = getToken();

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));

    // Token invalid sau expirat pe o rută protejată
    if (res.status === 401 && token && !path.startsWith("/auth/")) {
      onUnauthorized();
    }

    throw new Error(body.error || `Eroare server: ${res.status}`);
  }

  return res.status === 204 ? null : res.json();
}

// Autentificare
export function login(email, parola) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, parola }),
  });
}

// Înregistrare
export function register(nume, email, parola) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ nume, email, parola }),
  });
}

// Verificarea utilizatorului autentificat
export function fetchMe() {
  return request("/auth/me");
}

// Citirea tuturor activităților
export function fetchActivitati() {
  return request("/activitati");
}

// Citirea unei singure activități după ID
export function fetchActivitate(id) {
  return request(`/activitati/${id}`);
}

// Citirea categoriilor
export function fetchCategorii() {
  return request("/categorii");
}

// Adăugarea unei activități
export function createActivitate(activitate) {
  return request("/activitati", {
    method: "POST",
    body: JSON.stringify(activitate),
  });
}

// Modificarea unei activități
export function updateActivitate(id, changes) {
  return request(`/activitati/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

// Ștergerea unei activități
export function deleteActivitate(id) {
  return request(`/activitati/${id}`, {
    method: "DELETE",
  });
}

// Actualizarea statusului online
export function sendHeartbeat() {
  return request("/presence/heartbeat", {
    method: "POST",
  });
}

// Obține numărul membrilor online
export function fetchOnlineCount() {
  return request("/presence/online");
}

// Obține lista membrilor online
export function fetchOnlineMembers() {
  return request("/presence/members");
}

// PROFILURI

// Obține toți membrii
export function fetchProfiluri() {
  return request("/profiluri");
}

// Obține profilul unui membru
export function fetchProfil(id) {
  return request(`/profiluri/${id}`);
}

// Modifică profilul utilizatorului autentificat
export function updateProfil(changes) {
  return request("/profiluri/me", {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

// =====================================
// EVENIMENTE
// =====================================

export function fetchEvenimente() {
  return request("/evenimente");
}

export function fetchEveniment(id) {
  return request(`/evenimente/${id}`);
}

export function createEveniment(eveniment) {
  return request("/evenimente", {
    method: "POST",
    body: JSON.stringify(eveniment),
  });
}

export function updateEveniment(id, changes) {
  return request(`/evenimente/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deleteEveniment(id) {
  return request(`/evenimente/${id}`, {
    method: "DELETE",
  });
}

export function joinEveniment(id) {
  return request(`/evenimente/${id}/join`, {
    method: "POST",
  });
}

export function leaveEveniment(id) {
  return request(`/evenimente/${id}/join`, {
    method: "DELETE",
  });
}

export function fetchParticipantiEveniment(id) {
  return request(`/evenimente/${id}/participanti`);
}
