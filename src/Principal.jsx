import './principal.css'
import Menu from './componentes/Menu.jsx'
import Redes from './componentes/Redes.jsx'

function Principal(props) {
  return (
    <div className="contenedor">
      <div className="titulo">
        <h1>{props.titulo}</h1>
      </div>
      <div className="menu">
        <Menu />
      </div>
      <div className="contenido">{props.children}</div>
      <div className="redes">
        <Redes />
      </div>
      <div className="footer">
        <p>Jennifer Fabiola Pillco Baltazar</p>
      </div>
    </div>
  )
}

export default Principal
