// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

import SignIn from "./pages/SignIn";
import RegisterPartner from "./pages/RegisterPartner";
import Overview from "./pages/Overview";
import DeliveriesPage from "./pages/DeliveriesPage";
import MenuPage from "./pages/MenuPage";
import ResetPassword from "./pages/ResetPassword";
import SecurityPage from "./pages/SecurityPage";

import AuthGuard from "./components/common/AuthGuard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignIn />} />
        <Route path="/signup" element={<RegisterPartner />} />
        <Route path="/forgot-password" element={<ResetPassword />} />

        <Route
          path="/dashboard"
          element={
            <AuthGuard>
              <Overview />
            </AuthGuard>
          }
        />

        <Route
          path="/foods"
          element={
            <AuthGuard>
              <MenuPage />
            </AuthGuard>
          }
        />

        <Route
          path="/orders"
          element={
            <AuthGuard>
              <DeliveriesPage />
            </AuthGuard>
          }
        />

        <Route
          path="/change-password"
          element={
            <AuthGuard>
              <SecurityPage />
            </AuthGuard>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}