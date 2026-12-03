import { Link } from 'react-router-dom'

export default function Header({ orders = true }) {
  return (
    <header>
      <div className="flex">
        <Link className="logo" to="/cliente1" aria-label="Ir para o início" style={{ margin: 0 }}>VinniCoffee</Link>
        <Link to="/cliente1">Inicio</Link>
        <Link to="/cliente2">Explorar</Link>
        <Link to={orders ? '/cliente4' : '/cliente1'}>Pedidos</Link>
      </div>
      <div className="flex">
        <p>Olá, Vinicius</p>
        <Link className="avatar-link" to="/cliente7" aria-label="Abrir perfil de Vinicius" style={{ margin: 0 }}>VS</Link>
      </div>
    </header>
  )
}
