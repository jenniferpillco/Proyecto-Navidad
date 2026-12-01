import './Tarjeta.css'

function Tarjeta(props) {
  return (
    <div className="tarjeta">
      <img src={props.imagen} alt={props.titulo} />
      <div className="tarjeta-texto">
        <h3>{props.titulo}</h3>
        <p>{props.texto}</p>
      </div>
    </div>
  )
}

export default Tarjeta
