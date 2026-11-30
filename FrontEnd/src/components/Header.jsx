import { Link } from 'react-router-dom'

export default function Header({ orders = true }) {
  return (
    <header>
      <div className="flex">
        <h2 className="logo">VinniCoffee</h2>
        <Link to="/cliente1">Inicio</Link>
        <Link to="/cliente2">Explorar</Link>
        <Link to={orders ? '/cliente4' : '#'}>Pedidos</Link>
      </div>
      <div className="flex">
        <p>Olá, Vinicius</p>
        <h1>VS</h1>
      </div>
    </header>
  )
}
