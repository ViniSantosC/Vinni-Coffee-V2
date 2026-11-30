import { Link } from 'react-router-dom'
import Header from '../components/Header'

const featured = [1, 2, 3]
export default function Cliente1() {
  return <><Header /><main>
    <div className="pesquisa"><p>SEXTA-FEIRA, 28 DE NOVEMBRO</p><h1>Bom dia, Vinicius.</h1><input type="text" id="pesquisa" placeholder="Buscar cafeterias,cafés ou sabores..." /></div>
    <h2 className="sub">ESCOLHA SEU RITUAL</h2><div className="flex2"><h1 className="titulo">Explorer por categoria</h1><a href="#categorias">Ver todas</a></div>
    <div className="categorias"><div className="categoria"><img src="/img/xicara-de-cafe (3).png" alt="" /><h2>quente</h2></div><div className="categoria"><img src="/img/floco-de-neve.png" alt="" /><h2>gelado</h2></div><div className="categoria"><img src="/img/restaurante.png" alt="" /><h2>comida</h2></div></div>
    <h2 className="sub">PERTO DE VOCÊ</h2><div className="flex2"><h1 className="titulo">Cafeterias em destaque</h1><a href="#destaques">Filtar por distancia</a></div>
    <div className="destaques">{featured.map((item) => <Link className="destaque" to="/cliente3" key={item}><img src="/img/Rectangle 9.png" alt="" /><div><p className="p1">aberta</p><h2 className="p2">Casa Orfeu</h2><p className="p3"><span>4.5</span> 18-25 min</p><p className="p4">cafe especial * R$4,99</p></div></Link>)}</div>
  </main></>
}
