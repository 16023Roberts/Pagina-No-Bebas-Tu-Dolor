import { useState } from "react"
import TarjetaRespuesta from "../componentes/TarjetaRespuesta"
import "./foro.css"


function Foro(){
    
    const[informacion, setInformacion]=useState([
        {
            id:1,
            imagen:'IMG/aguasucia.jpg',
            titulo:"El agua sucia",
            fecha:"26/11/2026",
            descripcion: "Hecho por Angélica de Zapopan",
            informacion: "Bla bla bla bla bla bla bla bla bla bla bla bla bla"
        },
        {
            id:2,
            imagen:'IMG/faltaagua.jpg',
            titulo:"No llega agua",
            fecha:"26/11/2026",
            descripcion: "Hecho por Rafa de Zapopan",
            informacion: "Bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla"
        },
        {
            id:3,
            titulo:"Sin agua limpia hace mucho",
            fecha:"26/11/2026",
            descripcion: "Hecho por Carlos de Guadalajara",
            informacion: "Bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla"
        }
    ])

    return(
        <main>
            <h1>Publicaciones</h1>
            <div className="contenido">
                {informacion.map((info)=>(
                    <TarjetaRespuesta
                    id={info.id}
                    imagen={info.imagen}
                    titulo={info.titulo}
                    fecha={info.fecha}
                    descripcion={info.descripcion}
                    informacion={info.informacion}
                    />
                ))}
            </div>
        </main>
    )
}
export default Foro