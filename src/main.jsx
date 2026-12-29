import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import router from "./routes/router";
import AuthProvider from "./provider/AuthProvider";

window.addEventListener("vite:preloadError", (event) => {
  const guardKey = "rhythmverse-chunk-reload";
  if (!sessionStorage.getItem(guardKey)) {
    event.preventDefault();
    sessionStorage.setItem(guardKey, "1");
    window.location.reload();
  }
});

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </HelmetProvider>
    </AuthProvider>
  </React.StrictMode>
);
