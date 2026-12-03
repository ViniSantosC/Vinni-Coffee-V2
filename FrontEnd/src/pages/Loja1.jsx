import { useState } from "react";
import { useNavigate } from "react-router-dom";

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
  const [abaAtiva, setAbaAtiva] = useState("visao");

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
              onClick={() => setAbaAtiva("visao")}
            >
              <span>Visão geral</span>
            </button>

            <button
              type="button"
              className={
                abaAtiva === "pedidos" ? "menu-item ativo" : "menu-item"
              }
              onClick={() => setAbaAtiva("pedidos")}
            >
              <span>Pedidos</span>
              <span className="badge-count">3</span>
            </button>

            <button
              type="button"
              className={
                abaAtiva === "produtos" ? "menu-item ativo" : "menu-item"
              }
              onClick={() => setAbaAtiva("produtos")}
            >
              <span>Produtos</span>
            </button>

            <button
              type="button"
              className={
                abaAtiva === "config" ? "menu-item ativo" : "menu-item"
              }
              onClick={() => setAbaAtiva("config")}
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
            <p className="p1">SEXTA-FEIRA, 28 NOV</p>
            <h1 className="p2">Bom dia, Casa Orfeu.</h1>
          </div>
          <button type="button" className="buttonp btn-novo">
            + Novo produto
          </button>
        </div>

      
        <div className="grid-metricas">
          <div className="card-metrica">
            <p className="metrica-titulo">Pedidos hoje</p>
            <h2 className="metrica-valor">48</h2>
            <p className="metrica-variacao positivo">↑ 12% vs ontem</p>
          </div>

          <div className="card-metrica">
            <p className="metrica-titulo">Faturamento</p>
            <h2 className="metrica-valor">R$ 1.284</h2>
            <p className="metrica-variacao positivo">↑ 14% vs ontem</p>
          </div>

          <div className="card-metrica">
            <p className="metrica-titulo">Ticket médio</p>
            <h2 className="metrica-valor">R$ 26,75</h2>
            <p className="metrica-variacao positivo">↑ 3% vs ontem</p>
          </div>

          <div className="card-metrica">
            <p className="metrica-titulo">Avaliação</p>
            <h2 className="metrica-valor">
              4,9 <span className="estrela">★</span>
            </h2>
            <p className="metrica-variacao neutro">328 avaliações</p>
          </div>
        </div>

     
        <div className="grid-meio">
          <div className="card-painel">
            <div className="card-cabecalho">
              <h3 className="card-titulo">Pedidos na semana</h3>
              <span className="filtro-texto">Últimos 7 dias</span>
            </div>

            <div className="grafico-barras">
              {dadosSemana.map((item) => (
                <div className="coluna-dia" key={item.dia}>
                  <div
                    className={item.destaque ? "barra destaque" : "barra"}
                    style={{ height: `${item.valor * 1.4}px` }}
                    title={`${item.dia}: ${item.valor} pedidos`}
                  ></div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-painel">
            <div className="card-cabecalho">
              <h3 className="card-titulo">Agora</h3>
              <a href="#todos" className="link-acao">
                Ver todos →
              </a>
            </div>
            <p className="subtexto-agora">2 pedidos aguardando ação</p>

            <div className="lista-agora">
              <div className="item-agora">
                <strong>#2048</strong>
                <span>Em preparo</span>
              </div>
              <div className="item-agora">
                <strong>#2047</strong>
                <span>Novo pedido</span>
              </div>
            </div>
          </div>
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
