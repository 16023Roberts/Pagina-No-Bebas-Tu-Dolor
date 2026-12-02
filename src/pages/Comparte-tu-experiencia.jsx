import { useState } from "react";
import Boton from "../componentes/Boton";
import Modal from "../componentes/Modal";
import { useNavigate } from 'react-router-dom'

function ComparteTuExperiencia(){

    const[mostrar, setMostrar]= useState(false)
    const[mensaje, setMensaje]= useState("")
    const navigate= useNavigate()
    const[comentario, setComentario]=useState("")


    function cerrarMensaje(){
        setMostrar(false)
    }  

    function enviarForm(evento){
        evento.preventDefault();
      
       
            setMensaje("Se envió correctamente")
            limpiarFormulario()
        

        setMostrar(true)
    }

    function limpiarFormulario()
    {
        setComentario("")
    }

    return(
        <main>
        <h1>Comparte tu Experiencia</h1>
        <form onSubmit={enviarForm}>
            <label>Comparte con confianza: </label>
            <textarea
            value={comentario}
            onChange={(evento)=> setComentario(evento.target.value)}
            required
            />

            <button type="submit">Enviar</button>
        </form>
        

        {mostrar && (
            <Modal>
                <h2>Mensaje</h2>
                <p>{mensaje}</p>
                <button onClick={()=> navigate("/foro")}>Aceptar</button>
            </Modal>
        )}
        </main>
    )
}
export default ComparteTuExperiencia;