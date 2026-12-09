import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <main>
      <div className="esquerda">
        <span className="logo">VinniCoffee</span>
        <div>
          <h1 className="titulo">
            Seu momento.
            <br />
            Seu café
          </h1>
          <p>
            Uma só plataforma para encontrar sabores, <br />
            cafeterias e bons momentos perto de você.
          </p>
        </div>
        <p className="ult">Mais que café, bons momentos.</p>
      </div>

      <div className="direita">
        <span className="t1">BEM-VINDO À NOVA VINNI</span>
        <h2 className="t2">Como você quer entrar?</h2>
        <p className="t3">Escolha seu caminho para continuar.</p>

        <div className="flex">
          <button
            type="button"
            onClick={() =>
              navigate("/login", {
                state: { tipoConta: "cliente" },
              })
            }
          >
            <span className="caixa">
              <img src="/img/cliente.png" alt="Ícone de cliente" />
              <span className="t4">Entrar como cliente</span>
              <span className="t5">
                Descubra cafeterias, explore cardápios e faça seu pedido.
              </span>
              <span className="home-link">
                Explorar cafeterias <span>→</span>
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              navigate("/login", {
                state: { tipoConta: "loja" },
              })
            }
          >
            <span className="caixa">
              <img src="/img/empresa.png" alt="Ícone de empresa" />
              <span className="t4">Entrar como loja</span>
              <span className="t5">
                Cadastre seu negócio, gerencie produtos e receba pedidos.
              </span>
              <span className="home-link">
                Acessar painel <span>→</span>
              </span>
            </span>
          </button>
        </div>

        <p className="t6">
          Ainda não tem conta? <Link to="/cadastro">Criar uma conta</Link>
        </p>
      </div>
    </main>
  );
}
