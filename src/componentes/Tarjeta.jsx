import './TarjetaRespuesta.css'
function TarjetaRespuesta ({titulo, fecha, descripcion, informacion}){

    return(
            <div className="contenedor">
                <h3>{titulo}</h3>
                <p>{fecha}</p>
                <p>{descripcion}</p>
                <p>{informacion}</p>
                <span>Ver información completa</span>
            </div>
    )

}
export default TarjetaRespuesta