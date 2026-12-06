import { useNavigate } from "react-router-dom";

export default function Configuracoes() {
  const navigate = useNavigate();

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
          <p className="loja-nome">Casa Orfeu</p>
          <p className="status-online">
            <span className="ponto-verde"></span> Loja aberta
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

        <form onSubmit={(e) => e.preventDefault()}>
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
                  defaultValue="Casa Orfeu"
                />
              </div>

              <div className="config-campo">
                <label className="config-label">Descrição</label>
                <textarea
                  className="config-textarea"
                  rows="3"
                  defaultValue="Café especial para qualquer ocasião."
                />
              </div>

              <div className="config-campo">
                <label className="config-label">Categorias</label>
                <div className="tags-container">
                  <span className="tag-item">
                    Cafés especiais <button type="button">×</button>
                  </span>
                  <span className="tag-item">
                    Brunch <button type="button">×</button>
                  </span>
                  <span className="tag-item">
                    Doces <button type="button">×</button>
                  </span>
                  <input
                    type="text"
                    className="tag-input"
                    placeholder="Adicionar categoria..."
                  />
                </div>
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
                  <input type="checkbox" defaultChecked />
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
                  defaultValue="15-25 min"
                />
              </div>

              <div className="config-campo">
                <label className="config-label">Taxa de entrega</label>
                <span className="config-sublabel">
                  Valor cobrado para entregas.
                </span>
                <input
                  type="text"
                  className="config-input"
                  defaultValue="R$ 4,99"
                />
              </div>

              <div className="config-campo">
                <label className="config-label">Tipo de recebimento</label>
                <span className="config-sublabel">
                  Defina como deseja receber os pedidos.
                </span>
                <select
                  className="config-select"
                  defaultValue="Entrega e retirada"
                >
                  <option value="Entrega e retirada">Entrega e retirada</option>
                  <option value="Somente entrega">Somente entrega</option>
                  <option value="Somente retirada">Somente retirada</option>
                </select>
              </div>
            </div>
          </div>

          <div className="config-rodape-acoes">
            <button type="button" className="btn-cancelar">
              Cancelar
            </button>
            <button type="submit" className="btn-salvar-produto">
              Salvar alterações
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
