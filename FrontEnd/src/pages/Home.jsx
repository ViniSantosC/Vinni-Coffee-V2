import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()
  return <main>
    <div className="esquerda">
      <h2 className="logo">VinniCoffee</h2>
      <div><h1 className="titulo">Seu momento.</h1><h1 className="titulo">Seu café</h1><p>Uma só plataforma para encontrar sabores, <br />cafeterias e bons momentos perto de você.</p></div>
      <h2 className="ult">Mais que café, bons momentos.</h2>
    </div>
    <div className="direita">
      <h2 className="t1">BEM-VINDO À NOVA VINNI</h2><h1 className="t2">Como você quer entrar?</h1><p className="t3">Escolha seu caminho para continuar.</p>
      <div className="flex">
        <button type="button" onClick={() => navigate('/cliente1')}><div className="caixa"><img src="/img/cliente.png" alt="" /><h2 className="t4">Entrar como cliente</h2><p className="t5"> Descubra cafeterias, explore cardápios e faça seu pedido.</p><span className="home-link">Explorar cafeterias <span>→</span></span></div></button>
        <button type="button" onClick={() => navigate('/cliente1')}><div className="caixa"><img src="/img/empresa.png" alt="" /><h2 className="t4">Entrar como loja</h2><p className="t5">Cadastre seu Negocio, gerencie produtos e receba pedidos.</p><span className="home-link">Acessar painel <span>→</span></span></div></button>
      </div>
      <p className="t6">Ainda não tem conta? <a href="#criar-conta"> Criar uma conta</a></p>
    </div>
  </main>
}
