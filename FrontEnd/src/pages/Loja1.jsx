import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { apiUrl } from "../api";

export default function Empresa1() {
  const navigate = useNavigate();
  const [abaAtiva, setAbaAtiva] = useState("visao");

  const hoje = new Date();

  const dataFormatada = hoje.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  });
  const secretToken = localStorage.getItem("token");
  const token = jwtDecode(secretToken);

  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    async function BuscarDashboard() {
      try {
        const token = localStorage.getItem("token");

        const resposta = await fetch(apiUrl("/dashboard"), {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });


        const dados = await resposta.json();

        if (!resposta.ok) {
          throw new Error(dados.message);
        }

        setDashboard(dados);
      } catch (error) {
        console.error(error);
      }
    }

    BuscarDashboard();
  }, []);
  const dadosSemana = dashboard?.dadosSemana || [];
  const pedidosRecentes = dashboard?.pedidosRecentes || [];
  const [cafeteria, setCafeteria] = useState(null);

  useEffect(() => {
    async function buscarCafeteria() {
      try {
        const token = localStorage.getItem("token");

        const resposta = await fetch("http://localhost:3001/minhaCafeteria", {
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
            <p className="p1">{dataFormatada.toUpperCase()}</p>
            <h1 className="p2">Bom dia, {token.nome}.</h1>
          </div>
        </div>

        <div className="grid-metricas">
          <div className="card-metrica">
            <p className="metrica-titulo">Pedidos hoje</p>
            <h2 className="metrica-valor">{dashboard?.pedidosHoje ?? 0}</h2>
          </div>

          <div className="card-metrica">
            <p className="metrica-titulo">Faturamento</p>
            <h2 className="metrica-valor">{dashboard?.faturamento ?? 0}</h2>
          </div>
        </div>

        <div className="grid-meio">
          <div className="card-painel">
            <div className="card-cabecalho">
              <h3 className="card-titulo">Pedidos na semana</h3>
              <span className="filtro-texto">Últimos 7 dias</span>
            </div>

            <div className="grafico-barras">
              {(dashboard?.dadosSemana ?? []).map((item) => (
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
                {(dashboard?.pedidosRecentes ?? []).map((pedido) => (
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
