import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { StoreProvider, useStore } from "./store/StoreContext";
import { HomePage } from "./features/home/HomePage";
import { OnboardingPage } from "./features/onboarding/OnboardingPage";
import { getHomePath } from "./lib/appLanguage";
import "./styles/appShell.css";

function normalizePath(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname || "/";
}

function AppRoutes() {
  const { state } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const homePath = getHomePath(state.settings.language);
  const path = normalizePath(location.pathname);

  useEffect(() => {
    if (!state.settings.onboardingCompleted) return;
    if (path !== "/" && path !== "/ja") return;
    if (path === homePath) return;
    navigate(homePath, { replace: true, state: location.state });
  }, [homePath, location.state, navigate, path, state.settings.onboardingCompleted]);

  if (!state.settings.onboardingCompleted) {
    return <OnboardingPage />;
  }

  if (path === "/settings") {
    return <Navigate to={homePath} replace state={{ openSettings: true }} />;
  }

  if (path !== "/" && path !== "/ja") {
    return <Navigate to={homePath} replace />;
  }

  return <HomePage />;
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <div className="appShell">
          <AppRoutes />
        </div>
        <Analytics />
      </BrowserRouter>
    </StoreProvider>
  );
}
