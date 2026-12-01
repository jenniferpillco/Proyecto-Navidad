import { Link } from 'react-router-dom'
import './Menu.css'

function Menu() {
  return (
    <div className="Menu">
      <Link to="/">Inicio</Link>
      <Link to="/carrusel">Carrusel</Link>
      <Link to="/galeria">Galería</Link>
      <Link to="/luces">Luces</Link>
      <Link to="/recetas">Recetas</Link>
    </div>
  )
}

export default Menu
