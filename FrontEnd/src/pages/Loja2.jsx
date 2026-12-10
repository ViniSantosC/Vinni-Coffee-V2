import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiUrl } from "../api";


const dadosSemana = [
  { dia: "Seg", valor: 45, destaque: false },
  { dia: "Ter", valor: 65, destaque: false },
  { dia: "Qua", valor: 50, destaque: false },
  { dia: "Qui", valor: 82, destaque: true },
  { dia: "Sex", valor: 58, destaque: false },
  { dia: "Sáb", valor: 95, destaque: false },
  { dia: "Dom", valor: 72, destaque: false },
];

const pedidosRecentes = [
  {
    id: "#2048",
    cliente: "Vinicius Santos",
    itens: "2 itens",
    total: "R$ 31,89",
    status: "Em preparo",
    tipo: "preparo",
  },
  {
    id: "#2047",
    cliente: "Mariana Costa",
    itens: "3 itens",
    total: "R$ 48,50",
    status: "Pronto",
    tipo: "pronto",
  },
];

export default function Empresa1() {
  const navigate = useNavigate();
  const [abaAtiva, setAbaAtiva] = useState("pedidos");
  const [cafeteria, setCafeteria] = useState(null);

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
            <p className="p1">OPERAÇÃO EM TEMPO-REAL</p>
            <h1 className="p2">Pedidos recebidos</h1>
          </div>
        </div>

        <div className="buttoes">
          <button className="normal">Todos(?)</button>
          <button className="normal">Novos(?)</button>
          <button className="normal">Em preparo(?)</button>
          <button className="butao-ativo">prontos(?)</button>
        </div>

        <div className="card-painel">
          <div className="card-cabecalho">
            <h3 className="card-titulo">Pedidos recentes</h3>
            <a href="#relatorio" className="link-acao">
              Exportar relatório →
            </a>
          </div>

          <div className="tabela-wrapper">
            <table className="tabela-pedidos">
              <thead>
                <tr>
                  <th>PEDIDO</th>
                  <th>CLIENTE</th>
                  <th>ITENS</th>
                  <th>TOTAL</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {pedidosRecentes.map((pedido) => (
                  <tr key={pedido.id}>
                    <td className="td-id">{pedido.id}</td>
                    <td>{pedido.cliente}</td>
                    <td className="td-itens">{pedido.itens}</td>
                    <td className="td-total">{pedido.total}</td>
                    <td>
                      <span className={`badge-status ${pedido.tipo}`}>
                        {pedido.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
