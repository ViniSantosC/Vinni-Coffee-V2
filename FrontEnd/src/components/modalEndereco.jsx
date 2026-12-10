import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ModalEndereco({ aberto, onFechar, onSalvar }) {
  const [endereco, setEndereco] = useState({
    apelido: "",
    cep: "",
    rua: "",
    numero: "",
    complemento: "",
    bairro: "",
    cidade: "",
    estado: "",
  });

  const [erro, setErro] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setEndereco((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");

    const camposObrigatorios = [
      "apelido",
      "cep",
      "rua",
      "numero",
      "bairro",
      "cidade",
      "estado",
    ];

    const incompleto = camposObrigatorios.some(
      (campo) => !endereco[campo].trim()
    );

    if (incompleto) {
      setErro("Preencha todos os campos obrigatórios.");
      return;
    }

    try {
      await onSalvar(endereco);

      setEndereco({
        apelido: "",
        cep: "",
        rua: "",
        numero: "",
        complemento: "",
        bairro: "",
        cidade: "",
        estado: "",
      });

      onFechar();
    } catch (error) {
      setErro(error.message || "Não foi possível salvar o endereço.");
    }
  }

  return (
    <AnimatePresence>
      {aberto && (
        <motion.div
          className="modal-fundo"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onFechar}
        >
          <motion.div
            className="modal-endereco"
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-endereco-topo">
              <h2>Novo endereço</h2>

              <button
                type="button"
                onClick={onFechar}
                aria-label="Fechar modal"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="campo">
                <label>Apelido</label>
                <input
                  name="apelido"
                  value={endereco.apelido}
                  onChange={handleChange}
                  placeholder="Ex: Casa, Trabalho"
                />
              </div>

              <div className="campo">
                <label>CEP</label>
                <input
                  name="cep"
                  value={endereco.cep}
                  onChange={handleChange}
                  placeholder="00000-000"
                />
              </div>

              <div className="campo">
                <label>Rua</label>
                <input
                  name="rua"
                  value={endereco.rua}
                  onChange={handleChange}
                  placeholder="Nome da rua"
                />
              </div>

              <div className="modal-endereco-grid">
                <div className="campo">
                  <label>Número</label>
                  <input
                    name="numero"
                    value={endereco.numero}
                    onChange={handleChange}
                    placeholder="Número"
                  />
                </div>

                <div className="campo">
                  <label>Complemento</label>
                  <input
                    name="complemento"
                    value={endereco.complemento}
                    onChange={handleChange}
                    placeholder="Opcional"
                  />
                </div>
              </div>

              <div className="campo">
                <label>Bairro</label>
                <input
                  name="bairro"
                  value={endereco.bairro}
                  onChange={handleChange}
                  placeholder="Nome do bairro"
                />
              </div>

              <div className="modal-endereco-grid">
                <div className="campo">
                  <label>Cidade</label>
                  <input
                    name="cidade"
                    value={endereco.cidade}
                    onChange={handleChange}
                    placeholder="Cidade"
                  />
                </div>

                <div className="campo">
                  <label>Estado</label>
                  <input
                    name="estado"
                    value={endereco.estado}
                    onChange={handleChange}
                    placeholder="UF"
                    maxLength={2}
                  />
                </div>
              </div>

              {erro && <p className="modal-erro">{erro}</p>}

              <div className="modal-endereco-acoes">
                <button
                  type="button"
                  className="btn-cancelar"
                  onClick={onFechar}
                >
                  Cancelar
                </button>

                <button type="submit" className="btn-salvar">
                  Salvar endereço
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
