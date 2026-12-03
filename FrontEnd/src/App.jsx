import { useEffect } from "react";
import { Route, Routes, useLocation, Outlet } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Cliente1 from "./pages/Cliente1";
import Cliente2 from "./pages/Cliente2";
import Cliente3 from "./pages/Cliente3";
import Cliente4 from "./pages/Cliente4";
import Cliente5 from "./pages/Cliente5";
import Cliente6 from "./pages/Cliente6";
import Cliente7 from "./pages/Cliente7";
import Loja1 from "./pages/Loja1";

const styles = {
  "/": "style.css",
  "/login": "login.css",
  "/cliente1": "cliente1.css",
  "/cliente2": "cliente2.css",
  "/cliente3": "cliente3.css",
  "/cliente4": "cliente4.css",
  "/cliente5": "cliente5.css",
  "/cliente6": "cliente6.css",
  "/cliente7": "cliente7.css",
  "/loja1": "loja1.css",
};

function switchStyle(pathname) {

  const cleanPath = pathname.toLowerCase().replace(/\/$/, "") || "/";
  const targetFile = styles[cleanPath] || "style.css";

  
  document
    .querySelectorAll("link[data-route-css]")
    .forEach((el) => el.remove());


  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `/styles/${targetFile}`;
  link.dataset.routeCss = targetFile;
  document.head.appendChild(link);
}

function AnimatedLayout() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      style={{ width: "100%" }}
    >
      <Outlet />
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

 
  useEffect(() => {
    switchStyle(location.pathname);
  }, []);

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => switchStyle(location.pathname)}
    >
      <Routes location={location} key={location.pathname}>
        <Route element={<AnimatedLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cliente1" element={<Cliente1 />} />
          <Route path="/cliente2" element={<Cliente2 />} />
          <Route path="/cliente3" element={<Cliente3 />} />
          <Route path="/cliente4" element={<Cliente4 />} />
          <Route path="/cliente5" element={<Cliente5 />} />
          <Route path="/cliente6" element={<Cliente6 />} />
          <Route path="/cliente7" element={<Cliente7 />} />
          <Route path="/loja1" element={<Loja1 />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
