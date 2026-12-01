import './Receta.css'

function Receta(props) {
  return (
    <div className="receta">
      <h3>{props.titulo}</h3>
      <p className="receta-tiempo">Tiempo: {props.tiempo}</p>
      <ul>
        {props.ingredientes.map((ingrediente) => (
          <li key={ingrediente}>{ingrediente}</li>
        ))}
      </ul>
    </div>
  )
}

export default Receta
