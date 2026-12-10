import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { apiUrl } from "../api";
const produtosIniciais = [
  {
    id: 1,
    nome: "Café americano",
    categoria: "Cafés",
    preco: "R$ 10,00",
    status: "Ativo",
    imagem: "../../img/Rectangle 7.png",
  },
  {
    id: 2,
    nome: "Latte da casa",
    categoria: "Cafés",
    preco: "R$ 16,90",
    status: "Ativo",
    imagem: "../../img/Rectangle 9.png",
  },
  {
    id: 3,
    nome: "Mocha Orfeu",
    categoria: "Cafés",
    preco: "R$ 18,90",
    status: "Ativo",
    imagem: "../../img/Rectangle 11.png",
  },
  {
    id: 4,
    nome: "Toast caprese",
    categoria: "Comidas",
    preco: "R$ 24,00",
    status: "Rascunho",
    imagem: "../../img/Rectangle 13.png",
  },
];

export default function Empresa1() {
  const navigate = useNavigate();
  const [abaAtiva, setAbaAtiva] = useState("produtos");
  const [dashboard, setDashboard] = useState(null);
  const [listaProdutos, setListaProdutos] = useState([]);
  const [busca, setBusca] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("todas");
  const [modalAberto, setModalAberto] = useState(false);
  const [produtoEditandoId, setProdutoEditandoId] = useState(null);
  const [nomeForm, setNomeForm] = useState("");
  const [categoriaForm, setCategoriaForm] = useState("Cafés");
  const [precoForm, setPrecoForm] = useState("");
  const [statusForm, setStatusForm] = useState("Ativo");
  const [imagemForm, setImagemForm] = useState("");
  const [cafeteria, setCafeteria] = useState(null);

  function abrirModalNovo() {
    setProdutoEditandoId(null);
    setNomeForm("");
    setCategoriaForm("Cafés");
    setPrecoForm("");
    setStatusForm("Ativo");
    setImagemForm("");
    setModalAberto(true);
  }

  function abrirModalEditar(produto) {
    setProdutoEditandoId(produto.id);
    setNomeForm(produto.nome);
    setCategoriaForm(produto.categoria);
    setPrecoForm(Number(produto.preco).toFixed(2).replace(".", ","));
    setStatusForm(produto.status);
    setImagemForm(produto.imagem);
    setMenuAbertoId(null);
    setModalAberto(true);
  }

  async function handleSalvarProduto(e) {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const produto = {
        nome: nomeForm,
        categoria: categoriaForm,
        preco: precoForm,
        status: statusForm,
        imagem: imagemForm || null,
        descricao: null,
        estoque: 0,
      };

            const res = await fetch(
              produtoEditandoId
                ? apiUrl(`/produtos/${produtoEditandoId}`)
                : apiUrl("/produtos"),
              {
                method: produtoEditandoId ? "PUT" : "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(produto),
              },
            );


      const dados = await res.json();

      if (!res.ok) {
        throw new Error(dados.message || "Erro ao salvar produto.");
      }

      await buscarProdutos();

      setModalAberto(false);

      // Certifique-se de ter o import no topo do arquivo:
      // import toast from "react-hot-toast";

      toast.success(dados.message || "Produto salvo com sucesso!");
    } catch (error) {
      console.error("Erro ao salvar produto:", error);
      toast.error(error.message || "Erro ao salvar produto.");
    }

  }

  const [menuAbertoId, setMenuAbertoId] = useState(null);

  const produtosFiltrados = listaProdutos.filter((item) => {
    const bateNome = item.nome.toLowerCase().includes(busca.toLowerCase());
    const bateCategoria =
      categoriaSelecionada === "todas" ||
      item.categoria === categoriaSelecionada;

    return bateNome && bateCategoria;
  });

  const totalAtivos = listaProdutos.filter((p) => p.status === "Ativo").length;

  async function alternarStatus(id) {
    try {
      const token = localStorage.getItem("token");

      const produto = listaProdutos.find((item) => item.id === id);

      const novoStatus = produto.status === "Ativo" ? "Rascunho" : "Ativo";

      const resposta = await fetch(apiUrl(`/produtos/${id}/status`), {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: novoStatus,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.message || "Erro ao alterar status.");
      }

      await buscarProdutos();
      setMenuAbertoId(null);
    } catch (error) {
      console.error(error);
     toast.error(error.message || "Ocorreu um erro inesperado.");
    }
  }

  async function excluirProduto(id) {
    try {
      const token = localStorage.getItem("token");

      const resposta = await fetch(apiUrl(`/produtos/${id}`), {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.message || "Erro ao excluir produto.");
      }

      await buscarProdutos();
      setMenuAbertoId(null);
    } catch (error) {
      console.error(error);
     toast.error(error.message || "Ocorreu um erro inesperado.");
    }
  }
  async function buscarProdutos() {
    try {
      const token = localStorage.getItem("token");

      const resposta = await fetch(apiUrl("/produtos"), {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.message || "Erro ao buscar produtos.");
      }

      setListaProdutos(dados);
    } catch (error) {
      console.error("Erro ao buscar produtos:", error);
    }
  }
  useEffect(() => {
    async function buscarCafeteria() {
      try {
        const token = localStorage.getItem("token");

        const resposta = await fetch(apiUrl("/minhaCafeteria"), {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
          throw new Error(dados.message);
        }

        setCafeteria(dados);
      } catch (error) {
        console.error("Erro ao buscar cafeteria:", error);
      }
    }

    buscarCafeteria();
  }, []);
  useEffect(() => {
    buscarProdutos();
  }, []);

  useEffect(() => {
    async function BuscarDashboard() {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("Usuário não autenticado");
        }

        const resposta = await fetch(apiUrl("/dashboard"), {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
          throw new Error(dados.message || "Erro ao buscar dashboard");
        }

        setDashboard(dados);
      } catch (error) {
        console.error("Erro no Dashboard:", error);
      }
    }

    BuscarDashboard();
  }, []);

  return (
    <div className="dashboard-layout" onClick={() => setMenuAbertoId(null)}>
      <aside className="sidebar">
        <div>
          <h1 className="logo" onClick={() => navigate("/")}>
            VinniCoffee
          </h1>

          <p className="menu-label">PAINEL DA LOJA</p>
          <nav className="menu-nav">
            <button
              type="button"
              className={abaAtiva === "visao" ? "menu-item ativo" : "menu-item"}
              onClick={() => navigate("/loja1")}
            >
              <span>Visão geral</span>
            </button>

            <button
              type="button"
              className={
                abaAtiva === "pedidos" ? "menu-item ativo" : "menu-item"
              }
              onClick={() => navigate("/loja2")}
            >
              <span>Pedidos</span>
              <span className="badge-count">3</span>
            </button>

            <button
              type="button"
              className={
                abaAtiva === "produtos" ? "menu-item ativo" : "menu-item"
              }
              onClick={() => navigate("/loja3")}
            >
              <span>Produtos</span>
            </button>

            <button
              type="button"
              className={
                abaAtiva === "config" ? "menu-item ativo" : "menu-item"
              }
              onClick={() => navigate("/loja4")}
            >
              <span>Configurações</span>
            </button>
          </nav>
        </div>

        <div className="loja-status">
          <p className="loja-nome">{cafeteria?.nome || "Carregando..."}</p>

          <p className={cafeteria?.aberta ? "status-online" : "status-offline"}>
            <span
              className={cafeteria?.aberta ? "ponto-verde" : "ponto-vermelho"}
            ></span>

            {cafeteria?.aberta ? "Loja aberta" : "Loja fechada"}
          </p>
        </div>
      </aside>

      <main className="conteudo-principal">
        <div className="topo-header">
          <div>
            <p className="p1">CATÁLOGO</p>
            <h1 className="p2">Produtos</h1>
          </div>
          <button
            type="button"
            onClick={abrirModalNovo}
            className="buttonp btn-novo"
          >
            + Adicionar produto
          </button>
        </div>

        <div className="barra-filtros">
          <input
            className="pesquisa"
            type="text"
            placeholder="Pesquisar produto"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />

          <div className="filtros-direita">
            <select
              className="select-categoria"
              value={categoriaSelecionada}
              onChange={(e) => setCategoriaSelecionada(e.target.value)}
            >
              <option value="todas">Todas as categorias</option>
              <option value="Cafés">Cafés</option>
              <option value="Comidas">Comidas</option>
            </select>

            <span className="contagem-ativos">
              {totalAtivos} produtos ativos
            </span>
          </div>
        </div>

        <div className="card-painel">
          <div className="card-cabecalho">
            <h3 className="card-titulo">Itens cadastrados</h3>
            <a href="#relatorio" className="link-acao">
              Exportar catálogo →
            </a>
          </div>

          <div className="tabela-card">
            <table className="tabela-produtos">
              <thead>
                <tr>
                  <th>PRODUTO</th>
                  <th>CATEGORIA</th>
                  <th>PREÇO</th>
                  <th>STATUS</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {produtosFiltrados.length > 0 ? (
                  produtosFiltrados.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="produto-info">
                          <img
                            src={item.imagem}
                            alt={item.nome}
                            className="produto-thumb"
                          />
                          <span className="produto-nome">{item.nome}</span>
                        </div>
                      </td>
                      <td className="texto-secundario">{item.categoria}</td>
                      <td className="texto-preco">
                        {Number(item.preco).toLocaleString("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        })}
                      </td>{" "}
                      <td>
                        <span
                          className={`badge-produto ${
                            item.status === "Ativo"
                              ? "badge-ativo"
                              : "badge-rascunho"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="coluna-acoes">
                        <div
                          className="menu-acoes-wrapper"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            className="btn-mais-opcoes"
                            aria-label="Mais opções"
                            onClick={() =>
                              setMenuAbertoId(
                                menuAbertoId === item.id ? null : item.id,
                              )
                            }
                          >
                            •••
                          </button>

                          {menuAbertoId === item.id && (
                            <div className="dropdown-acoes">
                              <button
                                type="button"
                                className="dropdown-item"
                                onClick={() => abrirModalEditar(item)}
                              >
                                Editar produto
                              </button>

                              <button
                                type="button"
                                className="dropdown-item"
                                onClick={() => alternarStatus(item.id)}
                              >
                                {item.status === "Ativo"
                                  ? "Mover para rascunho"
                                  : "Ativar produto"}
                              </button>

                              <button
                                type="button"
                                className="dropdown-item excluir"
                                onClick={() => excluirProduto(item.id)}
                              >
                                Excluir
                              </button>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="tabela-vazia">
                      Nenhum produto encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
      {modalAberto && (
        <div className="modal-overlay" onClick={() => setModalAberto(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>
                {produtoEditandoId ? "Editar produto" : "Adicionar produto"}
              </h2>
              <button
                type="button"
                className="btn-fechar-modal"
                aria-label="Fechar modal"
                onClick={() => setModalAberto(false)}
              >
                ✕
              </button>
            </div>

            <form className="modal-form" onSubmit={handleSalvarProduto}>
              <div className="modal-campo">
                <label>Nome do produto</label>
                <input
                  type="text"
                  placeholder="Ex: Cappuccino Italiano"
                  value={nomeForm}
                  onChange={(e) => setNomeForm(e.target.value)}
                  required
                />
              </div>

              <div className="modal-linha-dupla">
                <div className="modal-campo">
                  <label>Categoria</label>
                  <select
                    value={categoriaForm}
                    onChange={(e) => setCategoriaForm(e.target.value)}
                  >
                    <option value="Cafés">Cafés</option>
                    <option value="Comidas">Comidas</option>
                  </select>
                </div>

                <div className="modal-campo">
                  <label>Preço</label>
                  <input
                    type="text"
                    placeholder="Ex: 14,50"
                    value={precoForm}
                    onChange={(e) => setPrecoForm(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="modal-linha-dupla">
                <div className="modal-campo">
                  <label>Status</label>
                  <select
                    value={statusForm}
                    onChange={(e) => setStatusForm(e.target.value)}
                  >
                    <option value="Ativo">Ativo</option>
                    <option value="Rascunho">Rascunho</option>
                  </select>
                </div>

                <div className="modal-campo">
                  <label>Imagem (opcional)</label>
                  <input
                    type="text"
                    placeholder="../../img/Rectangle 7.png"
                    value={imagemForm}
                    onChange={(e) => setImagemForm(e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-acoes">
                <button
                  type="button"
                  className="btn-cancelar"
                  onClick={() => setModalAberto(false)}
                >
                  Cancelar
                </button>
                <button type="submit" className="btn-salvar-produto">
                  {produtoEditandoId ? "Salvar alterações" : "Adicionar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
