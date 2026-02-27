import { Link } from "react-router-dom"

function Home() {

    return (
        <div>
            <ul>
                <li>
                    <Link to='/acerca'>Acerca de nosotros</Link>
                </li>
                <li>
                    <Link to='/Escri'>Escribenos</Link>
                </li>
            </ul>
        </div>
    )
}

export default Home
