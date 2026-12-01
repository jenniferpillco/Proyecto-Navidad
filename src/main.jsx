import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Principal from './Principal.jsx'
import Tarjeta from './componentes/Tarjeta.jsx'
import Carrusel from './componentes/Carrusel.jsx'
import Grilla from './componentes/Grilla.jsx'
import Luces from './componentes/Luces.jsx'
import Receta from './componentes/Receta.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route
        path="/"
        element={
          <Principal titulo="Bienvenido">
            <p className="bienvenida">
              Un pueblo donde siempre es diciembre. Pasea por la plaza, mira las postales,
              enciende las luces del árbol y prepara algo rico para la Nochebuena.
            </p>
            <div className="fila-tarjetas">
              <Tarjeta
                imagen="/navidad1.jpg"
                titulo="Luces en la plaza"
                texto="Al anochecer el pueblo se enciende con miles de luces."
              />
              <Tarjeta
                imagen="/navidad2.jpg"
                titulo="Regalos junto al fuego"
                texto="Paquetes envueltos esperando frente a la chimenea."
              />
              <Tarjeta
                imagen="/navidad3.jpg"
                titulo="La sala de las medias"
                texto="Un rincón de madera con velas, medias y un abeto."
              />
            </div>
          </Principal>
        }
      />
      <Route path="/carrusel" element={<Principal titulo="Postales de invierno"><Carrusel /></Principal>} />
      <Route path="/galeria" element={<Principal titulo="Álbum de luces"><Grilla /></Principal>} />
      <Route path="/luces" element={<Principal titulo="Luces del árbol"><Luces /></Principal>} />
      <Route
        path="/recetas"
        element={
          <Principal titulo="Recetas navideñas">
            <div className="fila-tarjetas">
              <Receta
                titulo="Chocolate caliente"
                tiempo="10 minutos"
                ingredientes={['Leche', 'Chocolate en barra', 'Canela', 'Azúcar']}
              />
              <Receta
                titulo="Galletas de jengibre"
                tiempo="30 minutos"
                ingredientes={['Harina', 'Mantequilla', 'Azúcar', 'Jengibre en polvo', 'Huevo']}
              />
              <Receta
                titulo="Ponche de frutas"
                tiempo="40 minutos"
                ingredientes={['Manzana', 'Durazno', 'Canela', 'Clavo de olor', 'Azúcar']}
              />
            </div>
          </Principal>
        }
      />
    </Routes>
  </BrowserRouter>,
)
