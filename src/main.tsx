import { lazy, Suspense } from "react";
const Laboratory = lazy(() => import("./ntl/Laboratory"));
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {new URLSearchParams(location.search).has("labor") ? (
      <Suspense fallback="Labor lädt …">
        <Laboratory />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
