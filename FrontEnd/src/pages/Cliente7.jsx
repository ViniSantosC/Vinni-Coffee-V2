import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navigate, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import Header from "../components/Header";
import { apiUrl } from "../api";

export default function PerfilCliente() {
  const navigate = useNavigate();
  const [abaAtiva, setAbaAtiva] = useState("dados");
  const [salvo, setSalvo] = useState(false);

  const secretdToken = localStorage.getItem("token");
  let token = null;

  if (secretdToken) {
    try {
      token = jwtDecode(secretdToken);
    } catch (error) {
      console.error("Token inválido:", error);
      localStorage.removeItem("token");
    }
  }

  const [usuario, setUsuario] = useState({
    nome: token?.nome || "",
    email: token?.email || "",
    telefone: token?.telefone || "",
    cpf: token?.cpf || "",
    cnpj: token?.cnpj || "",
  });

  const [enderecos, setEnderecos] = useState([
    {
      id: 1,
      apelido: "Casa",
      rua: "Rua Harmonia, 410 - Apto 32",
      bairro: "Vila Madalena, São Paulo - SP",
      principal: true,
    },
    {
      id: 2,
      apelido: "Trabalho",
      rua: "Av. Paulista, 1578 - 8º andar",
      bairro: "Bela Vista, São Paulo - SP",
      principal: false,
    },
  ]);
  function handleChange(e) {
    const { name, value } = e.target;

    setUsuario((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSalvar(e) {
    e.preventDefault();

    try {
    const response = await fetch(apiUrl("/perfil"), {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${secretIdToken}`,
      },
      body: JSON.stringify(usuario),
    });


      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setSalvo(true);

      setTimeout(() => setSalvo(false), 2500);
    } catch (error) {
      console.error("Erro ao atualizar perfil:", error);
    }
  }

  function definirPrincipal(id) {
    setEnderecos(
      enderecos.map((end) => ({
        ...end,
        principal: end.id === id,
      })),
    );
  }

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/", { replace: true });
  }

  if (!token) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Header />
      <main className="perfil-main">
        <motion.div
          className="perfil-topo"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <div>
            <h2 className="p1">MINHA CONTA • VINNI-COFFEE</h2>
            <h1 className="p2">Seu espaço pessoal</h1>
          </div>

          <motion.div
            className="badge-clube"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.2 }}
          >
            <span>★</span> Membro Coffee Lover • 340 pts
          </motion.div>
        </motion.div>

        <motion.div
          className="perfil-tabs"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
        >
          <motion.button
            type="button"
            className={`tab-pill ${abaAtiva === "dados" ? "ativa" : ""}`}
            onClick={() => setAbaAtiva("dados")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            Dados Pessoais
          </motion.button>
          <motion.button
            type="button"
            className={`tab-pill ${abaAtiva === "enderecos" ? "ativa" : ""}`}
            onClick={() => setAbaAtiva("enderecos")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            Endereços de Entrega
          </motion.button>
          <motion.button
            type="button"
            className={`tab-pill ${abaAtiva === "favoritos" ? "ativa" : ""}`}
            onClick={() => setAbaAtiva("favoritos")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            Cafeterias Favoritas
          </motion.button>
        </motion.div>

        <div className="perfil-grid">
          <motion.aside
            className="card-resumo"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
          >
            <div className="avatar-grande">{usuario.nome?.[0]}</div>

            <h3>{usuario.nome}</h3>

            <p className="email-texto">{usuario.email}</p>

            <div className="divisor" />

            <div className="estatisticas-lista">
              <div className="estatistica-item">
                <span>Pedidos realizados</span>
                <strong>18</strong>
              </div>
              <div className="estatistica-item">
                <span>Cafeteria favorita</span>
                <strong>Casa Orfeu</strong>
              </div>
              <div className="estatistica-item">
                <span>Bebida mais pedida</span>
                <strong>Flat White</strong>
              </div>
            </div>

            <motion.button
              type="button"
              className="btn-sair"
              onClick={handleLogout}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
            >
              Sair da conta
            </motion.button>
          </motion.aside>

          <motion.section
            className="card-conteudo"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
          >
            <AnimatePresence mode="wait">
              {abaAtiva === "dados" && (
                <motion.form
                  key="aba-dados"
                  onSubmit={handleSalvar}
                  className="form-perfil"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="secao-cabecalho">
                    <h3>Informações da conta</h3>
                    <p>
                      Mantenha seus dados atualizados para agilizar seus
                      pedidos.
                    </p>
                  </div>

                  <div className="inputs-grid">
                    <div className="campo">
                      <label>Nome completo</label>
                      <input
                        type="text"
                        name="nome"
                        value={usuario.nome}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="campo">
                      <label>E-mail</label>
                      <input
                        type="email"
                        name="email"
                        value={usuario.email}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="campo">
                      <label>Telefone / WhatsApp</label>
                      <input
                        type="text"
                        name="telefone"
                        value={usuario.telefone}
                        onChange={handleChange}
                      />
                    </div>
                    {token?.tipoConta === "cliente" ? (
                      <div className="campo">
                        <label>CPF (para nota fiscal)</label>
                        <input
                          type="text"
                          name="cpf"
                          value={usuario.cpf}
                          onChange={handleChange}
                        />
                      </div>
                    ) : (
                      <div className="campo">
                        <label>CNPJ (para nota fiscal)</label>
                        <input
                          type="text"
                          name="cnpj"
                          value={usuario.cnpj}
                          onChange={handleChange}
                        />
                      </div>
                    )}
                  </div>

                  <div className="acoes-form">
                    <motion.button
                      type="submit"
                      className="btn-primario"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Salvar alterações
                    </motion.button>
                    <AnimatePresence>
                      {salvo && (
                        <motion.span
                          className="msg-sucesso"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          ✓ Alterações salvas com sucesso!
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.form>
              )}

              {abaAtiva === "enderecos" && (
                <motion.div
                  key="aba-enderecos"
                  className="enderecos-box"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="secao-cabecalho flex-between">
                    <div>
                      <h3>Onde entregar seu café</h3>
                      <p>
                        Selecione o endereço padrão para suas próximas pausas.
                      </p>
                    </div>
                    <motion.button
                      type="button"
                      className="btn-secundario"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      + Novo endereço
                    </motion.button>
                  </div>

                  <div className="lista-enderecos">
                    {enderecos.map((end) => (
                      <motion.div
                        key={end.id}
                        onClick={() => definirPrincipal(end.id)}
                        className={`card-endereco-item ${
                          end.principal ? "selecionado" : ""
                        }`}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.99 }}
                      >
                        <div className="endereco-info">
                          <div className="endereco-titulo">
                            <strong>{end.apelido}</strong>
                            {end.principal && (
                              <span className="tag-principal">Padrão</span>
                            )}
                          </div>
                          <p>{end.rua}</p>
                          <span>{end.bairro}</span>
                        </div>

                        <div
                          className={`bolinha-selecao ${
                            end.principal ? "ativa" : ""
                          }`}
                        />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {abaAtiva === "favoritos" && (
                <motion.div
                  key="aba-favoritos"
                  className="favoritos-box"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="secao-cabecalho">
                    <h3>Suas cafeterias salvas</h3>
                    <p>Acesso rápido aos lugares que você mais ama.</p>
                  </div>

                  <div className="lista-favoritos">
                    <motion.div
                      className="card-fav"
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="fav-icone">☕</div>
                      <div className="fav-info">
                        <strong>Casa Orfeu</strong>
                        <span>Cafés especiais • Centro • ★ 4.9</span>
                      </div>
                      <motion.button
                        type="button"
                        className="btn-ver-loja"
                        onClick={() => navigate("/cliente3")}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                      >
                        Ver cardápio
                      </motion.button>
                    </motion.div>

                    <motion.div
                      className="card-fav"
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="fav-icone">🥐</div>
                      <div className="fav-info">
                        <strong>Padoca do Grão</strong>
                        <span>Brunch & Doces • Pinheiros • ★ 4.8</span>
                      </div>
                      <motion.button
                        type="button"
                        className="btn-ver-loja"
                        onClick={() => navigate("/cliente3")}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                      >
                        Ver cardápio
                      </motion.button>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        </div>
      </main>
    </>
  );
}
