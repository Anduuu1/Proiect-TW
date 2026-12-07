
import { Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout.jsx";
import ProtectedRoute from "./auth/ProtectedRoute.jsx";
import { useAuth } from "./auth/AuthContext.jsx";

import PresenceTracker from "./auth/PresenceTracker.jsx";

import TaskuriPage from "./pages/TaskuriPage.jsx";
import TaskDetaliuPage from "./pages/TaskDetaliuPage.jsx";
import DesprePage from "./pages/DesprePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import MembriPage from "./pages/MembriPage.jsx";
import ProfilPage from "./pages/ProfilPage.jsx";
import EvenimentePage from "./pages/EvenimentePage.jsx";

export default function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Se încarcă UniHub...</div>;
  }

  return (
    <>
      <PresenceTracker user={user} />

      <Routes>
        <Route element={<Layout />}>
          {/* Pagini publice */}
          <Route path="/despre" element={<DesprePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Pagini protejate */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<TaskuriPage />} />

            <Route
              path="/activitati/:id"
              element={<TaskDetaliuPage />}
            />

            <Route
              path="/evenimente"
              element={<EvenimentePage />}
            />

            <Route
              path="/membri"
              element={<MembriPage />}
            />

            <Route
              path="/membri/:id"
              element={<ProfilPage />}
            />
          </Route>

          {/* Pagina 404 */}
          <Route
            path="*"
            element={
              <div style={{ textAlign: "center", padding: "50px" }}>
                <h1>404</h1>
                <p>Pagina nu există.</p>
              </div>
            }
          />
        </Route>
      </Routes>
    </>
  );
}
