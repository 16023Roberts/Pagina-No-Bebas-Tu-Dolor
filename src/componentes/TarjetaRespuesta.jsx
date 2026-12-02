import "./TarjetaRespuesta.css"
function Tarjeta({imagen, titulo, descripcion, informacion, children}){

    return(

        <div className="contenedor">
            <img className="imagenTarjeta"
            src={imagen}
            alt={""}
            />
            <h2>{titulo}</h2>
            <p>{descripcion}</p>
            <p>{informacion}</p>
            <button>Like</button>
            <button>Dislike</button>
            {children}
        </div>
    );
}
export default Tarjeta