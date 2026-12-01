import { useState } from 'react'
import './Luces.css'

function Luces() {
  const [encendido, setEncendido] = useState(false)
  const [color, setColor] = useState('#ffd34d')

  const focos = [1, 2, 3, 4, 5, 6, 7]

  return (
    <div className="luces">
      <h2>Enciende las luces</h2>
      <p>Prende o apaga las luces y elige de qué color quieres verlas.</p>

      <div className="luces-arbol">🎄</div>

      <div className="luces-focos">
        {focos.map((numero) => (
          <span
            key={numero}
            className="luces-foco"
            style={{
              backgroundColor: encendido ? color : '#3b4a5a',
              boxShadow: encendido ? '0 0 14px ' + color : 'none',
            }}
          ></span>
        ))}
      </div>

      <div className="luces-botones">
        <button onClick={() => setEncendido(!encendido)}>
          {encendido ? 'Apagar' : 'Encender'}
        </button>
        <button onClick={() => setColor('#ffd34d')}>Amarillo</button>
        <button onClick={() => setColor('#6ec6ff')}>Azul</button>
        <button onClick={() => setColor('#ff8fb1')}>Rosa</button>
      </div>

      <p className="luces-mensaje">
        {encendido ? 'Las luces están encendidas.' : 'Las luces están apagadas.'}
      </p>
    </div>
  )
}

export default Luces
