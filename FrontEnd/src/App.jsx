import { useEffect } from "react";
import { Route, Routes, useLocation, Outlet } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import Termos from "./pages/Termos";
import Cadastro from "./pages/Cadastro";
import Cliente1 from "./pages/Cliente1";
import Cliente2 from "./pages/Cliente2";
import Cliente3 from "./pages/Cliente3";
import Cliente4 from "./pages/Cliente4";
import Cliente5 from "./pages/Cliente5";
import Cliente6 from "./pages/Cliente6";
import Cliente7 from "./pages/Cliente7";
import Login from "./pages/Login";
import Loja1 from "./pages/Loja1";
import Loja2 from "./pages/Loja2";
import Loja3 from "./pages/Loja3";
import Loja4 from "./pages/Loja4";
import RotaPrivada from "./components/rotaPrivada";
import Acessibilidade from "./components/Acessibilidade";

const styles = {
  "/": "style.css",
  "/termos": "termos.css",
  "/cadastro": "cadastro.css",
  "/cliente1": "cliente1.css",
  "/cliente2": "cliente2.css",
  "/cliente3": "cliente3.css",
  "/cliente4": "cliente4.css",
  "/cliente5": "cliente5.css",
  "/cliente6": "cliente6.css",
  "/cliente7": "cliente7.css",
  "/login": "login.css",
  "/loja1": "loja1.css",
  "/loja2": "loja2.css",
  "/loja3": "loja3.css",
  "/loja4": "loja4.css",
};

let currentRequestId = 0;

function switchStyle(pathname) {
  let cleanPath = pathname.toLowerCase().replace(/\/$/, "") || "/";

  if (/^\/cliente3\/\d+$/.test(cleanPath)) {
    cleanPath = "/cliente3";
  }

  const targetFile = styles[cleanPath] || "style.css";

  const allActive = Array.from(
    document.querySelectorAll("link[data-route-css]")
  );

  if (
    allActive.length === 1 &&
    allActive[0].dataset.routeCss === targetFile
  ) {
    return;
  }

  const requestId = ++currentRequestId;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `/styles/${targetFile}`;
  link.dataset.routeCss = targetFile;

  const cleanupOldLinks = () => {
    if (requestId !== currentRequestId) {
      link.remove();
      return;
    }

    document.querySelectorAll("link[data-route-css]").forEach((el) => {
      if (el !== link) el.remove();
    });
  };

  link.onload = cleanupOldLinks;
  link.onerror = cleanupOldLinks;

  document.head.appendChild(link);
}

function preloadAllStyles() {
  Object.values(styles).forEach((file) => {
    const existingPreload = document.querySelector(
      `link[rel="preload"][href="/styles/${file}"]`,
    );
    if (!existingPreload) {
      const preload = document.createElement("link");
      preload.rel = "preload";
      preload.as = "style";
      preload.href = `/styles/${file}`;
      document.head.appendChild(preload);
    }
  });
}

function AnimatedLayout() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      style={{ width: "100%" }}
    >
      <Outlet />
    </motion.div>
  );
}

function IconeXicara({ cor }) {
  return (
    <div
      style={{
        width: "34px",
        height: "34px",
        borderRadius: "10px",
        background: "rgba(229, 169, 59, 0.16)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke={cor}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path className="vc-vapor" d="M8 3v2M12 2v3M16 3v2" />
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
      </svg>
    </div>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    preloadAllStyles();
  }, []);

  useEffect(() => {
    switchStyle(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    document.querySelectorAll("main").forEach((main) => {
      main.id = "conteudo-principal";
      main.tabIndex = -1;
    });
  }, [location.pathname]);

  return (
    <>
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo principal
      </a>
      <Acessibilidade />
      <style>{`
        @keyframes vcToastSlide {
          0% {
            opacity: 0;
            transform: translateY(-18px) scale(0.94);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes vcVaporSubindo {
          0%, 100% {
            opacity: 0.35;
            transform: translateY(0);
          }
          50% {
            opacity: 1;
            transform: translateY(-2px);
          }
        }
        div[role="status"] {
          animation: vcToastSlide 0.35s cubic-bezier(0.21, 1.02, 0.73, 1) forwards;
        }
        .vc-vapor {
          animation: vcVaporSubindo 2s ease-in-out infinite;
        }
      `}</style>

      <Toaster
        position="top-right"
        gutter={12}
        containerStyle={{
          zIndex: 99999,
          top: 24,
          right: 24,
        }}
        toastOptions={{
          duration: 3500,
          style: {
            fontFamily: "'Poppins', sans-serif",
            background: "linear-gradient(135deg, #2C1B12 0%, #1A0F0A 100%)",
            color: "#FAF6F0",
            border: "1px solid rgba(229, 169, 59, 0.45)",
            borderLeft: "4px solid #E5A93B",
            borderRadius: "14px",
            padding: "12px 16px",
            fontSize: "13.5px",
            fontWeight: "500",
            boxShadow: "0 14px 30px -6px rgba(18, 10, 6, 0.55)",
            maxWidth: "380px",
            gap: "12px",
          },
          success: {
            icon: <IconeXicara cor="#E5A93B" />,
            style: {
              background: "linear-gradient(135deg, #2C1B12 0%, #1A0F0A 100%)",
              color: "#FAF6F0",
              border: "1px solid rgba(229, 169, 59, 0.45)",
              borderLeft: "4px solid #E5A93B",
            },
          },
          error: {
            icon: <IconeXicara cor="#E87A5D" />,
            style: {
              background: "linear-gradient(135deg, #331410 0%, #1F0B09 100%)",
              color: "#FDECE8",
              border: "1px solid rgba(232, 122, 93, 0.45)",
              borderLeft: "4px solid #D9534F",
            },
          },
        }}
      />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route element={<AnimatedLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/termos" element={<Termos />} />
            <Route path="/cadastro" element={<Cadastro />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/cliente1"
              element={
                <RotaPrivada>
                  <Cliente1 />
                </RotaPrivada>
              }
            />
            <Route
              path="/cliente2"
              element={
                <RotaPrivada>
                  <Cliente2 />
                </RotaPrivada>
              }
            />
            <Route
              path="/cliente3/:id"
              element={
                <RotaPrivada>
                  <Cliente3 />
                </RotaPrivada>
              }
            />
            <Route
              path="/cliente4"
              element={
                <RotaPrivada>
                  <Cliente4 />
                </RotaPrivada>
              }
            />
            <Route
              path="/cliente5"
              element={
                <RotaPrivada>
                  <Cliente5 />
                </RotaPrivada>
              }
            />
            <Route
              path="/cliente6"
              element={
                <RotaPrivada>
                  <Cliente6 />
                </RotaPrivada>
              }
            />
            <Route
              path="/cliente7"
              element={
                <RotaPrivada>
                  <Cliente7 />
                </RotaPrivada>
              }
            />
            <Route
              path="/loja1"
              element={
                <RotaPrivada tipoPermitido="loja">
                  <Loja1 />
                </RotaPrivada>
              }
            />
            <Route
              path="/loja2"
              element={
                <RotaPrivada tipoPermitido="loja">
                  <Loja2 />
                </RotaPrivada>
              }
            />
            <Route
              path="/loja3"
              element={
                <RotaPrivada tipoPermitido="loja">
                  <Loja3 />
                </RotaPrivada>
              }
            />
            <Route
              path="/loja4"
              element={
                <RotaPrivada tipoPermitido="loja">
                  <Loja4 />
                </RotaPrivada>
              }
            />
          </Route>
        </Routes>
      </AnimatePresence>
    </>
  );
}
