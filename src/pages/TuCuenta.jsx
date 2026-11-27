import { useState } from "react";
import './TuCuenta.css'
import '../pages/Login'
import '../pages/Registro'

function TuCuenta (){

    const navigate = useNavigate();
    
    return(
        <main>
            <section className="usuarioInfo">
                <div className="">
                    <h1> Tu Cuenta </h1>
                </div>
                
                <div className="">
                    <div className="">
                        <h3>User:</h3>
                        <p>{correo}</p>

                        <h3>Contraseña:</h3>
                        <p>********</p>
                    </div>

                    <div className="">
                        <button onClick={setCambiarPassword(!cambiarPassword)}></button>
                        <button onClick={setCerrarSesion(!cerrarSesion)}></button>
                    </div>
                </div>
            </section>

            <section>
                <h2>Tus publicaciones:</h2>
                <div>
                    <h3>Mi experiencia</h3>
                    <p>"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."</p>
                </div>

                <div className="">
                    <button onClick={() => setLikes(likes + 1)}>
                        Like ({likes})
                    </button>

                    <button onClick={() => setDislikes(dislikes + 1)}>
                        Dislike ({dislikes})
                    </button>

                    <form onSubmit={agregarComentario}>
                        <input
                            type="text"
                            placeholder="Comenta algo"
                            value={comentario}
                            onChange={(e) =>
                                setComentario(e.target.value)
                            }
                            />

                        <button type="submit">Enviar</button>
                    </form>
                </div>
            </section>
            
            
        </main>
    )

}