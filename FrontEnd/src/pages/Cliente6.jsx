import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";

const ETAPAS = [
  {
    id: 0,
    titulo: "Pedido recebido",
    subtitulo: "A Casa Orfeu já recebeu seu pedido.",
    icone: "✓",
    pinoTop: "45%",
    pinoLeft: "18.7%",
    rotaX: 150,
    rotaY: 145,
  },
  {
    id: 1,
    titulo: "Em preparo",
    subtitulo: "Seu café está sendo preparado com carinho.",
    icone: "☕",
    pinoTop: "45%",
    pinoLeft: "18.7%",
    rotaX: 150,
    rotaY: 145,
  },
  {
    id: 2,
    titulo: "A caminho",
    subtitulo: "Seu café está a caminho.",
    icone: "🛵",
    pinoTop: "76%",
    pinoLeft: "59.3%",
    rotaX: 475,
    rotaY: 245,
  },
  {
    id: 3,
    titulo: "Entregue",
    subtitulo: "Pedido entregue. Bom proveito!",
    icone: "🏠",
    pinoTop: "92%",
    pinoLeft: "85%",
    rotaX: 680,
    rotaY: 295,
  },
];

export default function Cliente6() {
  const [etapaAtual, setEtapaAtual] = useState(2);
  const dadosAtuais = ETAPAS[etapaAtual];

  return (
    <>
      <Header />
      <main>
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <h2 className="p1">pedido confirmado - Vinni-Coffee</h2>
          <AnimatePresence mode="wait">
            <motion.h1
              key={etapaAtual}
              className="p2"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {dadosAtuais.subtitulo}
            </motion.h1>
          </AnimatePresence>
        </motion.div>

        <motion.div
          className="mapa-container"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
        >
          <svg
            className="mapa-svg"
            viewBox="0 0 800 320"
            preserveAspectRatio="none"
          >
            <g
              stroke="#ffffff"
              strokeWidth="14"
              strokeLinecap="round"
              opacity="0.85"
            >
              <line x1="-50" y1="260" x2="350" y2="-20" />
              <line x1="180" y1="340" x2="580" y2="20" />
              <line x1="80" y1="60" x2="850" y2="280" />
              <line x1="250" y1="-20" x2="850" y2="160" />
              <line x1="320" y1="340" x2="620" y2="120" />
            </g>

            <line
              x1="150"
              y1="145"
              x2="680"
              y2="295"
              stroke="#d9912b"
              strokeWidth="3"
              strokeDasharray="6 6"
              strokeLinecap="round"
              opacity="0.5"
              className="rota-pontilhada-animada"
            />

            <motion.line
              x1="150"
              y1="145"
              animate={{
                x2: dadosAtuais.rotaX,
                y2: dadosAtuais.rotaY,
              }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              stroke="#d9912b"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="rota-solida"
            />
          </svg>

          <motion.div
            className="marcador-loja"
            style={{ top: "34%", left: "18.7%" }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <motion.div
              className={`icone-cafe ${etapaAtual === 1 ? "preparando" : ""}`}
              animate={etapaAtual === 1 ? { scale: [1, 1.12, 1] } : { scale: 1 }}
              transition={{ repeat: etapaAtual === 1 ? Infinity : 0, duration: 1.5 }}
            >
              ☕
            </motion.div>
            <div className="card-endereco">
              <strong>Casa Orfeu</strong>
              <span>Rua Harmonia, 229</span>
            </div>
          </motion.div>

          <AnimatePresence>
            {etapaAtual >= 2 && (
              <motion.div
                className="marcador-entregador"
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  top: dadosAtuais.pinoTop,
                  left: dadosAtuais.pinoLeft,
                }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <div className="pino-flutuante">
                  <div className="pino-gota">
                    <div className="pino-ponto"></div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            className="marcador-destino"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.25 }}
          >
            Seu endereço
          </motion.div>
        </motion.div>

        <motion.div
          className="etapas-container"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="linha-progresso-fundo">
            <motion.div
              className="linha-progresso-ativa"
              animate={{
                width: `${(etapaAtual / (ETAPAS.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>

          {ETAPAS.map((etapa, index) => {
            const concluida = index < etapaAtual;
            const ativa = index === etapaAtual;

            return (
              <motion.button
                key={etapa.id}
                type="button"
                onClick={() => setEtapaAtual(index)}
                className={`etapa-item ${concluida ? "concluida" : ""} ${
                  ativa ? "ativa" : ""
                }`}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="etapa-circulo"
                  animate={{ scale: ativa ? 1.12 : 1 }}
                  transition={{ duration: 0.25 }}
                >
                  <span>{etapa.icone}</span>
                </motion.div>
                <span className="etapa-titulo">{etapa.titulo}</span>
              </motion.button>
            );
          })}
        </motion.div>
      </main>
    </>
  );
}
