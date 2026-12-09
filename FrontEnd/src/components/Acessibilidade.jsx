import { useEffect, useState } from "react";
import "./Acessibilidade.css";

const MIN_FONT_SIZE = 85;
const MAX_FONT_SIZE = 130;
const DEFAULT_FONT_SIZE = 100;

function getInitialFontSize() {
  if (typeof document === "undefined") return DEFAULT_FONT_SIZE;

  const currentSize = Number.parseFloat(document.documentElement.style.fontSize);
  return Number.isFinite(currentSize) ? currentSize : DEFAULT_FONT_SIZE;
}

export default function Acessibilidade() {
  const [aberto, setAberto] = useState(false);
  const [fontSize, setFontSize] = useState(getInitialFontSize);
  const [altoContraste, setAltoContraste] = useState(false);
  const [escalaCinza, setEscalaCinza] = useState(false);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}%`;
  }, [fontSize]);

  useEffect(() => {
    document.body.classList.toggle("alto-contraste", altoContraste);
  }, [altoContraste]);

  useEffect(() => {
    document.documentElement.classList.toggle("filtro-cinza", escalaCinza);
  }, [escalaCinza]);

  function ajustarFonte(incremento) {
    setFontSize((tamanhoAtual) =>
      Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, tamanhoAtual + incremento)),
    );
  }

  function resetar() {
    setFontSize(DEFAULT_FONT_SIZE);
    setAltoContraste(false);
    setEscalaCinza(false);
  }

  return (
    <aside className={`acessibilidade ${aberto ? "acessibilidade--aberto" : ""}`}>
      <button
        type="button"
        className="acessibilidade__toggle"
        aria-expanded={aberto}
        aria-controls="acessibilidade-opcoes"
        aria-label={aberto ? "Recolher menu de acessibilidade" : "Abrir menu de acessibilidade"}
        onClick={() => setAberto((estadoAtual) => !estadoAtual)}
      >
        <span aria-hidden="true">♿</span>
        <span className="acessibilidade__toggle-text">Acessibilidade</span>
      </button>

      {aberto && (
        <div id="acessibilidade-opcoes" className="acessibilidade__opcoes" role="group" aria-label="Opções de acessibilidade">
          <p className="acessibilidade__titulo">Ajustes de leitura</p>
          <div className="acessibilidade__linha" aria-label={`Tamanho da fonte: ${fontSize}%`}>
            <button type="button" onClick={() => ajustarFonte(5)} disabled={fontSize >= MAX_FONT_SIZE}>
              A+
              <span className="sr-only">Aumentar fonte</span>
            </button>
            <button type="button" onClick={() => ajustarFonte(-5)} disabled={fontSize <= MIN_FONT_SIZE}>
              A-
              <span className="sr-only">Diminuir fonte</span>
            </button>
            <button type="button" onClick={resetar}>
              A
              <span className="sr-only">Resetar acessibilidade</span>
            </button>
          </div>
          <button
            type="button"
            className="acessibilidade__opcao"
            aria-pressed={altoContraste}
            onClick={() => setAltoContraste((estadoAtual) => !estadoAtual)}
          >
            Alto contraste
          </button>
          <button
            type="button"
            className="acessibilidade__opcao"
            aria-pressed={escalaCinza}
            onClick={() => setEscalaCinza((estadoAtual) => !estadoAtual)}
          >
            Escala de cinza / daltonismo
          </button>
        </div>
      )}
    </aside>
  );
}
