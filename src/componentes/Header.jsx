import { Link } from "react-router-dom";
import { UserRound } from "lucide-react";
import "./header.css"
function Header()
{
    return(
        <header>
            <link rel="preconnect" href="https://fonts.googleapis.com"></link>
            <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin></link>
            <link href="https://fonts.googleapis.com/css2?family=Share+Tech&display=swap" rel="stylesheet"></link>
            <nav>
                <Link className="inicio" to='/'>Inicio</Link>
            </nav>
            
            <nav>
            
            <Link to='/login'><UserRound size={40}/></Link>
            <Link to='/registro'>Registro</Link>
            </nav>
            
            
        </header>
    )
}
export default Header;