import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Configuracoes() {
  const navigate = useNavigate();
  const [dados, setDados] = useState({
    nome: "",
    descricao: "",
    aberta: false,
    tempo_entrega: "",
    taxa_entrega: "",
    especialidades: [],
  });

  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  function atualizarCampo(campo, valor) {
    setDados((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  }
  async function salvarConfiguracoes(e) {
    e.preventDefault();

    try {
      setSalvando(true);

      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:3001/minhaCafeteria", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(dados),
      });

      const resposta = await res.json();

      if (!res.ok) {
        throw new Error(resposta.message || "Erro ao salvar");
      }

      toast.success("Configurações salvas com sucesso!");
    } catch (error) {
      console.log(error);
      toast.error(error.message || "Erro ao salvar configurações.");
    } finally {
      setSalvando(false);
    }
  }

  useEffect(() => {
    async function buscarConfiguracoes() {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("http://localhost:3001/minhaCafeteria", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error("Erro ao buscar configurações");
        }

        const cafeteria = await res.json();

        setDados({
          nome: cafeteria.nome ?? "",
          descricao: cafeteria.descricao ?? "",
          aberta: Boolean(cafeteria.aberta),
          tempo_entrega: cafeteria.tempo_entrega ?? "",
          taxa_entrega: cafeteria.taxa_entrega ?? "",
          especialidades: cafeteria.especialidades ?? [],
        });
      } catch (error) {
        console.log(error);
      } finally {
        setCarregando(false);
      }
    }

    buscarConfiguracoes();
  }, []);

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div>
          <h1 className="logo" onClick={() => navigate("/")}>
            VinniCoffee
          </h1>

          <p className="menu-label">PAINEL DA LOJA</p>
          <nav className="menu-nav">
            <button
              onClick={() => navigate("/loja1")}
              type="button"
              className="menu-item"
            >
              <span>Visão geral</span>
            </button>

            <button
              onClick={() => navigate("/loja2")}
              type="button"
              className="menu-item"
            >
              <span>Pedidos</span>
              <span className="badge-count">3</span>
            </button>

            <button
              onClick={() => navigate("/loja3")}
              type="button"
              className="menu-item"
            >
              <span>Produtos</span>
            </button>

            <button
              onClick={() => navigate("/loja4")}
              type="button"
              className="menu-item ativo"
            >
              <span>Configurações</span>
            </button>
          </nav>
        </div>

        <div className="loja-status">
          <p className="loja-nome">{dados.nome}</p>
          <p className={dados.aberta ? "status-online" : "status-offline"}>
            <span
              className={dados.aberta ? "ponto-verde" : "ponto-vermelho"}
            ></span>

            {dados.aberta ? "Loja aberta" : "Loja fechada"}
          </p>
        </div>
      </aside>

      <main className="conteudo-principal">
        <div className="topo-header">
          <div>
            <p className="p1">CONFIGURAÇÕES</p>
            <h1 className="p2">Configurações da loja</h1>
            <p className="subtitulo-pagina">
              Gerencie as informações que aparecem para seus clientes.
            </p>
          </div>
        </div>

        {carregando ? (
          <p>carregando configurações</p>
        ) : (
          <form onSubmit={salvarConfiguracoes}>
            <div className="config-grid">
              <div className="config-card">
                <h2 className="config-card-titulo">Perfil da cafeteria</h2>

                <div className="uploads-row">
                  <div className="upload-grupo">
                    <label className="config-label">Logo</label>
                    <div className="upload-logo-box">
                      <div className="upload-placeholder">
                        <span className="upload-icone">📷</span>
                        <span className="upload-texto">Adicionar logo</span>
                        <span className="upload-hint">JPG, PNG até 2MB</span>
                      </div>
                    </div>
                  </div>

                  <div className="upload-grupo flex-1">
                    <label className="config-label">Imagem de capa</label>
                    <div className="upload-capa-box">
                      <div className="upload-placeholder">
                        <span className="upload-icone">🖼️</span>
                        <span className="upload-texto">
                          Adicionar imagem de capa
                        </span>
                        <span className="upload-hint">JPG, PNG até 5MB</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="config-campo">
                  <label className="config-label">Nome da cafeteria</label>
                  <input
                    type="text"
                    className="config-input"
                    value={dados.nome}
                    onChange={(e) => atualizarCampo("nome", e.target.value)}
                  />
                </div>

                <div className="config-campo">
                  <label className="config-label">Descrição</label>
                  <textarea
                    className="config-textarea"
                    rows="3"
                    value={dados.descricao}
                    onChange={(e) =>
                      atualizarCampo("descricao", e.target.value)
                    }
                  />
                </div>
                <div className="config-campo">
                  <label className="config-label">
                    Especialidades da cafeteria
                  </label>

                  {["Café especial", "Brunch", "Doces"].map((item) => (
                    <label key={item}>
                      <input
                        type="checkbox"
                        checked={dados.especialidades.includes(item)}
                        onChange={(e) => {
                          const selecionadas = e.target.checked
                            ? [...dados.especialidades, item]
                            : dados.especialidades.filter(
                                (especialidade) => especialidade !== item,
                              );

                          atualizarCampo("especialidades", selecionadas);
                        }}
                      />

                      {item}
                    </label>
                  ))}
                </div>
              </div>

              <div className="config-card">
                <h2 className="config-card-titulo">Operação</h2>

                <div className="operacao-toggle-row">
                  <div>
                    <p className="operacao-titulo">Loja aberta</p>
                    <p className="operacao-desc">
                      Sua loja ficará visível para os clientes.
                    </p>
                  </div>

                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={dados.aberta}
                      onChange={(e) =>
                        atualizarCampo("aberta", e.target.checked)
                      }
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="config-campo">
                  <label className="config-label">Tempo médio de preparo</label>
                  <span className="config-sublabel">
                    Informe um intervalo de tempo.
                  </span>
                  <input
                    type="text"
                    className="config-input"
                    value={dados.tempo_entrega}
                    onChange={(e) =>
                      atualizarCampo("tempo_entrega", e.target.value)
                    }
                  />
                </div>

                <div className="config-campo">
                  <label className="config-label">Taxa de entrega</label>
                  <span className="config-sublabel">
                    Valor cobrado para entregas.
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="config-input"
                    value={dados.taxa_entrega}
                    onChange={(e) =>
                      atualizarCampo("taxa_entrega", e.target.value)
                    }
                  />
                </div>
              </div>
            </div>

            <div className="config-rodape-acoes">
              <button
                type="submit"
                className="btn-salvar-produto"
                disabled={salvando}
              >
                {salvando ? "Salvando..." : "Salvar alterações"}
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
