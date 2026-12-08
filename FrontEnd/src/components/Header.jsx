import { Link } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode';


export default function Header({ orders = true }) {
    const storedToken = localStorage.getItem("token");
    const token = jwtDecode(storedToken)
  
    const nome = token.nome
  return (
    <header>
      <div className="flex">
        <Link className="logo" to="/cliente1" aria-label="Ir para o início" style={{ margin: 0 }}>VinniCoffee</Link>
        <Link to="/cliente1">Inicio</Link>
        <Link to="/cliente2">Explorar</Link>
        <Link to={orders ? '/cliente4' : '/cliente1'}>Pedidos</Link>
      </div>
      <div className="flex">
        <p>Olá, {nome}</p>
        <Link className="avatar-link" to="/cliente7" aria-label="Abrir perfil de Vinicius" style={{ margin: 0 }}>{nome?.[0]}</Link>
      </div>
    </header>
  )
}
