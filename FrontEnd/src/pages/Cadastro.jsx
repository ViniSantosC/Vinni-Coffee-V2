import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { apiUrl } from "../api";

export default function Cadastro() {
  const navigate = useNavigate();

  const [tipoConta, setTipoConta] = useState("cliente");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [nomeCafeteria, setNomeCafeteria] = useState("");

  const [confirmarSenha, setConfirmarSenha] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (senha !== confirmarSenha) {
      toast.error("As senhas não coincidem!");
      return;
    }

    try {
      const res = await fetch(apiUrl("/cadastro"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tipoConta,
          nome,
          email,
          senha,
          cnpj: tipoConta === "loja" ? cnpj : null,
          nomeCafeteria: tipoConta === "loja" ? nomeCafeteria : null,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Erro ao realizar cadastro.");
      }

      localStorage.setItem("token", data.token);
      toast.success("Conta criada com sucesso!");

      if (data.tipoConta === "cliente") {
        navigate("/cliente1");
      } else if (data.tipoConta === "loja") {
        navigate("/loja1");
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Erro ao conectar com o servidor.");
    }
  }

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
        <span className="t1">CRIAR SUA CONTA</span>
        <h2 className="t2">Comece sua jornada.</h2>
        <p className="t3">Escolha como você quer participar da VinniCoffee.</p>

        <form className="formulario" onSubmit={handleSubmit}>
          <div className="flex">
            <label className="caixa">
              <img src="/img/cliente.png" alt="" aria-hidden="true" />
              <div>
                <h3 className="t4">Cliente</h3>
                <p className="t5">
                  Descubra cafeterias, explore cardápios e faça seu pedido.
                </p>
              </div>
              <input
                type="radio"
                name="grupo"
                value="cliente"
                className="input-bola"
                checked={tipoConta === "cliente"}
                onChange={(e) => setTipoConta(e.target.value)}
              />
            </label>

            <label className="caixa">
              <img src="/img/empresa.png" alt="" aria-hidden="true" />
              <div>
                <h3 className="t4">Loja</h3>
                <p className="t5">
                  Cadastre seu negócio, gerencie produtos e receba pedidos.
                </p>
              </div>
              <input
                type="radio"
                name="grupo"
                value="loja"
                className="input-bola"
                checked={tipoConta === "loja"}
                onChange={(e) => setTipoConta(e.target.value)}
              />
            </label>
          </div>

          <p className="t3">Você poderá alterar isso depois.</p>

          <div className="campo">
            <label htmlFor="nome">Nome</label>
            <input
              id="nome"
              type="text"
              placeholder="Digite seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          {tipoConta === "loja" && (
            <>
              <div className="campo">
                <label htmlFor="cnpj">CNPJ</label>
                <input
                  id="cnpj"
                  type="text"
                  placeholder="Digite o CNPJ da loja"
                  value={cnpj}
                  onChange={(e) => setCnpj(e.target.value)}
                  required
                />
              </div>
              <div className="campo">
                <label htmlFor="cafeteria">Nome da cafeteria</label>
                <input
                  id="cafeteria"
                  type="text"
                  placeholder="Digite o nome da cafeteria"
                  value={nomeCafeteria}
                  onChange={(e) => setNomeCafeteria(e.target.value)}
                  required
                />
              </div>
            </>
          )}

          <div className="campo">
            <label htmlFor="senha">Senha</label>
            <input
              id="senha"
              type="password"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <div className="campo">
            <input
              id="confirmar-senha"
              type="password"
              placeholder="Confirmar sua senha"
              aria-label="Confirmar sua senha"
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              required
            />
          </div>

          <p className="termos">
            Ao criar uma conta, você concorda com nossos{" "}
            <Link to="/termos">Termos de Serviço</Link> e{" "}
            <Link to="/termos">Política de Privacidade</Link>.
          </p>

          <button type="submit" className="buttonp">
            Criar conta
          </button>
        </form>

        <p className="t6">
          Já tem uma conta? <Link to="/login">Entrar</Link>
        </p>
      </div>
    </main>
  );
}
