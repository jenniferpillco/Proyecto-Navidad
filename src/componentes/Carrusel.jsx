import './Carrusel.css'

function Carrusel() {
  return (
    <div id="carruselVilla" className="carousel slide carrusel" data-bs-ride="carousel">
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#carruselVilla" data-bs-slide-to="0" className="active"></button>
        <button type="button" data-bs-target="#carruselVilla" data-bs-slide-to="1"></button>
        <button type="button" data-bs-target="#carruselVilla" data-bs-slide-to="2"></button>
        <button type="button" data-bs-target="#carruselVilla" data-bs-slide-to="3"></button>
      </div>

      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src="/navidad4.jpg" className="d-block w-100" alt="Familia leyendo" />
          <p className="leyenda">Cuentos antes de dormir</p>
        </div>
        <div className="carousel-item">
          <img src="/navidad5.jpg" className="d-block w-100" alt="Estrella del árbol" />
          <p className="leyenda">La estrella de la punta</p>
        </div>
        <div className="carousel-item">
          <img src="/navidad6.jpg" className="d-block w-100" alt="Cabaña con luces" />
          <p className="leyenda">Una cabaña para diciembre</p>
        </div>
        <div className="carousel-item">
          <img src="/navidad2.jpg" className="d-block w-100" alt="Regalos y chimenea" />
          <p className="leyenda">Paquetes bajo el árbol</p>
        </div>
      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#carruselVilla" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
        <span className="visually-hidden">Anterior</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#carruselVilla" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
        <span className="visually-hidden">Siguiente</span>
      </button>
    </div>
  )
}

export default Carrusel
